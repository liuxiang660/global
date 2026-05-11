import React from 'react';
import {
  AlertTriangle,
  Boxes,
  Building2,
  Download,
  Factory,
  Filter,
  GitBranch,
  LocateFixed,
  Maximize2,
  Minimize2,
  Network,
  Package,
  PackageCheck,
  RefreshCcw,
  Save,
  Search,
  Ship,
  Sparkles,
  Warehouse,
  Zap,
} from 'lucide-react';
import { cn } from '../lib/utils';

type RiskLevel = 'severe' | 'high' | 'medium' | 'low' | 'normal';
type Tier = 'Core' | 'Tier1' | 'Tier2' | 'Tier3' | 'TierN' | 'Impact';
type NodeKind = 'core' | 'factory' | 'supplier' | 'material' | 'warehouse' | 'port' | 'order' | 'product';
type DepthMode = 'Tier1' | 'Tier2' | 'Tier3' | 'TierN';

type SupplyNode = {
  id: string;
  name: string;
  tier: Tier;
  kind: NodeKind;
  risk: RiskLevel;
  score: number;
  importance: number;
  x: number;
  y: number;
  amount: string;
  region: string;
  materials: string[];
  upstream: number;
  downstream: number;
  critical?: boolean;
  singleSource?: boolean;
  alternative?: boolean;
  desc: string;
};

type SupplyLink = {
  id: string;
  from: string;
  to: string;
  risk: RiskLevel;
  strength: number;
  direct?: boolean;
  note: string;
};

type ImpactRow = {
  id: string;
  source: string;
  tier: Tier;
  path: string;
  target: string;
  material: string;
  order: string;
  delay: string;
  loss: string;
  status: string;
  owner: string;
  risk: RiskLevel;
};

type EventScenario = {
  id: string;
  time: string;
  title: string;
  source: string;
  selectedNodeId: string;
  nodeIds: string[];
  linkIds: string[];
  impactIds: string[];
  summary: string;
};

const riskMeta: Record<RiskLevel, { label: string; badge: string; node: string; line: string }> = {
  severe: { label: '严重', badge: 'border-red-300 bg-red-50 text-red-700', node: 'border-red-300 bg-red-50 text-red-800 shadow-[0_0_24px_rgba(239,68,68,0.24)]', line: '#dc2626' },
  high: { label: '高', badge: 'border-orange-300 bg-orange-50 text-orange-700', node: 'border-orange-300 bg-orange-50 text-orange-800 shadow-orange-100', line: '#f97316' },
  medium: { label: '中', badge: 'border-amber-300 bg-amber-50 text-amber-700', node: 'border-amber-300 bg-amber-50 text-amber-800 shadow-amber-100', line: '#f59e0b' },
  low: { label: '低', badge: 'border-yellow-300 bg-yellow-50 text-yellow-700', node: 'border-yellow-300 bg-yellow-50 text-yellow-800 shadow-yellow-100', line: '#eab308' },
  normal: { label: '正常', badge: 'border-emerald-300 bg-emerald-50 text-emerald-700', node: 'border-emerald-300 bg-emerald-50 text-emerald-800 shadow-emerald-100', line: '#10b981' },
};

const tierOrder: Tier[] = ['Core', 'Tier1', 'Tier2', 'Tier3', 'TierN', 'Impact'];
const tierLabel: Record<Tier, string> = {
  Core: '核心',
  Tier1: 'Tier1',
  Tier2: 'Tier2',
  Tier3: 'Tier3',
  TierN: 'TierN',
  Impact: '影响端',
};
const depthModes: DepthMode[] = ['Tier1', 'Tier2', 'Tier3', 'TierN'];

const kindIcon: Record<NodeKind, React.ComponentType<{ className?: string }>> = {
  core: Building2,
  factory: Factory,
  supplier: Network,
  material: Package,
  warehouse: Warehouse,
  port: Ship,
  order: PackageCheck,
  product: Boxes,
};

