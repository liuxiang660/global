import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
} from 'recharts';
import { Activity, AlertCircle, Calculator, FileDown, Globe, Gauge, Package, Shield, SlidersHorizontal, Terminal, TrendingUp } from 'lucide-react';
import { cn } from '../lib/utils';

const trendData = [
  { name: '1月', score: 45 },
  { name: '2月', score: 52 },
  { name: '3月', score: 48 },
  { name: '4月', score: 61 },
  { name: '5月', score: 55 },
  { name: '6月', score: 68 },
];

const radarData = [
  { subject: '财务风险', A: 120, fullMark: 150 },
  { subject: '运营风险', A: 98, fullMark: 150 },
  { subject: '地缘政治', A: 142, fullMark: 150 },
  { subject: '监管合规', A: 85, fullMark: 150 },
  { subject: '环境安全', A: 110, fullMark: 150 },
  { subject: '网络安全', A: 130, fullMark: 150 },
];

const facilityScorecard = [
  { label: '交付稳定性', value: '82', trend: '+4' },
  { label: '库存周转', value: '64', trend: '-2' },
  { label: '供应替代性', value: '48', trend: '+6' },
  { label: '合规风险', value: '71', trend: '+1' },
];

const assessmentHistory = [
  { id: 'RA-2026-0412', date: '2026-04-12', scope: '亚太电子', status: '已完成' },
  { id: 'RA-2026-0327', date: '2026-03-27', scope: '欧非中东航线', status: '已完成' },
  { id: 'RA-2026-0315', date: '2026-03-15', scope: '北美关键仓', status: '进行中' },
];

const configRows = [
  { name: '地缘政治权重', value: '0.18', note: '高敏感区域上调' },
  { name: '自然灾害权重', value: '0.14', note: '气候高峰期' },
  { name: '财务风险阈值', value: '65', note: '触发黄灯预警' },
];

const modelSteps = [
  { label: '数据清洗', value: '完成', tone: 'text-emerald-600' },
  { label: '权重校准', value: '进行中', tone: 'text-amber-600' },
  { label: '压力测试', value: '12 组', tone: 'text-sky-600' },
  { label: '报告生成', value: '待导出', tone: 'text-slate-500' },
];

const weightMix = [
  { label: '地缘政治', value: 28, color: 'bg-red-500' },
  { label: '运营交付', value: 22, color: 'bg-amber-500' },
  { label: '财务韧性', value: 18, color: 'bg-sky-500' },
  { label: '合规环境', value: 17, color: 'bg-emerald-500' },
  { label: '网络安全', value: 15, color: 'bg-violet-500' },
];

const explainRows = [
  { title: '苏伊士通行压力', desc: '航线排队时长和保险费率同步抬升，是本轮评分上行的主因。', score: '+14.2' },
  { title: '关键供应商交付波动', desc: '华南制造集群排产恢复，但替代料认证仍存在 3 天窗口。', score: '+5.1' },
  { title: '库存缓冲改善', desc: '欧洲仓安全库存补足，抵消部分运输风险。', score: '-2.4' },
];

const productScoreRows = [
  { name: '动力电池模组', code: 'HS 8507', score: 82, supply: 74, logistics: 88, inventory: 62, price: 55, factor: '港口拥堵 + 电芯供应波动' },
  { name: '车规级芯片', code: 'HS 8542', score: 76, supply: 91, logistics: 54, inventory: 70, price: 64, factor: '核心供应商交付延迟' },
  { name: '铜精矿', code: 'HS 2603', score: 64, supply: 58, logistics: 69, inventory: 52, price: 81, factor: '价格波动与拉美运输扰动' },
];

const paletteClasses = ['module-palette-1', 'module-palette-2', 'module-palette-3', 'module-palette-4', 'module-palette-5', 'module-palette-6'];

const StatCard = ({ title, value, change, icon: Icon, color, index = 0 }: any) => {
  const palette = paletteClasses[index % paletteClasses.length];
  return (
    <div className={`rounded-2xl border border-slate-200 p-5 shadow-sm ${palette}`}>
      <div className="mb-3 flex items-start justify-between">
        <div className={cn('rounded-lg p-2', color.bg)}>
          <Icon className={cn('h-4 w-4', color.text)} />
        </div>
        <div className={cn('text-[10px] font-black uppercase', change.startsWith('+') ? 'text-red-500' : 'text-emerald-600')}>
          {change}
        </div>
      </div>
      <div className="mb-1 text-[10px] font-bold uppercase tracking-widest text-slate-500">{title}</div>
      <div className="text-2xl font-bold text-slate-900">{value}</div>
    </div>
  );
};

