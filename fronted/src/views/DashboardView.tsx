import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  BellRing,
  Boxes,
  CalendarClock,
  ClipboardCheck,
  CircleDollarSign,
  Clock3,
  Factory,
  FileText,
  MapPinned,
  PackageCheck,
  Radar,
  Route,
  ShieldAlert,
  Truck,
  UserRound,
  Warehouse,
} from 'lucide-react';
import { cn } from '../lib/utils';

type RiskLevel = 'critical' | 'watch' | 'notice';

type ScopeCard = {
  label: string;
  value: string;
  unit: string;
  items: string[];
  highlight: string;
  icon: React.ComponentType<{ className?: string }>;
  level: RiskLevel;
};

type BusinessOutcome = {
  label: string;
  value: string;
  note: string;
  icon: React.ComponentType<{ className?: string }>;
  level: RiskLevel;
};

type VisualPoint = {
  label: string;
  value: string;
  detail: string;
  x: number;
  y: number;
  level: RiskLevel;
};

type CanvasMetric = {
  label: string;
  value: string;
  note: string;
  icon: React.ComponentType<{ className?: string }>;
  level: RiskLevel;
};

type RiskAlert = {
  id: string;
  title: string;
  level: RiskLevel;
  trigger: string;
  impact: string;
  scope: string;
  owner: string;
  deadline: string;
  action: string;
  view: string;
  pressure: number;
  summary: {
    earliest: string;
    orders: string;
    suppliers: string;
    routes: string;
  };
  visual: {
    verdict?: string;
    keyImpact?: string;
    priority?: string;
    range: string;
    action: string;
    tags: string[];
    points: VisualPoint[];
    metrics: CanvasMetric[];
    riskScores: {
      urgency: number;
      coverage: number;
      controllability: number;
    };
  };
  impactGroups: ScopeCard[];
  businessOutcomes: BusinessOutcome[];
};

const toneMap: Record<RiskLevel, { label: string; badge: string; text: string; border: string; bg: string; dot: string }> = {
  critical: {
    label: '紧急',
    badge: 'border-red-200 bg-red-50 text-red-700',
    text: 'text-red-700',
    border: 'border-red-200',
    bg: 'bg-red-50',
    dot: 'bg-red-500',
  },
  watch: {
    label: '关注',
    badge: 'border-amber-200 bg-amber-50 text-amber-700',
    text: 'text-amber-700',
    border: 'border-amber-200',
    bg: 'bg-amber-50',
    dot: 'bg-amber-500',
  },
  notice: {
    label: '提示',
    badge: 'border-sky-200 bg-sky-50 text-sky-700',
    text: 'text-sky-700',
    border: 'border-sky-200',
    bg: 'bg-sky-50',
    dot: 'bg-sky-500',
  },
};