const nodes: SupplyNode[] = [
  { id: 'product', name: 'ESS-4800 储能模组', tier: 'Core', kind: 'product', risk: 'medium', score: 68, importance: 96, x: 95, y: 268, amount: '营收 1.28 亿', region: '华东', materials: ['MLCC', '电芯', '铜箔'], upstream: 0, downstream: 4, critical: true, desc: '核心产品，依赖电子元件供应和跨境运输能力。' },
  { id: 'factory', name: '华东总装工厂', tier: 'Core', kind: 'factory', risk: 'high', score: 76, importance: 92, x: 95, y: 382, amount: '月产能 18 万套', region: '苏州', materials: ['MLCC', 'PMIC', '外壳件'], upstream: 5, downstream: 3, critical: true, desc: '主总装基地，受模组供应和港口窗口共同影响。' },
  { id: 't1-module', name: '东亚模组供应商', tier: 'Tier1', kind: 'supplier', risk: 'high', score: 79, importance: 88, x: 315, y: 228, amount: '采购 3200 万', region: '仁川', materials: ['模组', '连接器'], upstream: 3, downstream: 2, critical: true, singleSource: true, desc: '关键 Tier1 供应商，合格替代来源有限。' },
  { id: 't1-pack', name: '华南电芯 Pack 厂', tier: 'Tier1', kind: 'supplier', risk: 'medium', score: 61, importance: 80, x: 315, y: 376, amount: '采购 2400 万', region: '深圳', materials: ['电芯 Pack'], upstream: 2, downstream: 1, alternative: true, desc: 'Pack 供应商，短期排产存在波动。' },
  { id: 't2-mlcc', name: '九州 MLCC 供应商', tier: 'Tier2', kind: 'supplier', risk: 'severe', score: 91, importance: 84, x: 535, y: 160, amount: '采购 1100 万', region: '九州', materials: ['MLCC'], upstream: 2, downstream: 2, critical: true, singleSource: true, desc: '当前事件传播路径经过该 MLCC 供应商。' },
  { id: 't2-chip', name: '台湾 PMIC 晶圆厂', tier: 'Tier2', kind: 'supplier', risk: 'medium', score: 58, importance: 76, x: 535, y: 290, amount: '采购 900 万', region: '台湾', materials: ['PMIC'], upstream: 1, downstream: 1, alternative: true, desc: '交期拉长，但存在替代供应。' },
  { id: 'warehouse', name: '华东安全库存仓', tier: 'Tier2', kind: 'warehouse', risk: 'normal', score: 34, importance: 64, x: 535, y: 445, amount: '18 天库存', region: '昆山', materials: ['MLCC', '连接器'], upstream: 2, downstream: 2, alternative: true, desc: '用于缓冲短期需求波动。' },
  { id: 't3-ceramic', name: '陶瓷粉体供应商', tier: 'Tier3', kind: 'supplier', risk: 'severe', score: 88, importance: 70, x: 755, y: 118, amount: '采购 420 万', region: '九州', materials: ['陶瓷粉体'], upstream: 1, downstream: 1, critical: true, singleSource: true, desc: '原材料供应商，直接受到地震影响。' },
  { id: 't3-copper', name: '铜箔加工商', tier: 'Tier3', kind: 'supplier', risk: 'low', score: 43, importance: 55, x: 755, y: 245, amount: '采购 350 万', region: '槟城', materials: ['铜箔'], upstream: 1, downstream: 1, alternative: true, desc: '供应稳定，存在替代来源。' },
  { id: 'port', name: '宁波港出口窗口', tier: 'Tier3', kind: 'port', risk: 'high', score: 73, importance: 66, x: 755, y: 405, amount: '48 TEU/周', region: '宁波', materials: ['成品运输'], upstream: 2, downstream: 2, desc: '港口拥堵会放大交付延误。' },
  { id: 'tiern-mineral', name: '稀土矿物源', tier: 'TierN', kind: 'supplier', risk: 'medium', score: 57, importance: 52, x: 975, y: 118, amount: '间接依赖', region: '澳洲', materials: ['添加剂'], upstream: 0, downstream: 1, desc: '更上游矿物源，影响材料成本。' },
  { id: 'tiern-logistics', name: '远洋承运网络', tier: 'TierN', kind: 'port', risk: 'high', score: 71, importance: 58, x: 975, y: 405, amount: '亚欧航线', region: '海运', materials: ['运输能力'], upstream: 0, downstream: 2, desc: '舱位紧张造成交付压力。' },
  { id: 'material-mlcc', name: '关键物料 MLCC', tier: 'Impact', kind: 'material', risk: 'severe', score: 89, importance: 86, x: 1130, y: 225, amount: '9 天库存', region: '工厂', materials: ['MLCC-0402'], upstream: 3, downstream: 2, critical: true, singleSource: true, desc: '库存低于安全库存阈值，存在缺料风险。' },
  { id: 'order-po', name: '客户订单 PO-20260501', tier: 'Impact', kind: 'order', risk: 'severe', score: 86, importance: 82, x: 1130, y: 362, amount: '损失 320 万', region: '西欧', materials: ['ESS-4800'], upstream: 2, downstream: 0, critical: true, desc: '高优先级客户订单预计延误 5 天。' },
];