export const RiskAnalysisView: React.FC = () => {
  return (
    <div className="flex-1 overflow-y-auto bg-white p-6 custom-scrollbar">
      <div className="mx-auto max-w-7xl space-y-6">
        <section className="grid grid-cols-1 gap-4 xl:grid-cols-12">
          <div className="xl:col-span-8 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <div className="text-[10px] uppercase tracking-[0.22em] text-slate-500">模型工作区</div>
                <div className="mt-1 text-sm font-semibold text-slate-900">按区域、对象和时间窗口切换评估口径</div>
              </div>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {['全球', '亚太', '欧非中东', '北美'].map((item, index) => (
                  <button
                    key={item}
                    className={cn(
                      'rounded-xl border px-3 py-2 text-[10px] font-black uppercase tracking-widest transition-colors',
                      index === 0 ? 'border-amber-300 bg-amber-50 text-amber-700' : 'border-slate-200 bg-white text-slate-600 hover:text-slate-900'
                    )}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2 text-[10px] font-black uppercase tracking-widest text-slate-500">
              <a href="#analysis-overview" className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-blue-700">评估总览</a>
              <a href="#facility-detail" className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-slate-700">单设施详情</a>
              <a href="#quant-calc" className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-slate-700">量化计算</a>
              <a href="#history-config" className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-slate-700">参数配置</a>
            </div>
          </div>

          <div className="xl:col-span-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[10px] uppercase tracking-[0.22em] text-slate-500">快捷操作</div>
                <div className="mt-1 text-sm font-semibold text-slate-900">评估、校准、导出</div>
              </div>
              <Gauge className="h-4 w-4 text-amber-500" />
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2">
              {[
                { label: '重算', icon: Calculator },
                { label: '调参', icon: SlidersHorizontal },
                { label: '报告', icon: FileDown },
              ].map((item) => (
                <button key={item.label} className="flex flex-col items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-[10px] font-black text-slate-700 hover:border-amber-300 hover:text-amber-700">
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section id="analysis-overview" className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-4 flex flex-col justify-between rounded-3xl border-l-[6px] border-amber-500 border-slate-200 bg-white p-8 shadow-sm">
            <div>
              <div className="mb-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">全球风险评分</div>
              <div className="mb-4 text-6xl font-black text-slate-900">68.4</div>
              <div className="mb-4 inline-flex items-center rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-bold text-amber-700">
                中度风险警告
              </div>
              <p className="text-sm leading-relaxed text-slate-600">欧非中东航线风险上升 12%。</p>
            </div>
            <div className="mt-8">
              <div className="mb-2 flex justify-between text-[10px] font-bold uppercase">
                <span className="text-emerald-600">正常</span>
                <span className="text-amber-600">升高</span>
                <span className="text-red-500">关键</span>
              </div>
              <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
                <div className="h-full w-[30%] bg-emerald-500" />
                <div className="relative h-full w-[38%] bg-amber-500">
                  <div className="absolute bottom-0 right-0 top-0 w-1.5 bg-white shadow-[0_0_15px_#fff]" />
                </div>
                <div className="h-full w-[32%] bg-slate-300" />
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-2 gap-8 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm md:grid-cols-3">
            <StatCard title="财务能力" value="24.2" change="-2.4%" icon={TrendingUp} color={{ bg: 'bg-emerald-50', text: 'text-emerald-600' }} index={0} />
            <StatCard title="运营效能" value="48.9" change="+5.1%" icon={Activity} color={{ bg: 'bg-amber-50', text: 'text-amber-600' }} index={1} />
            <StatCard title="地缘政治" value="82.1" change="+14.2%" icon={Globe} color={{ bg: 'bg-red-50', text: 'text-red-500' }} index={2} />
            <StatCard title="法规遵从" value="31.5" change="稳定" icon={AlertCircle} color={{ bg: 'bg-slate-100', text: 'text-slate-600' }} index={3} />
            <StatCard title="环境安全" value="19.8" change="-1.1%" icon={Shield} color={{ bg: 'bg-emerald-50', text: 'text-emerald-600' }} index={4} />
            <StatCard title="网络安全" value="54.0" change="+3.0%" icon={Terminal} color={{ bg: 'bg-amber-50', text: 'text-amber-600' }} index={5} />
          </div>
        </section>

        <section className="grid grid-cols-1 gap-6 xl:grid-cols-12">
          <div className="xl:col-span-8 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="mb-8 flex items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-slate-900">风险评分趋势</h3>
                <p className="text-xs text-slate-500">6个月历史基准对比</p>
              </div>
              <div className="flex rounded-lg border border-slate-200 bg-slate-50 p-1">
                <button className="rounded px-3 py-1 text-xs font-bold text-slate-500 hover:text-slate-900">按日</button>
                <button className="rounded border border-blue-200 bg-white px-3 py-1 text-xs font-bold text-blue-600 shadow-sm">按月</button>
              </div>
            </div>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendData}>
                  <defs>
                    <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 10 }} />
                  <YAxis hide />
                  <Tooltip
                    labelStyle={{ color: '#64748b', marginBottom: '4px', fontSize: '10px', fontWeight: 'bold' }}
                    contentStyle={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '12px', boxShadow: '0 10px 15px -3px rgba(15,23,42,0.08)' }}
                    itemStyle={{ color: '#0f172a', fontSize: '12px', fontWeight: 'bold' }}
                  />
                  <Area type="monotone" dataKey="score" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorScore)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="xl:col-span-4 flex flex-col rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="mb-8">
              <h3 className="text-lg font-bold text-slate-900">风险维度分布</h3>
              <p className="text-xs text-slate-500">归一化多值域风险矩阵</p>
            </div>
            <div className="min-h-[300px] flex-1">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                  <PolarGrid stroke="#e2e8f0" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 10 }} />
                  <Radar name="风险" dataKey="A" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.2} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="flex items-center gap-2">
                <Package className="h-4 w-4 text-amber-500" />
                <h3 className="text-lg font-bold text-slate-900">产品风险评分</h3>
              </div>
              <p className="mt-1 text-xs text-slate-500">按产品拆解供应、物流、库存、价格风险</p>
            </div>
            <button data-action="产品风险评分报告已加入导出队列" className="w-fit rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-[10px] font-black uppercase tracking-widest text-amber-700 hover:border-amber-300">
              导出产品评分
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3 xl:grid-cols-3">
            {productScoreRows.map((product) => (
              <div key={product.name} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 shadow-sm">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-sm font-bold text-slate-900">{product.name}</div>
                    <div className="mt-1 text-[10px] font-mono text-slate-500">{product.code}</div>
                  </div>
                  <div className={cn('text-2xl font-black', product.score >= 80 ? 'text-rose-500' : product.score >= 70 ? 'text-amber-500' : 'text-sky-600')}>
                    {product.score}
                  </div>
                </div>
                <div className="mt-4 space-y-3">
                  {[
                    ['供应', product.supply, 'bg-rose-400'],
                    ['物流', product.logistics, 'bg-amber-400'],
                    ['库存', product.inventory, 'bg-sky-400'],
                    ['价格', product.price, 'bg-emerald-400'],
                  ].map(([label, value, color]) => (
                    <div key={label as string}>
                      <div className="mb-1 flex items-center justify-between text-[10px]">
                        <span className="font-bold text-slate-500">{label}</span>
                        <span className="font-mono text-slate-500">{value}</span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-slate-200">
                        <div className={cn('h-full rounded-full', color as string)} style={{ width: `${value}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 rounded-xl border border-slate-200 bg-white px-3 py-2 text-[10px] text-slate-600">
                  主因：{product.factor}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="facility-detail" className="grid grid-cols-1 gap-6 xl:grid-cols-12">
          <div className="xl:col-span-5 space-y-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div>
              <h3 className="text-lg font-bold text-slate-900">单设施风险详情</h3>
              <p className="text-xs text-slate-500">评分卡、指标占比与事件时间线</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {facilityScorecard.map((item) => (
                <div key={item.label} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <div className="mb-2 text-[10px] font-bold uppercase tracking-widest text-slate-500">{item.label}</div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-slate-900">{item.value}</span>
                    <span className="text-[10px] font-bold text-emerald-600">{item.trend}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <div className="mb-3 text-[10px] font-black uppercase tracking-widest text-slate-500">指标权重占比</div>
              <div className="space-y-3">
                {weightMix.map((item) => (
                  <div key={item.label}>
                    <div className="mb-1 flex items-center justify-between text-[10px]">
                      <span className="font-bold text-slate-500">{item.label}</span>
                      <span className="font-mono text-slate-500">{item.value}%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-slate-200">
                      <div className={cn('h-full rounded-full', item.color)} style={{ width: `${item.value}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="xl:col-span-7 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900">风险事件时间线</h3>
                <p className="text-xs text-slate-500">拖拽查看关键事件与影响节点</p>
              </div>
              <button className="text-[10px] font-black uppercase text-blue-600">查看详情</button>
            </div>
            <div className="space-y-4">
              {[
                { time: '2026-04-21', title: '供应商交付延迟', detail: '关键零部件交付延误 36 小时' },
                { time: '2026-04-18', title: '港口拥堵预警', detail: '备用航线进入排队队列' },
                { time: '2026-04-12', title: '评估更新', detail: '风险评分上调至 6.2' },
              ].map((event) => (
                <div key={event.time} className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <div className="w-24 font-mono text-[10px] text-slate-500">{event.time}</div>
                  <div>
                    <div className="text-sm font-bold text-slate-900">{event.title}</div>
                    <div className="text-xs text-slate-600">{event.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="quant-calc" className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="text-[10px] font-black uppercase tracking-widest text-slate-500">经济损失</div>
            <div className="mt-3 text-3xl font-bold text-slate-900">$2.4M</div>
            <p className="mt-2 text-xs text-slate-500">基于库存缺口与替代成本估算</p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="text-[10px] font-black uppercase tracking-widest text-slate-500">影响范围</div>
            <div className="mt-3 text-3xl font-bold text-slate-900">18 站点</div>
            <p className="mt-2 text-xs text-slate-500">覆盖 5 条关键供应链通道</p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="text-[10px] font-black uppercase tracking-widest text-slate-500">恢复周期</div>
            <div className="mt-3 text-3xl font-bold text-slate-900">12 天</div>
            <p className="mt-2 text-xs text-slate-500">预计恢复至 80% 产能</p>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-6 xl:grid-cols-12">
          <div className="xl:col-span-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900">模型运行编排</h3>
                <p className="text-xs text-slate-500">从数据到报告的当前链路</p>
              </div>
              <Activity className="h-4 w-4 text-amber-500" />
            </div>
            <div className="mt-5 space-y-3">
              {modelSteps.map((step, index) => (
                <div key={step.label} className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full border border-amber-200 bg-amber-50 text-[10px] font-black text-amber-700">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <div className="text-xs font-bold text-slate-900">{step.label}</div>
                    <div className={cn('mt-0.5 text-[10px] font-black', step.tone)}>{step.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="xl:col-span-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900">评分解释与贡献因子</h3>
                <p className="text-xs text-slate-500">把模型结果拆成可追溯的业务原因</p>
              </div>
              <button className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-[10px] font-black uppercase tracking-widest text-slate-700 hover:text-slate-900">
                查看证据链
              </button>
            </div>
            <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-3">
              {explainRows.map((row) => (
                <div key={row.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="text-sm font-bold text-slate-900">{row.title}</div>
                    <div className={cn('font-mono text-xs font-black', row.score.startsWith('-') ? 'text-emerald-600' : 'text-red-500')}>
                      {row.score}
                    </div>
                  </div>
                  <p className="mt-3 text-xs leading-6 text-slate-600">{row.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="history-config" className="grid grid-cols-1 gap-6 xl:grid-cols-12">
          <div className="xl:col-span-7 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900">评估历史记录</h3>
                <p className="text-xs text-slate-500">支持批量操作与导出</p>
              </div>
              <button className="text-[10px] font-black uppercase text-blue-600">导出</button>
            </div>
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-[9px] font-black uppercase tracking-widest text-slate-500">
                  <th className="py-3">编号</th>
                  <th className="py-3">范围</th>
                  <th className="py-3">日期</th>
                  <th className="py-3 text-right">状态</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {assessmentHistory.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50">
                    <td className="py-3 font-mono text-slate-900">{row.id}</td>
                    <td className="py-3 text-slate-700">{row.scope}</td>
                    <td className="py-3 text-slate-500">{row.date}</td>
                    <td className="py-3 text-right">
                      <span className={cn('text-[10px] font-black uppercase', row.status === '进行中' ? 'text-amber-600' : 'text-emerald-600')}>
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="xl:col-span-5 space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div>
              <h3 className="text-lg font-bold text-slate-900">参数配置</h3>
              <p className="text-xs text-slate-500">指标、公式与默认值设置</p>
            </div>
            <div className="space-y-3">
              {configRows.map((row) => (
                <div key={row.name} className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
                  <div>
                    <div className="text-xs font-bold text-slate-900">{row.name}</div>
                    <div className="text-[10px] text-slate-500">{row.note}</div>
                  </div>
                  <div className="text-sm font-mono text-blue-600">{row.value}</div>
                </div>
              ))}
            </div>
            <button className="w-full rounded-xl bg-blue-600 py-2 text-[10px] font-black uppercase tracking-widest text-white hover:bg-blue-500">
              保存配置
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default RiskAnalysisView;
