import express from 'express';
import pool from '../db.js';

const router = express.Router();

const DEFAULT_EVENT_IMAGE =
  'https://images.unsplash.com/photo-1529070538774-1843cb3265df?auto=format&fit=crop&w=1600&q=82';

function parseJsonList(value) {
  if (Array.isArray(value)) return value;
  if (!value) return [];
  if (typeof value === 'object') return Array.isArray(value) ? value : [];
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function parseJsonObject(value) {
  if (!value) return {};
  if (typeof value === 'object' && !Array.isArray(value)) return value;
  try {
    const parsed = JSON.parse(value);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

function riskLevelFromType(riskType, status) {
  const text = `${riskType || ''} ${status || ''}`.toLowerCase();
  if (text.includes('high') || text.includes('critical') || text.includes('severe')) return '高危';
  if (text.includes('medium') || text.includes('moderate')) return '中危';
  return '关注';
}

function firstLabel(values, fallback) {
  return values.length ? values.join(' / ') : fallback;
}

function mapRiskEvent(row) {
  const countries = parseJsonList(row.countries_json);
  const products = parseJsonList(row.products_json);
  const sectors = parseJsonList(row.sectors_json);
  const reviewPayload = parseJsonObject(row.review_payload_json);

  return {
    id: row.event_id,
    title: row.title,
    region: firstLabel(countries, '全球'),
    level: reviewPayload.level || riskLevelFromType(row.risk_type, row.status),
    category: row.risk_type,
    time: row.published_at || row.created_at,
    status: row.status,
    impact: firstLabel(products, firstLabel(sectors, '待评估')),
    owner: row.profile_key || 'default_news',
    probability:
      row.confidence === null || row.confidence === undefined
        ? 50
        : Math.round(Number(row.confidence) * 100),
    affectedNodes: products.length + sectors.length,
    eta: reviewPayload.eta || '待评估',
    lat: Number(reviewPayload.lat || 0),
    lng: Number(reviewPayload.lng || 0),
    image: reviewPayload.image || DEFAULT_EVENT_IMAGE,
    summary: row.summary || row.canonical_summary || '',
    signals: [
      row.headline,
      row.canonical_title,
      row.rationale,
      row.source_url ? `来源：${row.source_url}` : null,
    ].filter(Boolean),
    timeline: [
      row.published_at
        ? { time: row.published_at, title: '新闻发布', desc: row.headline || row.title }
        : null,
      { time: row.created_at, title: '生成风险事件', desc: row.summary || row.title },
      row.updated_at && row.updated_at !== row.created_at
        ? { time: row.updated_at, title: '事件更新', desc: row.status }
        : null,
    ].filter(Boolean),
    recommendations: [],
    source: row.source_key,
    signalId: row.signal_id,
    reviewId: row.review_id,
    sourceUrl: row.source_url,
    countries,
    products,
    sectors,
  };
}

function mapNewsSignal(row) {
  return {
    signalId: row.signal_id,
    sourceKey: row.source_key,
    articleRunId: row.article_run_id,
    analysisRunId: row.analysis_run_id,
    articleUrl: row.article_url,
    headline: row.headline,
    publishedAt: row.published_at,
    riskType: row.risk_type,
    isSupplyChainRelated: Boolean(row.is_supply_chain_related),
    isRiskRelated: Boolean(row.is_risk_related),
    countries: parseJsonList(row.countries_json),
    products: parseJsonList(row.products_json),
    sectors: parseJsonList(row.sectors_json),
    summary: row.summary,
    llmPayload: parseJsonObject(row.llm_payload_json),
    normalizedPayload: parseJsonObject(row.normalized_payload_json),
    dedupeKey: row.dedupe_key,
    clusterId: row.cluster_id,
    modelName: row.model_name,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function mapSignalReview(row) {
  return {
    reviewId: row.review_id,
    signalId: row.signal_id,
    reviewRunId: row.review_run_id,
    decision: row.decision,
    confidence: row.confidence === null ? null : Number(row.confidence),
    rationale: row.rationale,
    canonicalTitle: row.canonical_title,
    canonicalSummary: row.canonical_summary,
    reviewSource: row.review_source,
    modelName: row.model_name,
    reviewPayload: parseJsonObject(row.review_payload_json),
    profileKey: row.profile_key,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

const riskEventSelect = `
  SELECT
    re.event_id,
    re.source_key,
    re.signal_id,
    re.review_id,
    re.title,
    re.summary,
    re.risk_type,
    re.countries_json,
    re.products_json,
    re.sectors_json,
    re.published_at,
    re.source_url,
    re.status,
    re.promotion_run_id,
    re.created_at,
    re.updated_at,
    re.profile_key,
    ns.headline,
    sr.decision,
    sr.confidence,
    sr.rationale,
    sr.canonical_title,
    sr.canonical_summary,
    sr.review_payload_json
  FROM risk_events re
  LEFT JOIN news_signals ns ON ns.signal_id = re.signal_id
  LEFT JOIN signal_reviews sr ON sr.review_id = re.review_id
`;

const riskMixColors = ['#ef4444', '#f59e0b', '#38bdf8', '#22c55e', '#a78bfa', '#fb7185'];
const riskTypeLabels = {
  route_security: '航线安全',
  supplier_delay: '供应商延迟',
  transport_disruption: '运输中断',
  policy_change: '政策变化',
  material_shortage: '原材料短缺',
  unknown: '未分类风险',
};

function numberValue(value, fallback = 0) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function formatDay(value) {
  if (!value) return '';
  if (value instanceof Date) return value.toISOString().slice(5, 10);
  return String(value).slice(5, 10);
}

function labelRiskType(value) {
  return riskTypeLabels[value] || value;
}

router.get('/dashboard-stats', async (req, res) => {
  try {
    const [summaryRows] = await pool.query(`
      SELECT
        COUNT(*) AS total_events,
        SUM(status = 'active') AS active_events,
        SUM(status = 'monitoring') AS monitoring_events,
        SUM(status = 'watching') AS watching_events,
        SUM(DATE(COALESCE(re.published_at, re.created_at)) = CURDATE()) AS today_events,
        AVG(sr.confidence) AS average_confidence
      FROM risk_events re
      LEFT JOIN signal_reviews sr ON sr.review_id = re.review_id
    `);

    const [riskTypeRows] = await pool.query(`
      SELECT COALESCE(NULLIF(risk_type, ''), 'unknown') AS name, COUNT(*) AS value
      FROM risk_events
      GROUP BY COALESCE(NULLIF(risk_type, ''), 'unknown')
      ORDER BY value DESC
      LIMIT 6
    `);

    const [regionRows] = await pool.query(`
      SELECT jt.country AS region, COUNT(*) AS score
      FROM risk_events re
      JOIN JSON_TABLE(
        re.countries_json,
        '$[*]' COLUMNS (country VARCHAR(128) PATH '$')
      ) AS jt
      WHERE jt.country IS NOT NULL AND jt.country <> ''
      GROUP BY jt.country
      ORDER BY score DESC
      LIMIT 8
    `);

    const [trendRows] = await pool.query(`
      SELECT DATE(COALESCE(published_at, created_at)) AS day, COUNT(*) AS value
      FROM risk_events
      WHERE COALESCE(published_at, created_at) >= DATE_SUB(CURDATE(), INTERVAL 6 DAY)
      GROUP BY DATE(COALESCE(published_at, created_at))
      ORDER BY day ASC
    `);

    const [latestRows] = await pool.query(`
      SELECT title, summary, risk_type, status, source_key, published_at, created_at
      FROM risk_events
      ORDER BY COALESCE(published_at, created_at) DESC, created_at DESC
      LIMIT 5
    `);

    const summary = summaryRows[0] || {};
    const totalEvents = numberValue(summary.total_events);
    const activeEvents = numberValue(summary.active_events);
    const monitoringEvents = numberValue(summary.monitoring_events);
    const watchingEvents = numberValue(summary.watching_events);
    const todayEvents = numberValue(summary.today_events);
    const averageConfidence = numberValue(summary.average_confidence);

    const riskTrend = trendRows.map((row) => ({
      name: formatDay(row.day),
      value: numberValue(row.value),
    }));

    const riskMix = riskTypeRows.map((row, index) => ({
      name: labelRiskType(row.name),
      value: numberValue(row.value),
      color: riskMixColors[index % riskMixColors.length],
    }));

    const regionBars = regionRows.map((row) => ({
      region: row.region,
      score: numberValue(row.score),
    }));

    const alerts = latestRows.map((row) => ({
      title: row.title,
      desc: [row.summary, row.source_key ? `source: ${row.source_key}` : null].filter(Boolean).join(' | '),
      level: riskLevelFromType(row.risk_type, row.status),
    }));

    res.json({
      kpis: [
        { label: '风险事件总数', value: String(totalEvents), delta: `今日 +${todayEvents}`, tone: 'text-sky-400' },
        { label: '活跃风险事件', value: String(activeEvents), delta: `${monitoringEvents} 个监控中`, tone: 'text-amber-400' },
        { label: '观察事件', value: String(watchingEvents), delta: `${Math.round(averageConfidence * 100)}% 平均置信度`, tone: 'text-emerald-400' },
        { label: '风险类型', value: String(riskMix.length), delta: `${regionBars.length} 个涉及区域`, tone: 'text-rose-400' },
      ],
      riskTrend,
      riskMix,
      regionBars,
      alerts,
      operations: [
        { name: '今日新增事件', value: String(todayEvents) },
        { name: '监控中事件', value: String(monitoringEvents) },
        { name: '来源信号数', value: String(totalEvents) },
        { name: '平均置信度', value: `${Math.round(averageConfidence * 100)}%` },
      ],
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

router.get('/risk-events', async (req, res) => {
  try {
    const limit = Math.min(Math.max(Number(req.query.limit || 50), 1), 100);
    const riskType = typeof req.query.riskType === 'string' ? req.query.riskType.trim() : '';
    const status = typeof req.query.status === 'string' ? req.query.status.trim() : '';
    const params = [];
    const where = [];

    if (riskType) {
      where.push('re.risk_type = ?');
      params.push(riskType);
    }
    if (status) {
      where.push('re.status = ?');
      params.push(status);
    }

    const [rows] = await pool.query(
      `${riskEventSelect}
       ${where.length ? `WHERE ${where.join(' AND ')}` : ''}
       ORDER BY COALESCE(re.published_at, re.created_at) DESC, re.created_at DESC
       LIMIT ?`,
      [...params, limit]
    );

    res.json({ events: rows.map(mapRiskEvent) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

router.get('/risk-events/:eventId', async (req, res) => {
  try {
    const [rows] = await pool.query(
      `${riskEventSelect}
       WHERE re.event_id = ?
       LIMIT 1`,
      [req.params.eventId]
    );

    if (!rows.length) return res.status(404).json({ message: 'risk event not found' });
    res.json({ event: mapRiskEvent(rows[0]) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

router.get('/news-signals', async (req, res) => {
  try {
    const limit = Math.min(Math.max(Number(req.query.limit || 50), 1), 100);
    const [rows] = await pool.query(
      `SELECT *
       FROM news_signals
       ORDER BY COALESCE(published_at, created_at) DESC, created_at DESC
       LIMIT ?`,
      [limit]
    );

    res.json({ signals: rows.map(mapNewsSignal) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

router.get('/signal-reviews', async (req, res) => {
  try {
    const limit = Math.min(Math.max(Number(req.query.limit || 50), 1), 100);
    const [rows] = await pool.query(
      `SELECT *
       FROM signal_reviews
       ORDER BY created_at DESC
       LIMIT ?`,
      [limit]
    );

    res.json({ reviews: rows.map(mapSignalReview) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

router.get('/hotspots', async (req, res) => {
  req.url = `/risk-events${req.url.includes('?') ? req.url.slice(req.url.indexOf('?')) : ''}`;
  router.handle(req, res);
});

router.get('/hotspots/:eventId', async (req, res) => {
  req.url = `/risk-events/${encodeURIComponent(req.params.eventId)}`;
  router.handle(req, res);
});

export default router;