const links: SupplyLink[] = [
  { id: 'l1', from: 'tiern-mineral', to: 't3-ceramic', risk: 'medium', strength: 2, direct: false, note: '矿物添加剂影响陶瓷粉体成本。' },
  { id: 'l2', from: 't3-ceramic', to: 't2-mlcc', risk: 'severe', strength: 5, direct: true, note: '粉体供应中断影响 MLCC 产出。' },
  { id: 'l3', from: 't2-mlcc', to: 't1-module', risk: 'severe', strength: 5, direct: true, note: 'MLCC 缺口影响模组装配。' },
  { id: 'l4', from: 't1-module', to: 'factory', risk: 'high', strength: 4, direct: true, note: '模组延迟影响工厂排产。' },
  { id: 'l5', from: 'factory', to: 'product', risk: 'high', strength: 4, direct: true, note: '工厂产出影响产品可得性。' },
  { id: 'l6', from: 'factory', to: 'material-mlcc', risk: 'severe', strength: 5, direct: true, note: 'MLCC 安全库存低于阈值。' },
  { id: 'l7', from: 'material-mlcc', to: 'order-po', risk: 'severe', strength: 5, direct: true, note: '物料短缺造成订单延误。' },
  { id: 'l8', from: 't3-copper', to: 't1-pack', risk: 'low', strength: 2, direct: true, note: '铜箔供应稳定。' },
  { id: 'l9', from: 't1-pack', to: 'factory', risk: 'medium', strength: 3, direct: true, note: 'Pack 排产波动。' },
  { id: 'l10', from: 't2-chip', to: 't1-module', risk: 'medium', strength: 3, direct: true, note: 'PMIC 交期延长。' },
  { id: 'l11', from: 'warehouse', to: 'factory', risk: 'normal', strength: 2, direct: true, note: '库存缓冲短期需求。' },
  { id: 'l12', from: 'tiern-logistics', to: 'port', risk: 'high', strength: 4, direct: false, note: '远洋舱位短缺放大出口风险。' },
  { id: 'l13', from: 'port', to: 'order-po', risk: 'high', strength: 4, direct: true, note: '出口窗口影响客户签收。' },
];

const impactRows: ImpactRow[] = [
  { id: 'PATH-001', source: '陶瓷粉体供应商', tier: 'Tier3', path: 'Tier3 原材料 -> Tier2 MLCC -> Tier1 模组 -> 总装工厂 -> 客户订单', target: 'PO-20260501', material: 'MLCC-0402', order: 'PO-20260501', delay: '5 天', loss: '320 万元', status: '待处置', owner: '供应链控制塔', risk: 'severe' },
  { id: 'PATH-002', source: '远洋承运网络', tier: 'TierN', path: '承运网络 -> 宁波港 -> 西欧客户订单', target: '西欧客户', material: '运输能力', order: 'PO-20260518', delay: '3 天', loss: '86 万元', status: '处理中', owner: '物流运营组', risk: 'high' },
  { id: 'PATH-003', source: '台湾 PMIC 晶圆厂', tier: 'Tier2', path: 'Tier2 芯片 -> Tier1 模组 -> 总装工厂', target: 'ESS-4800', material: 'PMIC', order: 'PO-20260522', delay: '2 天', loss: '42 万元', status: '观察', owner: '采购计划组', risk: 'medium' },
];

const eventScenarios: EventScenario[] = [
  { id: 'kyushu-earthquake', time: '2026-05-01 09:30', title: '日本九州地震事件', source: '陶瓷粉体供应商', selectedNodeId: 't2-mlcc', nodeIds: ['t3-ceramic', 't2-mlcc', 't1-module', 'factory', 'material-mlcc', 'order-po'], linkIds: ['l2', 'l3', 'l4', 'l6', 'l7'], impactIds: ['PATH-001'], summary: '地震扰动从 Tier3 原材料传导到 MLCC、模组、工厂、关键物料和客户订单。' },
  { id: 'ocean-capacity', time: '2026-05-03 14:20', title: '亚欧航线舱位紧张', source: '远洋承运网络', selectedNodeId: 'port', nodeIds: ['tiern-logistics', 'port', 'order-po'], linkIds: ['l12', 'l13'], impactIds: ['PATH-002'], summary: '远洋舱位紧张影响宁波港出口窗口，并继续影响西欧客户签收。' },
  { id: 'chip-delay', time: '2026-05-08 10:00', title: 'PMIC 芯片交期延长', source: '台湾 PMIC 晶圆厂', selectedNodeId: 't2-chip', nodeIds: ['t2-chip', 't1-module', 'factory', 'product'], linkIds: ['l10', 'l4', 'l5'], impactIds: ['PATH-003'], summary: 'Tier2 芯片交期波动传导到 Tier1 模组和总装排产计划。' },
];

