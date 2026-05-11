import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Activity, AlertTriangle, ArrowLeft, ArrowRight, Building2, Clock, FileText, Flame, MapPinned, RadioTower, Route, ShieldCheck, Truck, Zap } from 'lucide-react';
import { cn } from '../lib/utils';
import AnimatedPageVisual from '../components/AnimatedPageVisual';

export type HotspotEvent = {
  id: string;
  title: string;
  region: string;
  level: '高危' | '中危' | '关注';
  category: string;
  time: string;
  status: string;
  impact: string;
  owner: string;
  probability: number;
  affectedNodes: number;
  eta: string;
  lat: number;
  lng: number;
  image: string;
  summary: string;
  signals: string[];
  timeline: Array<{ time: string; title: string; desc: string }>;
  recommendations: Array<{ title: string; desc: string; cost: string; speed: string }>;
  source?: string | null;
  sourceUrl?: string | null;
};

export const hotspotEvents: HotspotEvent[] = [
  {
    id: 'HE-2026-0508-01',
    title: '南海航线台风与港口拥堵叠加',
    region: '东亚 / 东南亚',
    level: '高危',
    category: '运输中断',
    time: '2026-05-08 16:40',
    status: '联动处置中',
    impact: '18 条航线 / 42 个订单',
    owner: '全球物流响应组',
    probability: 86,
    affectedNodes: 24,
    eta: '72 小时',
    lat: 20.8,
    lng: 114.2,
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=82',
    summary: '台风路径与核心港口排队时长同时上升，预计影响华南出海、东南亚中转和欧洲到港窗口，需要尽快切换部分高优先级货运方案。',
    signals: ['港口等待时长 +42%', '保险费率上调', '船期延误 18-36 小时', '高优先级订单 42 个'],
    timeline: [
      { time: '15:20', title: '气象模型更新', desc: '台风路径北偏，覆盖华南主要出海口。' },
      { time: '15:48', title: '港口拥堵突破阈值', desc: '宁波、深圳及周边码头等待时长同步抬升。' },
      { time: '16:10', title: '风险评分上调', desc: '运输中断指数从 6.1 上调至 8.4。' },
      { time: '16:40', title: '触发热点事件', desc: '系统建议启动替代航线与空运分流预案。' },
    ],
    recommendations: [
      { title: '高优订单空运分流', desc: '对 12 个关键订单启用空运补位，保障核心客户交付。', cost: '+$180K', speed: '12 小时' },
      { title: '新加坡港中转改线', desc: '将部分欧洲方向货柜转入新加坡中转，降低主航线等待风险。', cost: '+$45K', speed: '36 小时' },
      { title: '区域库存前置', desc: '调拨华东仓安全库存覆盖 72 小时窗口。', cost: '+$28K', speed: '24 小时' },
    ],
  },
  {
    id: 'HE-2026-0508-02',
    title: '红海-苏伊士通行压力升高',
    region: '中东 / 欧非中东',
    level: '中危',
    category: '航道风险',
    time: '2026-05-08 14:25',
    status: '观察升级',
    impact: '9 条航线 / 17 个订单',
    owner: '欧非中东运营组',
    probability: 68,
    affectedNodes: 13,
    eta: '48 小时',
    lat: 30.5852,
    lng: 32.2654,
    image: 'https://images.unsplash.com/photo-1544411047-c49158422e3b?auto=format&fit=crop&w=1600&q=82',
    summary: '红海通行效率下降，苏伊士北向船队排队增加。当前未形成全面中断，但欧洲到港时间存在明显波动。',
    signals: ['通行效率 -18%', '船队排队增长', '中转保险报价波动', '欧洲仓补货窗口收窄'],
    timeline: [
      { time: '12:05', title: '航道数据异常', desc: '船队平均等待时长超过 24 小时均值。' },
      { time: '13:30', title: '保险报价更新', desc: '部分承运商上调附加费。' },
      { time: '14:25', title: '事件进入观察升级', desc: '系统建议锁定备用舱位。' },
    ],
    recommendations: [
      { title: '锁定备用舱位', desc: '提前锁定地中海备选港口舱位，避免二次排队。', cost: '+$32K', speed: '24 小时' },
      { title: '客户到港窗口重排', desc: '对欧洲客户承诺时间进行分级调整。', cost: '$0', speed: '6 小时' },
    ],
  },
  {
    id: 'HE-2026-0508-03',
    title: '越南制造集群关键部件延迟',
    region: '东南亚',
    level: '关注',
    category: '供应商交付',
    time: '2026-05-08 10:12',
    status: '待确认',
    impact: '6 家供应商 / 21 个订单',
    owner: '供应商协同组',
    probability: 54,
    affectedNodes: 9,
    eta: '36 小时',
    lat: 10.8231,
    lng: 106.6297,
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1600&q=82',
    summary: '关键零部件交付延迟开始影响排产节奏，目前风险可控，但需要供应商更新到货承诺并准备替代料清单。',
    signals: ['到货晚点 12 小时', '替代料认证未完成', '排产缓冲剩余 2 天', '供应商响应延迟'],
    timeline: [
      { time: '09:10', title: '供应商回执延迟', desc: '两家供应商未在 SLA 内确认交期。' },
      { time: '09:42', title: '排产缓冲下降', desc: '关键产线库存覆盖天数降至 2 天。' },
      { time: '10:12', title: '进入关注列表', desc: '系统建议发起供应商协同确认。' },
    ],
    recommendations: [
      { title: '供应商协同确认', desc: '要求供应商在 4 小时内更新交付承诺。', cost: '$0', speed: '4 小时' },
      { title: '替代料预审', desc: '提前启动替代料质量与合规校验。', cost: '+$8K', speed: '18 小时' },
    ],
  },
];

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api';