const riskAlerts: RiskAlert[] = [
  {
    id: 'port-congestion',
    title: '宁波港拥堵升级',
    level: 'critical',
    trigger: '港口等待时间连续 6 小时高于阈值，欧洲线装船窗口开始压缩。',
    impact: '18 个欧洲交付订单预计延后 36 小时，电池模组和车规芯片优先受影响。',
    scope: '华东港口 / 欧洲西部 / 宁波港作业区',
    owner: '物流经理',
    deadline: '今日 18:00',
    action: '确认备用港口和加急运输方案',
    view: 'MONITORING',
    pressure: 78,
    summary: { earliest: '36h', orders: '18', suppliers: '4', routes: '2' },
    visual: {
      range: '华东集港线路、欧洲海运主线、宁波港作业区',
      action: '备用港口、加急运输、库存释放',
      tags: ['宁波港作业区', '欧洲线订单', '电池模组'],
      metrics: [
        { label: '等待时长', value: '+6h', note: '连续高于作业阈值', icon: Clock3, level: 'critical' },
        { label: '准时率', value: '82%', note: '欧洲线预计下降', icon: ClipboardCheck, level: 'watch' },
        { label: '库存缓冲', value: '7天', note: '欧洲仓短期可覆盖', icon: Boxes, level: 'watch' },
        { label: '履约成本', value: '+12%', note: '改港与加急运输', icon: CircleDollarSign, level: 'watch' },
        { label: '影响订单', value: '18单', note: '欧洲交付订单集中', icon: PackageCheck, level: 'critical' },
        { label: '相关线路', value: '2条', note: '海运主线与集港线', icon: Route, level: 'watch' },
      ],
      points: [
        { label: '拥堵点', value: '+6h', detail: '港口等待时间高于阈值', x: 62, y: 35, level: 'critical' },
        { label: '订单窗口', value: '18单', detail: '欧洲交付预计延后 36h', x: 75, y: 63, level: 'critical' },
        { label: '受影响公司', value: '4家', detail: '港口、仓配、分拨合作方', x: 42, y: 58, level: 'watch' },
      ],
      riskScores: {
        urgency: 92,
        coverage: 85,
        controllability: 68,
      },
    },
    impactGroups: [
      {
        label: '区域影响',
        value: '3',
        unit: '个区域',
        items: ['华东港口', '欧洲西部', '宁波港作业区'],
        highlight: '宁波港作业区等待时间最高，欧洲西部交付窗口最紧。',
        icon: MapPinned,
        level: 'critical',
      },
      {
        label: '商品/物料影响',
        value: '3',
        unit: '类商品',
        items: ['电池模组', '车规芯片', '锂盐原料'],
        highlight: '电池模组关联订单最多，需要优先锁定替代发运。',
        icon: PackageCheck,
        level: 'critical',
      },
      {
        label: '公司影响',
        value: '4',
        unit: '家公司',
        items: ['宁波港股份', '华东集货仓运营商', '欧洲分拨合作方'],
        highlight: '宁波港股份关联作业区是当前主要拥堵来源。',
        icon: Warehouse,
        level: 'watch',
      },
      {
        label: '线路影响',
        value: '2',
        unit: '条线路',
        items: ['欧洲海运主线', '华东集港线路'],
        highlight: '欧洲海运主线最早 36 小时进入交付风险窗口。',
        icon: Route,
        level: 'watch',
      },
    ],
    businessOutcomes: [
      { label: '订单影响', value: '18 单', note: '欧洲交付订单集中受影响。', icon: ClipboardCheck, level: 'critical' },
      { label: '交付影响', value: '延后 36h', note: '承诺交期存在破坏风险。', icon: Clock3, level: 'critical' },
      { label: '库存影响', value: '7 天', note: '欧洲仓可覆盖短期波动。', icon: Boxes, level: 'watch' },
      { label: '产能影响', value: '低', note: '暂未触发产线停摆。', icon: Factory, level: 'notice' },
      { label: '成本影响', value: '+12%', note: '改港和加急运输推高履约成本。', icon: CircleDollarSign, level: 'watch' },
      { label: '处置状态', value: '3 项待确认', note: '备用港口是当前阻塞点。', icon: Truck, level: 'watch' },
    ],
  },
  {
    id: 'supplier-capacity',
    title: '越南供应商产能波动',
    level: 'watch',
    trigger: '产能利用率低于计划值 12%，近三日排产回传不稳定。',
    impact: '6 个装配订单存在排产顺延，控制器组件和电池模组需要重新确认供应节奏。',
    scope: '东南亚制造带 / 越南北部 / 华南装配区',
    owner: '采购负责人',
    deadline: '明日 10:00',
    action: '确认 7 天产能、替代供应商和排产调整',
    view: 'ANALYSIS',
    pressure: 57,
    summary: { earliest: '72h', orders: '6', suppliers: '3', routes: '1' },
    visual: {
      range: '越南组装厂、深圳制造集群、华南装配区',
      action: '产能确认、替代供应商、排产调整',
      tags: ['越南组装厂 A', '深圳制造商 B', '控制器组件'],
      metrics: [
        { label: '产能缺口', value: '-12%', note: '低于计划利用率', icon: Factory, level: 'critical' },
        { label: '排产偏差', value: '6单', note: '装配订单可能顺延', icon: ClipboardCheck, level: 'watch' },
        { label: '替代覆盖', value: '38%', note: '深圳制造商可承接', icon: Warehouse, level: 'notice' },
        { label: '恢复窗口', value: '72h', note: '需要三日滚动确认', icon: Clock3, level: 'watch' },
        { label: '供应商暴露', value: '3家', note: '含一家具备替代能力', icon: UserRound, level: 'watch' },
        { label: '成本抬升', value: '+6%', note: '转产与替代供应', icon: CircleDollarSign, level: 'watch' },
      ],
      points: [
        { label: '产能偏差', value: '-12%', detail: '供应商产能低于计划值', x: 55, y: 42, level: 'critical' },
        { label: '替代能力', value: '1家', detail: '深圳制造商可承接部分产能', x: 38, y: 62, level: 'notice' },
        { label: '排产风险', value: '6单', detail: '装配订单可能顺延', x: 73, y: 66, level: 'watch' },
      ],
      riskScores: {
        urgency: 72,
        coverage: 62,
        controllability: 58,
      },
    },
    impactGroups: [
      {
        label: '区域影响',
        value: '3',
        unit: '个区域',
        items: ['东南亚制造带', '越南北部', '华南装配区'],
        highlight: '越南北部产能波动向华南装配节奏传导。',
        icon: MapPinned,
        level: 'watch',
      },
      {
        label: '商品/物料影响',
        value: '2',
        unit: '类商品',
        items: ['电池模组', '控制器组件'],
        highlight: '控制器组件缺口更集中，电池模组受排产顺延影响。',
        icon: PackageCheck,
        level: 'watch',
      },
      {
        label: '公司影响',
        value: '3',
        unit: '家公司',
        items: ['越南组装厂 A', '深圳制造商 B', '华南仓配公司'],
        highlight: '深圳制造商 B 可承接部分替代产能。',
        icon: Warehouse,
        level: 'notice',
      },
      {
        label: '线路影响',
        value: '1',
        unit: '条线路',
        items: ['越南到华南调拨线', '华南短驳线路'],
        highlight: '线路本身可用，风险主要来自上游排产节奏。',
        icon: Route,
        level: 'watch',
      },
    ],
    businessOutcomes: [
      { label: '订单影响', value: '6 单', note: '装配订单可能顺延。', icon: ClipboardCheck, level: 'watch' },
      { label: '交付影响', value: '72h', note: '三天内进入交付风险窗口。', icon: Clock3, level: 'watch' },
      { label: '库存影响', value: '9 天', note: '成品库存仍可缓冲一轮排产波动。', icon: Boxes, level: 'notice' },
      { label: '产能影响', value: '-12%', note: '供应商产能低于计划值。', icon: Factory, level: 'critical' },
      { label: '成本影响', value: '+6%', note: '替代供应和转产会增加制造成本。', icon: CircleDollarSign, level: 'watch' },
      { label: '处置状态', value: '2 项待回传', note: '产能确认和替代供应商评估未闭环。', icon: Truck, level: 'watch' },
    ],
  },
  {
    id: 'lithium-delay',
    title: '锂盐到厂时间延后',
    level: 'watch',
    trigger: '跨境清关排队时间上升，下一批原料到厂时间向后移动。',
    impact: '关键物料库存覆盖降至 5 天，电芯材料投料计划需要重新校准。',
    scope: '华东材料仓 / 南美原料源 / 跨境清关口',
    owner: '计划负责人',
    deadline: '明日 17:00',
    action: '释放备用库存并确认下一批到厂时间',
    view: 'ACTION',
    pressure: 52,
    summary: { earliest: '5天', orders: '9', suppliers: '2', routes: '1' },
    visual: {
      range: '南美盐湖供应商、跨境清关口、华东材料仓',
      action: '释放库存、补货改期、采购确认',
      tags: ['锂盐原料', '华东材料仓', '清关代理公司'],
      metrics: [
        { label: '库存覆盖', value: '5天', note: '接近安全库存线', icon: Boxes, level: 'critical' },
        { label: '清关时差', value: '+18h', note: '口岸排队时间上升', icon: Clock3, level: 'watch' },
        { label: '投料暴露', value: '1线', note: '电芯材料计划需校准', icon: Factory, level: 'watch' },
        { label: '审批进度', value: '2项', note: '库存释放待审批', icon: ClipboardCheck, level: 'watch' },
        { label: '影响订单', value: '9单', note: '电芯材料相关订单', icon: PackageCheck, level: 'watch' },
        { label: '补货成本', value: '+4%', note: '改期与替代采购', icon: CircleDollarSign, level: 'notice' },
      ],
      points: [
        { label: '库存水位', value: '5天', detail: '华东材料仓接近安全线', x: 45, y: 60, level: 'critical' },
        { label: '清关队列', value: '上升', detail: '到厂时间继续后移', x: 67, y: 38, level: 'watch' },
        { label: '投料影响', value: '1线', detail: '电芯材料计划需校准', x: 76, y: 69, level: 'watch' },
      ],
      riskScores: {
        urgency: 65,
        coverage: 48,
        controllability: 72,
      },
    },
    impactGroups: [
      {
        label: '区域影响',
        value: '3',
        unit: '个区域',
        items: ['华东材料仓', '南美原料源', '跨境清关口'],
        highlight: '华东材料仓库存水位下降最快。',
        icon: MapPinned,
        level: 'watch',
      },
      {
        label: '商品/物料影响',
        value: '3',
        unit: '类商品',
        items: ['锂盐原料', '电芯材料', '电池模组'],
        highlight: '锂盐原料直接影响上游投料节奏。',
        icon: PackageCheck,
        level: 'critical',
      },
      {
        label: '公司影响',
        value: '3',
        unit: '家公司',
        items: ['华东材料仓运营商', '南美盐湖供应商', '清关代理公司'],
        highlight: '清关代理公司回传时间决定补货改期幅度。',
        icon: Warehouse,
        level: 'watch',
      },
      {
        label: '线路影响',
        value: '1',
        unit: '条线路',
        items: ['南美到华东原料线', '跨境清关通道'],
        highlight: '跨境清关通道决定下一批到厂时间。',
        icon: Route,
        level: 'notice',
      },
    ],
    businessOutcomes: [
      { label: '订单影响', value: '9 单', note: '电芯材料相关订单需要观察。', icon: ClipboardCheck, level: 'watch' },
      { label: '交付影响', value: '5 天', note: '库存覆盖天数是当前交付缓冲。', icon: Clock3, level: 'watch' },
      { label: '库存影响', value: '偏低', note: '华东材料仓接近安全线。', icon: Boxes, level: 'critical' },
      { label: '产能影响', value: '1 条产线', note: '投料计划可能需要重新校准。', icon: Factory, level: 'watch' },
      { label: '成本影响', value: '+4%', note: '补货改期和替代采购会产生额外成本。', icon: CircleDollarSign, level: 'notice' },
      { label: '处置状态', value: '2 项待审批', note: '备用库存释放和采购改期未完成。', icon: Truck, level: 'watch' },
    ],
  },
];