export const SupplyNetworkView: React.FC = () => {
  const [selectedEventId, setSelectedEventId] = React.useState(eventScenarios[0].id);
  const selectedEvent = eventScenarios.find((event) => event.id === selectedEventId) ?? eventScenarios[0];
  const [selectedId, setSelectedId] = React.useState(selectedEvent.selectedNodeId);
  const [depth, setDepth] = React.useState<DepthMode>('TierN');
  const [query, setQuery] = React.useState('');
  const [showFlow, setShowFlow] = React.useState(true);
  const [loading, setLoading] = React.useState(false);
  const [fullscreen, setFullscreen] = React.useState(false);
  const [nodePositions, setNodePositions] = React.useState<Record<string, { x: number; y: number }>>({});

  React.useEffect(() => {
    setSelectedId(selectedEvent.selectedNodeId);
  }, [selectedEvent.id, selectedEvent.selectedNodeId]);

  const eventNodeIds = React.useMemo(() => new Set(selectedEvent.nodeIds), [selectedEvent]);
  const eventLinkIds = React.useMemo(() => new Set(selectedEvent.linkIds), [selectedEvent]);
  const visibleTiers = getVisibleTiers(depth);
  const visibleNodes = nodes
    .filter((node) => eventNodeIds.has(node.id) && visibleTiers.includes(node.tier) && (!query.trim() || node.name.toLowerCase().includes(query.trim().toLowerCase())))
    .map((node) => ({ ...node, ...(nodePositions[node.id] ?? {}) }));
  const visibleNodeIds = new Set(visibleNodes.map((node) => node.id));
  const visibleLinks = links.filter((link) => eventLinkIds.has(link.id) && visibleNodeIds.has(link.from) && visibleNodeIds.has(link.to));
  const selectedNode = nodes.find((node) => node.id === selectedId) ?? visibleNodes[0] ?? nodes[0];
  const impactRowsForEvent = impactRows.filter((row) => selectedEvent.impactIds.includes(row.id));

  const locateNode = () => {
    const found = visibleNodes.find((node) => node.name.toLowerCase().includes(query.trim().toLowerCase()));
    if (found) setSelectedId(found.id);
  };

  const moveNode = (id: string, position: { x: number; y: number }) => {
    setNodePositions((current) => ({ ...current, [id]: position }));
  };

  return (
    <div className="min-h-full bg-[linear-gradient(180deg,#f7fbff_0%,#eef6fb_100%)] p-4 text-slate-900">
      <div className="mx-auto flex max-w-[1720px] flex-col gap-4">
        <TopBar depth={depth} setDepth={setDepth} event={selectedEvent} />
        <div className="grid min-h-[760px] grid-cols-1 gap-4 xl:grid-cols-[280px_minmax(0,1fr)_360px]">
          <FilterPanel />
          <main className={cn('min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm', fullscreen && 'fixed inset-3 z-[1000] flex flex-col')}>
            <EventTimeline events={eventScenarios} selectedEventId={selectedEventId} onSelect={setSelectedEventId} />
            <GraphToolbar query={query} setQuery={setQuery} locateNode={locateNode} showFlow={showFlow} setShowFlow={setShowFlow} loading={loading} setLoading={setLoading} fullscreen={fullscreen} setFullscreen={setFullscreen} />
            <SupplyGraph nodes={visibleNodes} links={visibleLinks} selectedId={selectedId} eventNodeIds={eventNodeIds} eventLinkIds={eventLinkIds} showFlow={showFlow} onSelect={setSelectedId} onMoveNode={moveNode} loading={loading} fullscreen={fullscreen} />
          </main>
          <NodeDetailPanel node={selectedNode} event={selectedEvent} />
        </div>
        <ImpactTable rows={impactRowsForEvent} event={selectedEvent} selectedNode={selectedNode} />
      </div>
    </div>
  );
};