export async function fetchHotspotEvents(): Promise<HotspotEvent[]> {
  const response = await fetch(`${API_BASE}/events/hotspots`);
  if (!response.ok) throw new Error('热点事件加载失败');
  const body = await response.json();
  return Array.isArray(body?.events) ? body.events : [];
}

async function fetchHotspotEvent(eventId: string): Promise<HotspotEvent> {
  const response = await fetch(`${API_BASE}/events/hotspots/${encodeURIComponent(eventId)}`);
  if (!response.ok) throw new Error('事件详情加载失败');
  const body = await response.json();
  if (!body?.event) throw new Error('event not found');
  return body.event;
}

function formatEventTime(value: string) {
  if (!value) return '-';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
}

const levelStyle = {
  高危: 'border-red-400/30 bg-red-500/10 text-red-200',
  中危: 'border-amber-400/30 bg-amber-500/10 text-amber-200',
  关注: 'border-sky-400/30 bg-sky-500/10 text-sky-200',
};

export function HotspotEventsView() {
  const [events, setEvents] = useState<HotspotEvent[]>([]);
  const [loadState, setLoadState] = useState<'loading' | 'ready' | 'fallback'>('loading');

  useEffect(() => {
    let alive = true;

    fetchHotspotEvents()
      .then((nextEvents) => {
        if (!alive) return;
        setEvents(nextEvents);
        setLoadState('ready');
      })
      .catch(() => {
        if (!alive) return;
        setEvents([]);
        setLoadState('fallback');
      });

    return () => {
      alive = false;
    };
  }, []);

  return (
    <div className="flex-1 overflow-y-auto bg-[#0a0e18] p-5 custom-scrollbar">
      <div className="mx-auto max-w-[1600px] space-y-5">
        <AnimatedPageVisual
          title="热点事件中心"
          subtitle="高影响事件集中跟踪，快速进入处置。"
          image="https://images.unsplash.com/photo-1529070538774-1843cb3265df?auto=format&fit=crop&w=1800&q=85"
          tone="rose"
          visual="alerts"
          stats={[
            { label: '热点', value: `${events.length}` },
            { label: '高危', value: `${events.filter((event) => event.level === '高危').length}` },
            { label: '处置', value: '68%' },
          ]}
        />

        <section className="grid grid-cols-1 gap-4 xl:grid-cols-12">
          <div className="xl:col-span-8 rounded-[24px] border border-[#242c3d] bg-[#161b26] p-4">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <div className="text-[10px] uppercase tracking-[0.24em] text-slate-500">事件筛选</div>
                <div className="mt-1 text-sm font-semibold text-white">
                  按风险等级、区域和处置状态快速定位
                  <span className="ml-2 text-[10px] text-slate-500">{loadState === 'ready' ? '数据库已连接' : loadState === 'fallback' ? '使用本地兜底' : '加载中'}</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 text-[10px] font-black uppercase tracking-widest">
                {['全部事件', '高危', '中危', '待确认'].map((item, index) => (
                  <button key={item} data-action={`已筛选：${item}`} className={cn('rounded-full border px-3 py-1.5', index === 0 ? 'border-rose-400/30 bg-rose-500/10 text-rose-200' : 'border-[#242c3d] bg-[#0b0f19] text-slate-400 hover:text-slate-100')}>
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="xl:col-span-4 rounded-[24px] border border-[#242c3d] bg-[#161b26] p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[10px] uppercase tracking-[0.24em] text-slate-500">快捷入口</div>
                <div className="mt-1 text-sm font-semibold text-white">返回地图或进入处置</div>
              </div>
              <RadioTower className="h-4 w-4 text-rose-300" />
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <button data-view="MONITORING" data-label="监测预警" className="rounded-xl border border-[#242c3d] bg-[#0b0f19] px-3 py-2 text-xs text-slate-200 hover:border-sky-400/30">返回地图</button>
              <button data-view="ACTION" data-label="风险处置" className="rounded-xl border border-rose-400/25 bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-100">进入处置</button>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-4 xl:grid-cols-3">
          {events.map((event, index) => (
            <motion.article
              key={event.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: index * 0.08 }}
              className="overflow-hidden rounded-[26px] border border-[#242c3d] bg-[#161b26] shadow-2xl shadow-black/10"
            >
              <div className="relative h-44 overflow-hidden">
                <img src={event.image} alt={event.title} className="h-full w-full object-cover opacity-62 transition-transform duration-700 hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#161b26] via-[#161b26]/35 to-transparent" />
                <span className={cn('absolute left-4 top-4 rounded-full border px-3 py-1 text-[10px] font-black', levelStyle[event.level])}>{event.level}</span>
              </div>
              <div className="space-y-4 p-5">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.2em] text-slate-500">{event.category} · {event.region}</div>
                  <h2 className="mt-2 text-lg font-bold text-white">{event.title}</h2>
                  <p className="mt-2 text-xs leading-6 text-slate-400">{event.summary}</p>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <Metric label="概率" value={`${event.probability}%`} />
                  <Metric label="节点" value={`${event.affectedNodes}`} />
                  <Metric label="窗口" value={event.eta} />
                </div>
                <div className="flex items-center justify-between gap-3 border-t border-[#242c3d] pt-4">
                  <div className="text-[10px] text-slate-500">
                    <div>{formatEventTime(event.time)}</div>
                    <div className="mt-1 text-slate-300">{event.status}</div>
                    {event.source && <div className="mt-1 text-slate-400">来源：{event.source}</div>}
                  </div>
                  <button data-view="HOTSPOT_DETAIL" data-event-id={event.id} data-label={event.title} className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-3 py-2 text-[10px] font-black uppercase tracking-widest text-white hover:bg-blue-500">
                    详情 <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </section>
      </div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-[#242c3d] bg-[#0b0f19]/72 p-3">
      <div className="text-[10px] uppercase tracking-[0.16em] text-slate-500">{label}</div>
      <div className="mt-1 text-sm font-bold text-white">{value}</div>
    </div>
  );
}

export function HotspotEventDetailView({ eventId }: { eventId?: string | null }) {
  const [event, setEvent] = useState<HotspotEvent | null>(null);
  const [loadState, setLoadState] = useState<'loading' | 'ready' | 'fallback'>('loading');

  useEffect(() => {
    if (!eventId) return;
    let alive = true;

    setLoadState('loading');
    setEvent(null);
    fetchHotspotEvent(eventId)
      .then((nextEvent) => {
        if (!alive) return;
        setEvent(nextEvent);
        setLoadState('ready');
      })
      .catch(() => {
        if (!alive) return;
        setEvent(null);
        setLoadState('fallback');
      });

    return () => {
      alive = false;
    };
  }, [eventId]);

  if (!event) {
    return (
      <div className="flex-1 overflow-y-auto bg-[#0a0e18] p-5 custom-scrollbar">
        <div className="mx-auto max-w-[1600px] rounded-[26px] border border-[#242c3d] bg-[#161b26] p-6 text-sm text-slate-400">
          {loadState === 'loading' ? 'Loading event detail...' : 'No event detail found.'}
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto bg-[#0a0e18] p-5 custom-scrollbar">
      <div className="mx-auto max-w-[1600px] space-y-5">
        <section className="relative overflow-hidden rounded-[30px] border border-[#242c3d] bg-[#111827]">
          <img src={event.image} alt={event.title} className="absolute inset-0 h-full w-full object-cover opacity-38" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,11,22,0.94),rgba(5,11,22,0.72),rgba(5,11,22,0.35))]" />
          <div className="absolute inset-0 page-visual-grid opacity-25" />
          <div className="relative z-10 grid grid-cols-1 gap-6 p-6 xl:grid-cols-12">
            <div className="xl:col-span-8">
              <button data-view="HOTSPOTS" data-label="热点事件中心" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/35 px-3 py-1.5 text-[10px] font-black uppercase tracking-widest text-slate-300 hover:text-white">
                <ArrowLeft className="h-3.5 w-3.5" />
                返回热点事件
              </button>
              <div className="mt-8 flex flex-wrap items-center gap-2">
                <span className={cn('rounded-full border px-3 py-1 text-[10px] font-black', levelStyle[event.level])}>{event.level}</span>
                <span className="rounded-full border border-sky-400/20 bg-sky-500/10 px-3 py-1 text-[10px] font-black text-sky-200">{event.status}</span>
                <span className="rounded-full border border-white/10 bg-slate-950/35 px-3 py-1 text-[10px] text-slate-300">{event.id}</span>
                <span className="rounded-full border border-white/10 bg-slate-950/35 px-3 py-1 text-[10px] text-slate-400">{loadState === 'ready' ? '数据库详情' : loadState === 'fallback' ? '本地兜底' : '加载中'}</span>
              </div>
              <h1 className="mt-4 max-w-4xl text-3xl font-black text-white lg:text-4xl">{event.title}</h1>
              <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-300">{event.summary}</p>
            </div>
            <div className="xl:col-span-4 grid grid-cols-2 gap-3 self-end">
              <Metric label="发生区域" value={event.region} />
              <Metric label="影响范围" value={event.impact} />
              <Metric label="负责团队" value={event.owner} />
              <Metric label="恢复窗口" value={event.eta} />
              <Metric label="事件来源" value={event.source || '-'} />
              <div className="rounded-xl border border-[#242c3d] bg-[#0b0f19]/72 p-3">
                <div className="text-[10px] uppercase tracking-[0.16em] text-slate-500">来源链接</div>
                {event.sourceUrl ? (
                  <a
                    href={event.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 block truncate text-sm font-bold text-sky-300 hover:text-sky-200"
                    title={event.sourceUrl}
                  >
                    {event.sourceUrl}
                  </a>
                ) : (
                  <div className="mt-1 text-sm font-bold text-white">-</div>
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-4 xl:grid-cols-12">
          <div className="xl:col-span-8 rounded-[26px] border border-[#242c3d] bg-[#161b26] p-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="text-[10px] uppercase tracking-[0.22em] text-slate-500">实时信号</div>
                <h2 className="mt-1 text-lg font-bold text-white">触发原因与监测证据</h2>
              </div>
              <Flame className="h-5 w-5 text-rose-400" />
            </div>
            <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
              {event.signals.map((signal) => (
                <div key={signal} className="flex items-center gap-3 rounded-2xl border border-[#242c3d] bg-[#0b0f19]/60 p-4">
                  <Zap className="h-4 w-4 text-amber-300" />
                  <span className="text-sm font-semibold text-slate-200">{signal}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="xl:col-span-4 rounded-[26px] border border-[#242c3d] bg-[#161b26] p-5">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[10px] uppercase tracking-[0.22em] text-slate-500">处置入口</div>
                <h2 className="mt-1 text-lg font-bold text-white">下一步动作</h2>
              </div>
              <ShieldCheck className="h-5 w-5 text-emerald-400" />
            </div>
            <div className="mt-5 grid gap-2">
              <button data-view="ACTION" data-label="风险处置" className="rounded-xl bg-blue-600 px-4 py-3 text-left text-xs font-black uppercase tracking-widest text-white hover:bg-blue-500">生成处置工单</button>
              <button data-view="MONITORING" data-event-id={event.id} data-label={event.title} className="rounded-xl border border-[#242c3d] bg-[#0b0f19] px-4 py-3 text-left text-xs text-slate-200 hover:text-white">回到地图定位</button>
              <button data-action={`${event.title} 详情已加入导出队列`} className="rounded-xl border border-[#242c3d] bg-[#0b0f19] px-4 py-3 text-left text-xs text-slate-200 hover:text-white">导出事件报告</button>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-4 xl:grid-cols-12">
          <div className="xl:col-span-5 rounded-[26px] border border-[#242c3d] bg-[#161b26] p-5">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[10px] uppercase tracking-[0.22em] text-slate-500">事件时间线</div>
                <h2 className="mt-1 text-lg font-bold text-white">从信号到触发</h2>
              </div>
              <Clock className="h-5 w-5 text-sky-400" />
            </div>
            <div className="mt-5 space-y-3">
              {event.timeline.map((item, index) => (
                <div key={`${item.time}-${item.title}`} className="flex gap-3 rounded-2xl border border-[#242c3d] bg-[#0b0f19]/60 p-4">
                  <div className="flex h-9 w-12 shrink-0 items-center justify-center rounded-xl border border-sky-400/20 bg-sky-400/10 text-[10px] font-black text-sky-200">{item.time}</div>
                  <div>
                    <div className="text-sm font-bold text-white">{item.title}</div>
                    <div className="mt-1 text-xs leading-5 text-slate-400">{item.desc}</div>
                    {index < event.timeline.length - 1 && <div className="mt-3 h-px bg-[#242c3d]" />}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="xl:col-span-7 rounded-[26px] border border-[#242c3d] bg-[#161b26] p-5">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[10px] uppercase tracking-[0.22em] text-slate-500">推荐策略</div>
                <h2 className="mt-1 text-lg font-bold text-white">AI 建议处置方案</h2>
              </div>
              <Route className="h-5 w-5 text-amber-400" />
            </div>
            <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-3">
              {event.recommendations.map((item) => (
                <div key={item.title} className="rounded-2xl border border-[#242c3d] bg-[#0b0f19]/60 p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-400/20 bg-amber-400/10">
                    {item.title.includes('空运') ? <Truck className="h-4 w-4 text-amber-300" /> : item.title.includes('库存') ? <Building2 className="h-4 w-4 text-amber-300" /> : <MapPinned className="h-4 w-4 text-amber-300" />}
                  </div>
                  <h3 className="mt-4 text-sm font-bold text-white">{item.title}</h3>
                  <p className="mt-2 min-h-[72px] text-xs leading-6 text-slate-400">{item.desc}</p>
                  <div className="mt-4 grid grid-cols-2 gap-2 text-[10px]">
                    <div className="rounded-xl border border-[#242c3d] bg-[#161b26] p-2">
                      <div className="text-slate-500">成本</div>
                      <div className="mt-1 font-black text-rose-300">{item.cost}</div>
                    </div>
                    <div className="rounded-xl border border-[#242c3d] bg-[#161b26] p-2">
                      <div className="text-slate-500">时效</div>
                      <div className="mt-1 font-black text-sky-300">{item.speed}</div>
                    </div>
                  </div>
                  <button data-view="ACTION" data-label="风险处置" className="mt-4 w-full rounded-xl bg-blue-600 py-2 text-[10px] font-black uppercase tracking-widest text-white hover:bg-blue-500">
                    采纳方案
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-4 pb-6 md:grid-cols-3">
          {[
            { icon: AlertTriangle, label: '风险等级', value: event.level },
            { icon: Activity, label: '影响节点', value: `${event.affectedNodes} 个` },
            { icon: FileText, label: '事件状态', value: event.status },
          ].map((item) => (
            <div key={item.label} className="rounded-2xl border border-[#242c3d] bg-[#0b0f19]/72 p-4">
              <div className="flex items-center justify-between">
                <div className="text-[10px] uppercase tracking-[0.2em] text-slate-500">{item.label}</div>
                <item.icon className="h-4 w-4 text-slate-400" />
              </div>
              <div className="mt-2 text-xl font-bold text-white">{item.value}</div>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