const quickLinks = [
  { title: '预警详情', view: 'MONITORING', icon: BellRing },
  { title: '影响分析', view: 'ANALYSIS', icon: BarChart3 },
  { title: '处置任务', view: 'ACTION', icon: ClipboardCheck },
];

const richSurfaceMap: Record<RiskLevel, string> = {
  critical: 'border-red-200 bg-gradient-to-br from-red-50 via-white to-rose-100/80 shadow-red-100/70',
  watch: 'border-amber-200 bg-gradient-to-br from-amber-50 via-white to-orange-100/70 shadow-amber-100/70',
  notice: 'border-sky-200 bg-gradient-to-br from-sky-50 via-white to-cyan-100/70 shadow-sky-100/70',
};

const eventCardMap: Record<RiskLevel, string> = {
  critical: 'border-red-200 bg-gradient-to-br from-red-50 via-white to-pink-50 shadow-red-100/80',
  watch: 'border-amber-200 bg-gradient-to-br from-amber-50 via-white to-yellow-50 shadow-amber-100/80',
  notice: 'border-sky-200 bg-gradient-to-br from-sky-50 via-white to-blue-50 shadow-sky-100/80',
};

const eventAccentMap: Record<RiskLevel, string> = {
  critical: 'from-red-500 via-rose-400 to-pink-400',
  watch: 'from-amber-500 via-orange-400 to-yellow-400',
  notice: 'from-sky-500 via-blue-400 to-cyan-400',
};