function TopBar({ depth, setDepth, event }: { depth: DepthMode; setDepth: (depth: DepthMode) => void; event: EventScenario }) {
  const eventNodes = nodes.filter((node) => event.nodeIds.includes(node.id));
  const metrics = [
    ['事件节点', event.nodeIds.length],
    ['事件链路', event.linkIds.length],
    ['高风险节点', eventNodes.filter((node) => ['severe', 'high'].includes(node.risk)).length],
    ['影响订单', event.impactIds.length],
    ['关键物料', eventNodes.filter((node) => node.kind === 'material').length],
    ['风险评分', Math.max(...eventNodes.map((node) => node.score))],
  ];

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex flex-col gap-4 2xl:flex-row 2xl:items-center 2xl:justify-between">
        <div className="grid flex-1 grid-cols-2 gap-2 md:grid-cols-3 xl:grid-cols-6">
          {metrics.map(([label, value], index) => (
            <div key={label} className={cn('rounded-xl border p-3', index === 5 ? 'border-red-200 bg-red-50' : 'border-slate-200 bg-slate-50')}>
              <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">{label}</div>
              <div className={cn('mt-1 text-2xl font-black', index === 5 ? 'text-red-700' : 'text-slate-950')}>{value}</div>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700">层级图谱</button>
          <select className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700" value={depth} onChange={(event) => setDepth(event.target.value as DepthMode)}>
            {depthModes.map((item) => <option key={item}>{item}</option>)}
          </select>
          <button className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"><Download className="h-4 w-4" /> 导出</button>
          <button className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-xs font-bold text-white hover:bg-blue-500"><Save className="h-4 w-4" /> 保存视图</button>
        </div>
      </div>
    </section>
  );
}

function FilterPanel() {
  const groups = [
    ['供应商层级', ['Tier1', 'Tier2', 'Tier3', 'TierN']],
    ['节点类型', ['工厂', '供应商', '物料', '仓库', '港口', '订单']],
    ['风险等级', ['严重', '高', '中', '低', '正常']],
    ['业务线', ['储能业务', '车规电子', '出口交付']],
    ['区域', ['中国', '日本', '韩国', '马来西亚', '欧洲']],
  ];

  return (
    <aside className="supply-filter-panel rounded-2xl border border-slate-200 bg-white p-4 text-slate-950 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <div className="text-sm font-black text-slate-950">范围筛选</div>
          <div className="mt-1 text-xs text-slate-500">事件视图仅保留相关节点。</div>
        </div>
        <Filter className="h-4 w-4 text-slate-400" />
      </div>
      {groups.map(([title, items]) => (
        <div key={title as string} className="border-t border-slate-200 py-3">
          <div className="mb-2 text-xs font-black text-slate-900">{title}</div>
          <div className="flex flex-wrap gap-2">
            {(items as string[]).map((item) => (
              <button key={item} className="rounded-full border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-bold text-slate-800 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-800">{item}</button>
            ))}
          </div>
        </div>
      ))}
      <button className="mt-4 w-full rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-bold text-red-700">只看事件风险链路</button>
      <button className="mt-2 w-full rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-bold text-amber-700">只看关键依赖</button>
    </aside>
  );
}

function EventTimeline({ events, selectedEventId, onSelect }: { events: EventScenario[]; selectedEventId: string; onSelect: (eventId: string) => void }) {
  const selectedEvent = events.find((event) => event.id === selectedEventId) ?? events[0];
  return (
    <div className="border-b border-slate-200 bg-white px-4 py-3">
      <div className="mb-3 flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="text-sm font-black text-slate-950">选择一个风险事件</div>
          <div className="mt-1 text-xs text-slate-500">{selectedEvent.summary}</div>
        </div>
        <div className="rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs font-black text-red-700">风险源：{selectedEvent.source}</div>
      </div>
      <div className="grid grid-cols-1 gap-2 lg:grid-cols-3">
        {events.map((event) => (
          <button key={event.id} type="button" onClick={() => onSelect(event.id)} className={cn('rounded-xl border px-3 py-3 text-left transition', selectedEventId === event.id ? 'border-blue-300 bg-blue-50 text-slate-950 shadow-sm' : 'border-slate-200 bg-white text-slate-700 hover:border-blue-200 hover:bg-slate-50')}>
            <div className="font-mono text-[10px] font-black text-slate-500">{event.time}</div>
            <div className="mt-1 text-sm font-black">{event.title}</div>
            <div className="mt-1 line-clamp-2 text-xs leading-5 text-slate-500">{event.summary}</div>
          </button>
        ))}
      </div>
    </div>
  );
}

function GraphToolbar({ query, setQuery, locateNode, showFlow, setShowFlow, loading, setLoading, fullscreen, setFullscreen }: { query: string; setQuery: (query: string) => void; locateNode: () => void; showFlow: boolean; setShowFlow: (show: boolean) => void; loading: boolean; setLoading: (loading: boolean) => void; fullscreen: boolean; setFullscreen: (value: boolean) => void }) {
  return (
    <div className="flex flex-col gap-3 border-b border-slate-200 p-4 xl:flex-row xl:items-center xl:justify-between">
      <div>
        <div className="flex items-center gap-2 text-sm font-black text-slate-950"><GitBranch className="h-4 w-4 text-blue-600" /> 单事件传播图谱</div>
        <div className="mt-1 text-xs text-slate-500">仅展示当前事件的传播链路和相关节点，避免多事件叠加造成混乱。</div>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input value={query} onChange={(event) => setQuery(event.target.value)} onKeyDown={(event) => event.key === 'Enter' && locateNode()} placeholder="搜索当前事件节点" className="w-[240px] rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-xs outline-none focus:border-blue-300" />
        </div>
        <button onClick={locateNode} className="rounded-lg border border-slate-200 bg-white p-2 text-slate-600 hover:bg-slate-50" title="定位节点"><LocateFixed className="h-4 w-4" /></button>
        <button onClick={() => setShowFlow(!showFlow)} className={cn('inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-bold', showFlow ? 'bg-red-50 text-red-700 border border-red-200' : 'border border-slate-200 bg-white text-slate-700')}><Zap className="h-4 w-4" /> 传播高亮</button>
        <button onClick={() => setLoading(!loading)} className="rounded-lg border border-slate-200 bg-white p-2 text-slate-600 hover:bg-slate-50" title="加载状态"><RefreshCcw className="h-4 w-4" /></button>
        <button onClick={() => setFullscreen(!fullscreen)} className="inline-flex items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-bold text-blue-700 hover:bg-blue-100">
          {fullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          {fullscreen ? '退出全屏' : '全屏查看'}
        </button>
      </div>
    </div>
  );
}

function SupplyGraph({ nodes: graphNodes, links: graphLinks, selectedId, eventNodeIds, eventLinkIds, showFlow, onSelect, onMoveNode, loading, fullscreen }: { nodes: SupplyNode[]; links: SupplyLink[]; selectedId: string; eventNodeIds: Set<string>; eventLinkIds: Set<string>; showFlow: boolean; onSelect: (id: string) => void; onMoveNode: (id: string, position: { x: number; y: number }) => void; loading: boolean; fullscreen: boolean }) {
  const graphHeight = fullscreen ? 'h-[calc(100vh-220px)] flex-1' : 'h-[690px]';
  const canvasRef = React.useRef<HTMLDivElement>(null);
  if (loading) {
    return <div className={cn('flex items-center justify-center', graphHeight)}><div className="rounded-2xl border border-slate-200 bg-white px-6 py-5 text-sm font-bold text-slate-600 shadow-sm">正在加载事件图谱...</div></div>;
  }
  if (!graphNodes.length) {
    return <div className={cn('flex items-center justify-center', graphHeight)}><div className="rounded-2xl border border-slate-200 bg-white px-6 py-5 text-sm font-bold text-slate-600 shadow-sm">没有符合当前事件筛选的节点</div></div>;
  }

  const nodeIds = new Set(graphNodes.map((node) => node.id));
  return (
    <div className={cn('supply-graph-canvas relative overflow-auto bg-[#f8fbff]', graphHeight)}>
      <div ref={canvasRef} className="supply-graph-grid relative min-h-[650px] min-w-[1240px] bg-[#f8fbff]">
        <div className="absolute inset-0 grid grid-cols-6">
          {tierOrder.map((tier, index) => (
            <div key={tier} className={cn('border-r border-dashed border-slate-300/80 px-4 py-4', index % 2 === 0 ? 'bg-white/25' : 'bg-blue-50/25')}>
              <div className="text-[10px] font-black uppercase tracking-[0.16em] text-slate-500">{tierLabel[tier]}</div>
            </div>
          ))}
        </div>
        <svg className="pointer-events-none absolute inset-0 z-10 h-full w-full" viewBox="0 0 1240 650" preserveAspectRatio="none" aria-hidden="true">
          {graphLinks.map((link) => {
            const from = graphNodes.find((node) => node.id === link.from);
            const to = graphNodes.find((node) => node.id === link.to);
            if (!from || !to || !nodeIds.has(from.id) || !nodeIds.has(to.id)) return null;
            const isFlow = showFlow && eventLinkIds.has(link.id);
            const path = makePath(from, to);
            return (
              <g key={link.id}>
                <path d={path} fill="none" stroke="#ffffff" strokeWidth={Math.max(3.5, link.strength + 1.5)} strokeLinecap="round" strokeLinejoin="miter" opacity="0.88" />
                <path d={path} fill="none" stroke={riskMeta[link.risk].line} strokeWidth={Math.max(1.4, link.strength * 0.55)} strokeOpacity={isFlow ? 0.72 : 0.38} strokeDasharray={link.direct === false ? '8 7' : undefined} strokeLinecap="round" strokeLinejoin="miter" />
              </g>
            );
          })}
        </svg>
        {graphNodes.map((node) => (
          <GraphNode key={node.id} node={node} canvasRef={canvasRef} selected={selectedId === node.id} propagation={showFlow && eventNodeIds.has(node.id)} onSelect={onSelect} onMove={onMoveNode} />
        ))}
      </div>
    </div>
  );
}

function GraphNode({ node, canvasRef, selected, propagation, onSelect, onMove }: { node: SupplyNode; canvasRef: React.RefObject<HTMLDivElement | null>; selected: boolean; propagation: boolean; onSelect: (id: string) => void; onMove: (id: string, position: { x: number; y: number }) => void }) {
  const Icon = kindIcon[node.kind];
  const isProduct = node.kind === 'product';
  const width = getNodeWidth(node);
  const height = isProduct ? 108 : undefined;
  const dragState = React.useRef<{ dx: number; dy: number; moved: boolean } | null>(null);

  const handlePointerDown = (event: React.PointerEvent<HTMLButtonElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    dragState.current = {
      dx: event.clientX - canvas.getBoundingClientRect().left - node.x,
      dy: event.clientY - canvas.getBoundingClientRect().top - node.y,
      moved: false,
    };
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLButtonElement>) => {
    const drag = dragState.current;
    const canvas = canvasRef.current;
    if (!drag || !canvas) return;
    const rect = canvas.getBoundingClientRect();
    const nextX = Math.min(1180, Math.max(60, event.clientX - rect.left - drag.dx));
    const nextY = Math.min(590, Math.max(60, event.clientY - rect.top - drag.dy));
    drag.moved = true;
    onMove(node.id, { x: Math.round(nextX), y: Math.round(nextY) });
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLButtonElement>) => {
    const moved = dragState.current?.moved;
    dragState.current = null;
    if (!moved) onSelect(node.id);
    event.currentTarget.releasePointerCapture(event.pointerId);
  };

  return (
    <button type="button" title={`${node.name}: ${node.desc}`} onPointerDown={handlePointerDown} onPointerMove={handlePointerMove} onPointerUp={handlePointerUp} className={cn('group absolute z-30 -translate-x-1/2 -translate-y-1/2 touch-none cursor-grab border bg-white text-left shadow-lg transition active:cursor-grabbing', isProduct ? 'flex items-center justify-center rounded-full p-4 text-center' : 'rounded-2xl p-3', riskMeta[node.risk].node, node.critical && 'border-2', node.singleSource && 'outline outline-2 outline-offset-2 outline-red-200', selected && 'ring-2 ring-blue-500 ring-offset-2')} style={{ left: node.x, top: node.y, width, height }}>
      <div className="flex items-start gap-2">
        <div className={cn('flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm', node.tier === 'Core' && 'bg-gradient-to-br from-blue-100 to-violet-100')}><Icon className="h-5 w-5" /></div>
        <div className="min-w-0">
          <div className="flex items-center gap-1 text-[10px] font-black uppercase tracking-[0.12em] text-slate-500">
            {tierLabel[node.tier]}
            {node.singleSource && <span className="rounded bg-red-100 px-1 text-[9px] text-red-700">单源</span>}
            {node.alternative && <span className="rounded bg-emerald-100 px-1 text-[9px] text-emerald-700">替代</span>}
          </div>
          <div className="mt-1 line-clamp-2 text-sm font-black leading-5 text-slate-950">{node.name}</div>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between border-t border-white/80 pt-2">
        <span className={cn('rounded-full border px-2 py-0.5 text-[10px] font-black', riskMeta[node.risk].badge)}>{riskMeta[node.risk].label}</span>
        <span className="font-mono text-xs font-black text-slate-700">{node.score}</span>
      </div>
    </button>
  );
}

function NodeDetailPanel({ node, event }: { node: SupplyNode; event: EventScenario }) {
  return (
    <aside className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className={cn('rounded-full border px-3 py-1 text-xs font-black', riskMeta[node.risk].badge)}>{riskMeta[node.risk].label}</span>
          <h2 className="mt-4 text-xl font-black text-slate-950">{node.name}</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">{node.desc}</p>
        </div>
        <AlertTriangle className="h-5 w-5 text-slate-400" />
      </div>
      <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-xs leading-5 text-red-700"><b>当前事件：</b>{event.title}<br />{event.summary}</div>
      <div className="mt-5 grid grid-cols-2 gap-3">
        <InfoTile label="层级" value={tierLabel[node.tier]} />
        <InfoTile label="风险评分" value={`${node.score}`} />
        <InfoTile label="上游数量" value={`${node.upstream}`} />
        <InfoTile label="下游数量" value={`${node.downstream}`} />
        <InfoTile label="金额/规模" value={node.amount} wide />
        <InfoTile label="区域" value={node.region} wide />
        <InfoTile label="物料" value={node.materials.join(' / ')} wide />
      </div>
      <div className="mt-5 grid grid-cols-2 gap-2">
        {['查看详情', '展开上游', '展开下游', '影响链路', '发起处置', '加入关注'].map((action, index) => (
          <button key={action} className={cn('rounded-lg px-3 py-2 text-xs font-bold', index === 4 ? 'bg-blue-600 text-white' : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50')}>{action}</button>
        ))}
      </div>
      <button className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-black text-red-700"><Sparkles className="h-4 w-4" /> 生成处置任务</button>
    </aside>
  );
}

function ImpactTable({ rows, event, selectedNode }: { rows: ImpactRow[]; event: EventScenario; selectedNode: SupplyNode }) {
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-col gap-3 border-b border-slate-200 bg-slate-50 p-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="text-base font-black text-slate-950">当前事件影响链路</div>
          <div className="mt-1 text-xs text-slate-500">{event.title} / 当前节点：{selectedNode.name}</div>
        </div>
        <div className="flex flex-wrap gap-2">
          {['按风险排序', '按损失排序', '按延误排序', '导出链路', '生成工单'].map((item, index) => (
            <button key={item} className={cn('rounded-lg px-3 py-2 text-xs font-bold', index === 4 ? 'bg-blue-600 text-white' : 'border border-slate-200 bg-white text-slate-700')}>{item}</button>
          ))}
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1120px] text-left text-xs">
          <thead>
            <tr className="border-b border-slate-200 bg-white text-[10px] font-black uppercase tracking-widest text-slate-500">
              {['链路编号', '风险源', '源层级', '传播路径', '受影响节点', '物料', '订单', '延误', '损失', '状态', '负责人', '操作'].map((head) => <th key={head} className="px-4 py-3">{head}</th>)}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((row) => (
              <tr key={row.id} className="hover:bg-blue-50/40">
                <td className="px-4 py-4 font-mono font-bold text-slate-700">{row.id}</td>
                <td className="px-4 py-4 font-bold text-slate-950">{row.source}</td>
                <td className="px-4 py-4">{tierLabel[row.tier]}</td>
                <td className="max-w-[260px] px-4 py-4 leading-5 text-slate-600">{row.path}</td>
                <td className="px-4 py-4">{row.target}</td>
                <td className="px-4 py-4">{row.material}</td>
                <td className="px-4 py-4 font-mono">{row.order}</td>
                <td className="px-4 py-4 font-bold text-amber-700">{row.delay}</td>
                <td className="px-4 py-4 font-bold text-red-700">{row.loss}</td>
                <td className="px-4 py-4"><span className={cn('rounded-full border px-2 py-1 text-[10px] font-bold', riskMeta[row.risk].badge)}>{row.status}</span></td>
                <td className="px-4 py-4">{row.owner}</td>
                <td className="px-4 py-4"><button className="text-xs font-black text-blue-600 hover:underline">查看链路</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function InfoTile({ label, value, wide }: { label: string; value: string; wide?: boolean }) {
  return (
    <div className={cn('rounded-xl border border-slate-200 bg-slate-50 p-3', wide && 'col-span-2')}>
      <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">{label}</div>
      <div className="mt-1 text-sm font-black text-slate-950">{value}</div>
    </div>
  );
}

function getVisibleTiers(depth: DepthMode): Tier[] {
  const depthMap: Record<DepthMode, Tier[]> = {
    Tier1: ['Core', 'Tier1', 'Impact'],
    Tier2: ['Core', 'Tier1', 'Tier2', 'Impact'],
    Tier3: ['Core', 'Tier1', 'Tier2', 'Tier3', 'Impact'],
    TierN: ['Core', 'Tier1', 'Tier2', 'Tier3', 'TierN', 'Impact'],
  };
  return depthMap[depth];
}

function makePath(from: SupplyNode, to: SupplyNode) {
  const start = getNodePort(from, 'right');
  const end = getNodePort(to, 'left');
  const midX = Math.round((start.x + end.x) / 2);
  if (Math.abs(start.y - end.y) < 8) return `M ${start.x} ${start.y} L ${end.x} ${end.y}`;
  return `M ${start.x} ${start.y} L ${midX} ${start.y} L ${midX} ${end.y} L ${end.x} ${end.y}`;
}

function getNodePort(node: SupplyNode, side: 'left' | 'right') {
  const width = getNodeWidth(node);
  return {
    x: side === 'right' ? node.x + width / 2 + 8 : node.x - width / 2 - 8,
    y: node.y,
  };
}

function getNodeWidth(node: SupplyNode) {
  if (node.kind === 'product') return 108;
  if (node.tier === 'Core') return 178;
  if (node.tier === 'Tier1') return 188;
  if (node.tier === 'Tier2') return 176;
  return 164;
}

export default SupplyNetworkView;