export const DashboardView: React.FC = () => {
  const [selectedId, setSelectedId] = React.useState(riskAlerts[0].id);
  const selected = riskAlerts.find((item) => item.id === selectedId) ?? riskAlerts[0];
  const selectedTone = toneMap[selected.level];
  const urgentCount = riskAlerts.filter((item) => item.level === 'critical').length;
  const watchCount = riskAlerts.filter((item) => item.level === 'watch').length;

  return (
    <div className="relative min-h-full overflow-hidden bg-[#f4f8fd] px-4 py-5 text-slate-900 lg:px-6 lg:py-6">
      <div className="relative z-10 mx-auto max-w-[1480px] space-y-6">
        <div className="tech-panel flex flex-wrap items-end justify-between gap-4 p-5 module-palette-1">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Risk Alerts</div>
            <h1 className="mt-1 text-3xl font-black tracking-tight text-slate-950">风险提示</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">按事件、地区、商品、公司与线路展开风险影响，支持从总览继续下钻到处置动作。</p>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-2xl border border-white/70 bg-white/80 px-4 py-3 text-right shadow-sm backdrop-blur module-palette-2">
              <AnimatedNumber className="text-2xl font-black text-red-600" value={urgentCount} />
              <div className="text-[10px] font-bold text-slate-500">紧急</div>
            </div>
            <div className="rounded-2xl border border-white/70 bg-white/80 px-4 py-3 text-right shadow-sm backdrop-blur">
              <AnimatedNumber className="text-2xl font-black text-amber-600" value={watchCount} />
              <div className="text-[10px] font-bold text-slate-500">关注</div>
            </div>
            <div className="rounded-2xl border border-white/70 bg-white/80 px-4 py-3 text-right shadow-sm backdrop-blur module-palette-3">
              <AnimatedNumber className={cn('text-2xl font-black', selectedTone.text)} value={selected.pressure} />
              <div className="text-[10px] font-bold text-slate-500">压力值</div>
            </div>
          </div>
        </div>

        <section className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_390px]">
          <aside className="tech-panel order-3 overflow-hidden xl:col-span-2">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <div>
                <div className="text-base font-semibold text-slate-950">风险事件列表</div>
                <div className="mt-1 text-xs text-slate-500">{urgentCount} 个紧急，{watchCount} 个关注</div>
              </div>
              <Radar className="h-5 w-5 text-slate-400" />
            </div>
            <div className="grid grid-cols-1 gap-3 p-4 lg:grid-cols-3">
              {riskAlerts.map((alert, index) => (
                <AlertRow
                  key={alert.id}
                  alert={alert}
                  rank={index + 1}
                  selected={alert.id === selected.id}
                  onSelect={() => setSelectedId(alert.id)}
                />
              ))}
            </div>
          </aside>

          <main className="tech-panel order-1 overflow-hidden">
            <div key={selected.id} className="risk-card-enter grid min-h-[620px] grid-cols-1 lg:grid-cols-[0.9fr_1.1fr]">
              <div className="p-6 lg:p-7">
                <div className={cn('inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm font-semibold', selectedTone.badge)}>
                  <span className={cn('h-2.5 w-2.5 rounded-full', selectedTone.dot)} />
                  {selectedTone.label}预警
                </div>
                <h2 className="mt-5 text-4xl font-semibold tracking-tight text-slate-950 xl:text-5xl">{selected.title}</h2>
                <p className="mt-4 text-base leading-7 text-slate-600">{selected.impact}</p>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  <SummaryCard label="最早影响" value={selected.summary.earliest} level={selected.level} />
                  <SummaryCard label="影响订单" value={selected.summary.orders} level="critical" />
                  <SummaryCard label="相关公司" value={selected.summary.suppliers} level="watch" />
                  <SummaryCard label="相关线路" value={selected.summary.routes} level="notice" />
                </div>

                <div className="risk-dynamic-card mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                    <AlertTriangle className="h-4 w-4 text-amber-500" />
                    触发原因
                  </div>
                  <div className="mt-2 text-sm leading-6 text-slate-700">{selected.trigger}</div>
                </div>
              </div>

              <div key={`${selected.id}-canvas`} className="risk-canvas-redraw relative min-h-[460px] overflow-hidden bg-gradient-to-br from-sky-50 via-white to-indigo-50 p-6">
                <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-70" viewBox="0 0 900 520" preserveAspectRatio="none">
                  <defs>
                    <filter id="dashboardGlow" x="-20%" y="-20%" width="140%" height="140%">
                      <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#38bdf8" floodOpacity="0.55" />
                    </filter>
                  </defs>
                  <g className="tech-route-lines" fill="none" strokeLinecap="round" filter="url(#dashboardGlow)">
                    <path d="M80 330 C205 180, 330 365, 454 250 S654 168, 810 208" stroke="#2563eb" strokeWidth="4" />
                    <path d="M120 420 C260 365, 385 390, 520 318 S705 284, 835 352" stroke="#22c55e" strokeOpacity="0.56" strokeWidth="3" />
                    <path d="M130 168 C260 118, 378 190, 506 158 S690 112, 818 148" stroke="#f59e0b" strokeOpacity="0.62" strokeWidth="3" />
                  </g>
                </svg>
                {selected.visual.points.map((point, index) => (
                  <VisualPointMarker key={point.label} point={point} index={index} />
                ))}
                <div className="relative z-10 flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-sky-600">Impact Metrics</div>
                    <div className="mt-1 text-lg font-semibold text-slate-950">风险指标</div>
                  </div>
                  <div className="w-full max-w-[260px] rounded-xl border border-slate-200 bg-white/85 p-4 shadow-sm backdrop-blur">
                    <div className="flex items-center justify-between gap-3 text-sm font-semibold text-slate-950">
                      <span className="inline-flex items-center gap-2">
                        <ShieldAlert className={cn('h-4 w-4', selectedTone.text)} />
                        风险压力
                      </span>
                      <span className={selectedTone.text}><AnimatedNumber value={selected.pressure} />/100</span>
                    </div>
                    <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200">
                      <div className="h-full rounded-full bg-gradient-to-r from-amber-500 to-red-500" style={{ width: `${selected.pressure}%` }} />
                    </div>
                  </div>
                </div>

                <div className="relative z-10 mt-6 grid grid-cols-1 gap-2.5">
                  {selected.visual.metrics.map((metric) => (
                    <CanvasMetricCard key={metric.label} metric={metric} />
                  ))}
                </div>
              </div>
            </div>
          </main>

          <aside className="tech-panel order-2 p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-base font-semibold text-slate-950">处置摘要</div>
                <div className="mt-1 text-xs text-slate-500">当前选中事件</div>
              </div>
              <span className={cn('rounded-full border px-2.5 py-1 text-xs font-semibold', selectedTone.badge)}>{selectedTone.label}</span>
            </div>

            <div className="mt-5 grid gap-3">
              <ActionLine icon={UserRound} label="负责人" value={selected.owner} />
              <ActionLine icon={CalendarClock} label="截止时间" value={selected.deadline} strong={selected.level === 'critical'} />
              <ActionLine icon={ClipboardCheck} label="建议动作" value={selected.action} />
            </div>

            <button
              data-view={selected.view}
              data-label="查看风险详情"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#1f4e8c] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#183f72]"
            >
              查看风险详情
              <ArrowRight className="h-4 w-4" />
            </button>

            <div className="mt-5 grid grid-cols-3 gap-2">
              {quickLinks.map((item) => (
                <button
                  key={item.title}
                  data-view={item.view}
                  data-label={item.title}
                  className="group rounded-xl border border-slate-200 bg-slate-50 p-3 text-center transition hover:border-[#1f4e8c]/30 hover:bg-white"
                >
                  <item.icon className="mx-auto h-4 w-4 text-[#1f4e8c]" />
                  <div className="mt-2 text-xs font-semibold text-slate-700">{item.title}</div>
                </button>
              ))}
            </div>
          </aside>
        </section>

        <section className="tech-panel p-5">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-base font-semibold text-slate-950">影响面</div>
              <div className="mt-1 text-xs text-slate-500">先看影响范围，再看业务后果</div>
            </div>
            <button
              data-action="今日风险简报已加入生成队列"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <FileText className="h-4 w-4" />
              生成简报
            </button>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="mb-3 flex items-center justify-between gap-3">
              <div>
                <div className="text-sm font-semibold text-slate-950">影响范围</div>
                <div className="mt-1 text-xs text-slate-500">哪里受影响、什么受影响、卡在哪家公司和路径</div>
              </div>
              <span className={cn('rounded-full border px-2.5 py-1 text-xs font-semibold', selectedTone.badge)}>{selected.title}</span>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
              {selected.impactGroups.map((item, index) => (
                <ImpactScopeCard key={item.label} item={item} index={index} />
              ))}
            </div>
          </div>

          <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4">
            <div className="mb-3 flex items-center justify-between gap-3">
              <div>
                <div className="text-sm font-semibold text-slate-950">业务后果</div>
                <div className="mt-1 text-xs text-slate-500">订单、交付、库存、产能、成本和处置状态</div>
              </div>
              <span className="text-xs font-semibold text-slate-500">动态联动</span>
            </div>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-6">
              {selected.businessOutcomes.map((item, index) => (
                <OutcomeCard key={item.label} item={item} index={index} />
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

function AnimatedNumber({ value, className }: { value: string | number; className?: string }) {
  const text = String(value);
  return <div className={className}>{text}</div>;
}

function SummaryCard({ label, value, level }: { label: string; value: string; level: RiskLevel }) {
  const tone = toneMap[level];
  return (
    <div className={cn('risk-dynamic-card risk-metric-card rounded-xl border p-4 shadow-sm', richSurfaceMap[level])}>
      <AnimatedNumber className={cn('text-2xl font-semibold tracking-tight', tone.text)} value={value} />
      <div className="mt-1 text-xs font-medium text-slate-500">{label}</div>
      <div className="mt-3 h-1 overflow-hidden rounded-full bg-slate-100">
        <div className={cn('risk-meter-line h-full rounded-full', level === 'critical' ? 'bg-red-500' : level === 'watch' ? 'bg-amber-500' : 'bg-sky-500')} />
      </div>
    </div>
  );
}

function AlertRow({
  alert,
  rank,
  selected,
  onSelect,
}: {
  key?: React.Key;
  alert: RiskAlert;
  rank: number;
  selected: boolean;
  onSelect: () => void;
}) {
  const tone = toneMap[alert.level];

  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        'risk-event-card block w-full overflow-hidden rounded-xl border p-0 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md',
        selected ? cn('risk-event-card-active ring-2 ring-inset', eventCardMap[alert.level]) : eventCardMap[alert.level],
      )}
    >
      <div className={cn('h-1.5 w-full bg-gradient-to-r', eventAccentMap[alert.level])} />
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className={cn('rounded-md bg-white/80 px-1.5 py-0.5 font-mono text-xs font-semibold shadow-sm', tone.text)}>#{rank}</span>
              <div className="truncate text-sm font-semibold text-slate-950">{alert.title}</div>
            </div>
            <div className="mt-1.5 line-clamp-2 text-xs leading-5 text-slate-500">{alert.impact}</div>
          </div>
          <span className={cn('shrink-0 rounded-full border px-2 py-0.5 text-[11px] font-semibold', tone.badge)}>{tone.label}</span>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2">
          <div className="rounded-lg border border-white/80 bg-white/65 px-2.5 py-2 shadow-sm">
            <div className="text-[10px] font-semibold text-slate-400">压力值</div>
            <div className={cn('mt-0.5 text-sm font-semibold', tone.text)}><AnimatedNumber value={alert.pressure} />/100</div>
          </div>
          <div className="rounded-lg border border-white/80 bg-white/65 px-2.5 py-2 shadow-sm">
            <div className="text-[10px] font-semibold text-slate-400">最早影响</div>
            <div className="mt-0.5 text-sm font-semibold text-slate-800">{alert.summary.earliest}</div>
          </div>
        </div>

        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-100">
          <div
            className={cn('h-full rounded-full', alert.level === 'critical' ? 'bg-red-500' : alert.level === 'watch' ? 'bg-amber-500' : 'bg-sky-500')}
            style={{ width: `${alert.pressure}%` }}
          />
        </div>

        <div className="mt-3 flex items-center justify-between gap-3 text-xs">
          <span className="inline-flex min-w-0 items-center gap-1.5 text-slate-500">
            <MapPinned className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{alert.scope}</span>
          </span>
          <span className={cn('inline-flex shrink-0 items-center gap-1.5 font-semibold', alert.level === 'critical' ? 'text-red-700' : 'text-slate-600')}>
            <CalendarClock className="h-3.5 w-3.5" />
            {alert.deadline}
          </span>
        </div>
      </div>
    </button>
  );
}

function ActionLine({
  icon: Icon,
  label,
  value,
  strong,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  strong?: boolean;
}) {
  return (
    <div className={cn('risk-dynamic-card rounded-xl border p-4 shadow-sm', strong ? richSurfaceMap.critical : 'border-indigo-200 bg-gradient-to-br from-indigo-50 via-white to-blue-50')}>
      <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
        <Icon className="h-4 w-4" />
        {label}
      </div>
      <div className={cn('mt-2 text-sm font-semibold leading-6 text-slate-800', strong && 'text-red-700')}>{value}</div>
    </div>
  );
}

function VisualAlert({ label, value }: { label: string; value: string }) {
  return (
    <div className="risk-glass-card rounded-xl border border-white/15 bg-white/90 p-3 backdrop-blur">
      <div className="text-[11px] font-medium text-slate-500">{label}</div>
      <div className="mt-1 text-sm font-semibold leading-5 text-slate-950">{value}</div>
    </div>
  );
}

function CanvasMetricCard({ metric }: { key?: React.Key; metric: CanvasMetric }) {
  const tone = toneMap[metric.level];
  const Icon = metric.icon;

  return (
    <div className={cn('rounded-xl border px-4 py-3 shadow-sm backdrop-blur', richSurfaceMap[metric.level])}>
      <div className="flex items-center gap-3">
        <div className={cn('flex h-8 w-8 shrink-0 items-center justify-center rounded-lg', tone.bg, tone.text)}>
          <Icon className="h-4 w-4" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="truncate text-sm font-semibold text-slate-950">{metric.label}</div>
          <div className="truncate text-xs text-slate-500">{metric.note}</div>
        </div>
        <AnimatedNumber className={cn('shrink-0 text-xl font-semibold leading-none', tone.text)} value={metric.value} />
      </div>
    </div>
  );
}

function VisualPointMarker({ point, index }: { key?: React.Key; point: VisualPoint; index: number }) {
  const tone = toneMap[point.level];

  return (
    <div
      className="risk-visual-point absolute"
      style={{ left: `${point.x}%`, top: `${point.y}%`, animationDelay: `${index * 160}ms` }}
    >
      <span className={cn('risk-visual-point-marker', point.level === 'critical' ? 'bg-red-500' : point.level === 'watch' ? 'bg-amber-500' : 'bg-sky-500')} />
      <div className={cn('risk-visual-point-card border', tone.border)}>
        <div className="flex items-center justify-between gap-3">
          <span className="text-[11px] font-semibold text-slate-500">{point.label}</span>
          <span className={cn('text-sm font-semibold', tone.text)}>{point.value}</span>
        </div>
        <div className="mt-1 text-[11px] leading-4 text-slate-600">{point.detail}</div>
      </div>
    </div>
  );
}

function ImpactScopeCard({ item, index }: { key?: React.Key; item: ScopeCard; index: number }) {
  const tone = toneMap[item.level];
  const Icon = item.icon;

  return (
    <div className={cn('risk-dynamic-card risk-impact-card risk-linked-enter rounded-xl border p-4 shadow-sm', richSurfaceMap[item.level])} style={{ '--linked-delay': `${index * 120}ms` } as React.CSSProperties}>
      <div className="flex items-start justify-between gap-3">
        <div className={cn('flex h-10 w-10 items-center justify-center rounded-lg bg-white/75 shadow-sm', tone.text)}>
          <Icon className={cn('h-5 w-5', tone.text)} />
        </div>
        <div className="text-right">
          <AnimatedNumber className={cn('text-2xl font-semibold leading-none', tone.text)} value={item.value} />
          <div className="mt-1 text-[11px] font-medium text-slate-500">{item.unit}</div>
        </div>
      </div>
      <div className="mt-4 text-sm font-semibold text-slate-950">{item.label}</div>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {item.items.map((scope) => (
          <span key={scope} className="rounded-full border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-medium text-slate-600">
            {scope}
          </span>
        ))}
      </div>
      <div className={cn('risk-highlight-card mt-3 rounded-lg px-3 py-2 text-xs leading-5', tone.bg, tone.text)}>{item.highlight}</div>
    </div>
  );
}

function OutcomeCard({ item, index }: { key?: React.Key; item: BusinessOutcome; index: number }) {
  const tone = toneMap[item.level];
  const Icon = item.icon;

  return (
    <div className={cn('risk-dynamic-card risk-insight-card risk-linked-enter rounded-xl border p-4 shadow-sm', richSurfaceMap[item.level])} style={{ '--linked-delay': `${index * 120}ms` } as React.CSSProperties}>
      <div className="flex items-center justify-between gap-3">
        <div className={cn('flex h-9 w-9 items-center justify-center rounded-lg bg-white/75 shadow-sm', tone.text)}>
          <Icon className={cn('h-4 w-4', tone.text)} />
        </div>
        <span className={cn('h-2 w-2 rounded-full', tone.dot)} />
      </div>
      <div className="mt-3 text-xs font-semibold text-slate-500">{item.label}</div>
      <AnimatedNumber className="mt-1 text-lg font-semibold text-slate-950" value={item.value} />
      <div className="mt-2 text-xs leading-5 text-slate-500">{item.note}</div>
    </div>
  );
}
