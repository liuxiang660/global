import React, { useState } from 'react';
import {
  AlertTriangle,
  Brain,
  CheckCircle2,
  Clock3,
  FileText,
  Lightbulb,
  Loader,
  RefreshCw,
  Send,
  ShieldCheck,
  TrendingDown,
  TrendingUp,
  Workflow,
} from 'lucide-react';
import { cn } from '../lib/utils';

type DisposalPhase = 'pending' | 'processing' | 'closed' | 'archived';
type StrategyType = 'conservative' | 'balanced' | 'aggressive';

interface RiskInfo {
  id: string;
  title: string;
  type: string;
  level: 'critical' | 'high' | 'medium' | 'low';
  scope: string;
  timeline: string;
  affectedEntities: string[];
}

interface DisposalStrategy {
  type: StrategyType;
  name: string;
  description: string;
  metrics: {
    riskReduction: number;
    cost: number;
    difficulty: number;
    responseTime: number;
    compliance: number;
    secondaryRisk: number;
  };
}

interface ExecutionPlan {
  id: string;
  phase: DisposalPhase;
  steps: Array<{ id: string; task: string; owner: string; deadline: string; status: 'pending' | 'in-progress' | 'completed' }>;
  evidence: Array<{ id: string; name: string; uploadedAt: string }>;
  notes: string;
}

const riskInfo: RiskInfo = {
  id: 'RD-20260514-001',
  title: '红海航线运力短期紧张',
  type: '运输中断风险',
  level: 'critical',
  scope: '全球 / 中东 / 欧洲',
  timeline: '72 小时内需启动对策',
  affectedEntities: ['宁波港', '鹿特丹港', '新加坡港', '华南配送中心'],
};

const disposalStrategies: DisposalStrategy[] = [
  {
    type: 'conservative',
    name: '保守避险方案',
    description: '优先规避风险，适合关键客户与高违约成本订单。',
    metrics: { riskReduction: 95, cost: 85, difficulty: 45, responseTime: 36, compliance: 98, secondaryRisk: 15 },
  },
  {
    type: 'balanced',
    name: '均衡稳健方案',
    description: '兼顾风险、成本与执行效率，适合作为默认处置路径。',
    metrics: { riskReduction: 78, cost: 58, difficulty: 62, responseTime: 24, compliance: 95, secondaryRisk: 28 },
  },
  {
    type: 'aggressive',
    name: '激进增效方案',
    description: '压缩成本投入，适合可接受短期波动的低优先级订单。',
    metrics: { riskReduction: 55, cost: 28, difficulty: 78, responseTime: 12, compliance: 88, secondaryRisk: 42 },
  },
];

const strategyDetails: Record<StrategyType, {
  scenario: string;
  route: string[];
  resources: string[];
  customerMessage: string;
  expectedResult: string;
  tradeoff: string;
}> = {
  conservative: {
    scenario: '适用于关键客户、违约成本高、交付窗口不可延误的订单。',
    route: ['锁定替代港口舱位', '优先释放高价值订单库存', '必要时启用空运补位', '客户逐单确认交付时间'],
    resources: ['备选港口仓容 2,400 TEU', '空运加急预算 $420K', '核心客户专线沟通小组'],
    customerMessage: '我们会优先保障核心订单交付，成本会有所上升，但延期风险最低。',
    expectedResult: '预计将关键订单延期控制在 1-2 天内，核心客户违约风险显著下降。',
    tradeoff: '成本压力最高，适合保交付，不适合全量订单统一执行。',
  },
  balanced: {
    scenario: '适用于多数客户订单，需要同时控制风险、成本和执行复杂度。',
    route: ['按客户优先级拆分订单批次', '核心订单转运，普通订单顺延', '同步锁定马尼拉港与华南仓容', '每日更新 ETA 与成本偏差'],
    resources: ['转运舱位 1,600 TEU', '港口仓容协调人 2 名', '客户通知模板与赔付预案'],
    customerMessage: '我们会对关键订单优先转运，其余订单透明同步 ETA，兼顾交付稳定和成本控制。',
    expectedResult: '预计 70% 以上订单维持可沟通交付窗口，整体成本上升控制在中等水平。',
    tradeoff: '风险和成本比较均衡，但需要客户分层和订单拆分能力配合。',
  },
  aggressive: {
    scenario: '适用于低优先级订单、成本敏感客户，或可接受短期延期的业务线。',
    route: ['保留原航线观察 24 小时', '只对高风险批次小规模转运', '压缩额外仓储与空运投入', '触发阈值后再升级方案'],
    resources: ['最小转运舱位 600 TEU', '异常订单监控看板', '升级阈值审批人'],
    customerMessage: '我们会尽量控制额外成本，并在风险超过阈值时立即升级处置。',
    expectedResult: '预计成本增幅最低，但部分订单延期可能扩大到 4-7 天。',
    tradeoff: '成本最低，但次生风险和客户沟通压力最高。',
  },
};

const aiReport = {
  causes: [
    '红海通道安全风险上升，部分船队绕行导致有效运力下降。',
    '替代航线短期无法完全填补缺口，舱位价格与靠泊窗口同步承压。',
    '新加坡港及鹿特丹港库存压力增加，后续卸港排队时间存在拉长风险。',
  ],
  directImpact: ['18 个欧洲交付订单预计延后 4-7 天', '华南港口库存释放成本上升 12-15%', '预计损失 $1.2M-$1.8M'],
  indirectImpact: ['下游客户可能触发合同罚款条款', '竞品可能抢占部分市场份额', '供应链金融融资成本上升'],
  trends: ['72 小时-10 天：运力紧张持续，建议立即启动转运预案', '10-30 天：北冰洋替代航线逐步补充，压力可能缓解', '长期：红海通道常态化压力，需要建立备选航线池'],
  bottlenecks: ['华南港口仓容：当前利用率 78%，备用空间有限', '夜班装卸人力偏紧，需要提前锁定班次', '备选港口成本较高，需要同步评估客户优先级'],
};

const caseReferences = [
  { id: 'case-001', title: '2022 乌克兰冲突 / 黑海航线中断', outcome: '启用多港转运 + 空运加急', result: '损失控制在 15%，成本增加 22%' },
  { id: 'case-002', title: '2021 苏伊士运河堵塞 / Ever Given', outcome: '库存提前释放 + 陆路替代', result: '延期 3 天解除，成本压力被消化' },
];

const phaseLabel: Record<DisposalPhase, string> = {
  pending: '待启动',
  processing: '处置中',
  closed: '已闭环',
  archived: '已归档',
};

const statusLabel = {
  pending: '待处理',
  'in-progress': '进行中',
  completed: '已完成',
};

const MetricBar: React.FC<{ label: string; value: number; color: string; muted?: boolean }> = ({ label, value, color, muted }) => (
  <div className="space-y-1.5">
    <div className="flex justify-between text-xs">
      <span className={muted ? 'text-slate-500' : 'text-slate-600'}>{label}</span>
      <span className="font-bold text-slate-900">{value}%</span>
    </div>
    <div className="h-2 overflow-hidden rounded-full bg-slate-200">
      <div className={cn('h-full rounded-full', color)} style={{ width: `${value}%` }} />
    </div>
  </div>
);

export const ActionCenterView: React.FC = () => {
  const [selectedStrategy, setSelectedStrategy] = useState<StrategyType>('balanced');
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiGeneratedReport, setAiGeneratedReport] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [executionPlan, setExecutionPlan] = useState<ExecutionPlan>({
    id: 'PLAN-001',
    phase: 'pending',
    steps: [
      { id: 's1', task: '联系华南港口确认仓容与靠泊窗口', owner: '李昊', deadline: '今日 18:00', status: 'pending' },
      { id: 's2', task: '启动马尼拉港转运报价谈判', owner: '陈嘉', deadline: '明日 10:00', status: 'in-progress' },
      { id: 's3', task: '向下游客户发布转运通知与交付预案', owner: '王若琳', deadline: '今日 20:00', status: 'pending' },
    ],
    evidence: [
      { id: 'e1', name: '港口舱位报价单.pdf', uploadedAt: '15:20' },
      { id: 'e2', name: '客户影响清单.xlsx', uploadedAt: '15:42' },
    ],
    notes: '',
  });

  const selectedStrategyData = disposalStrategies.find((s) => s.type === selectedStrategy)!;
  const selectedStrategyDetail = strategyDetails[selectedStrategy];
  const completedCount = executionPlan.steps.filter((step) => step.status === 'completed').length;

  const handleGenerateReport = async () => {
    if (!aiPrompt.trim()) return;
    setIsAiLoading(true);
    setAiGeneratedReport('');
    await new Promise((r) => setTimeout(r, 700));

    const intro = `事件ID：${riskInfo.id}\n事件：${riskInfo.title}\n范围：${riskInfo.scope} / ${riskInfo.timeline}\n\n`;
    let body = '';
    if (aiPrompt.includes('成因')) {
      body += `成因判断：\n1. ${aiReport.causes[0]}\n2. ${aiReport.causes[1]}\n3. ${aiReport.causes[2]}\n\n`;
    }
    if (aiPrompt.includes('方案') || aiPrompt.includes('推荐')) {
      body += `推荐方案：${selectedStrategyData.name}\n${selectedStrategyData.description}\n风险规避 ${selectedStrategyData.metrics.riskReduction}%，成本压力 ${selectedStrategyData.metrics.cost}%。\n\n`;
    }
    if (aiPrompt.includes('执行') || aiPrompt.includes('计划')) {
      body += `执行计划：\n${executionPlan.steps.map((step, index) => `${index + 1}. ${step.task}（${step.owner}，${step.deadline}）`).join('\n')}\n\n`;
    }
    if (!body) {
      body = `建议采用“${selectedStrategyData.name}”，先锁定备选港口仓容，再按客户优先级拆分交付批次。预计可将核心订单延期风险控制在可沟通窗口内。`;
    }

    setAiGeneratedReport(`${intro}${body}注：前端模拟生成，仅供页面交互演示。`);
    setIsAiLoading(false);
  };

  const updateStepStatus = (id: string) => {
    setExecutionPlan((current) => ({
      ...current,
      steps: current.steps.map((step) => {
        if (step.id !== id) return step;
        const nextStatus = step.status === 'pending' ? 'in-progress' : step.status === 'in-progress' ? 'completed' : 'pending';
        return { ...step, status: nextStatus };
      }),
    }));
  };

  return (
    <div className="flex-1 overflow-y-auto bg-slate-100 p-5 custom-scrollbar lg:p-6">
      <div className="mx-auto max-w-[1500px] space-y-5">
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="grid gap-0 xl:grid-cols-[minmax(0,1fr)_420px]">
            <div className="p-5 lg:p-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs font-bold text-red-700">
                  <AlertTriangle className="h-3.5 w-3.5" /> 紧急事件
                </span>
                <span className="rounded-full bg-slate-100 px-3 py-1 font-mono text-xs font-bold text-slate-600">{riskInfo.id}</span>
                <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-700">{riskInfo.timeline}</span>
              </div>

              <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-black tracking-tight text-slate-950 lg:text-3xl">{riskInfo.title}</h1>
                  <p className="mt-2 text-sm text-slate-600">{riskInfo.type} / {riskInfo.scope}</p>
                </div>
                <button className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2 text-sm font-bold text-white hover:bg-sky-500">
                  <RefreshCw className="h-4 w-4" /> AI 重新研判
                </button>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
                {[
                  ['风险等级', '严重'],
                  ['影响设施', `${riskInfo.affectedEntities.length} 个`],
                  ['预计损失', '$1.2M - $1.8M'],
                  ['处置进度', `${completedCount}/${executionPlan.steps.length}`],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <div className="text-xs font-semibold text-slate-500">{label}</div>
                    <div className="mt-1 text-lg font-black text-slate-950">{value}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-slate-200 bg-slate-50 p-5 xl:border-l xl:border-t-0">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-bold text-slate-950">当前推荐</div>
                  <div className="mt-1 text-xs text-slate-500">按风险规避、成本与响应时效综合排序</div>
                </div>
                <ShieldCheck className="h-6 w-6 text-emerald-600" />
              </div>
              <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                <div className="text-xl font-black text-emerald-700">{selectedStrategyData.name}</div>
                <p className="mt-2 text-sm leading-6 text-emerald-800">{selectedStrategyData.description}</p>
                <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-lg bg-white/80 p-2">
                    <div className="text-lg font-black text-emerald-700">{selectedStrategyData.metrics.riskReduction}%</div>
                    <div className="text-[10px] font-bold text-slate-500">风险规避</div>
                  </div>
                  <div className="rounded-lg bg-white/80 p-2">
                    <div className="text-lg font-black text-amber-600">{selectedStrategyData.metrics.cost}%</div>
                    <div className="text-[10px] font-bold text-slate-500">成本压力</div>
                  </div>
                  <div className="rounded-lg bg-white/80 p-2">
                    <div className="text-lg font-black text-sky-600">{selectedStrategyData.metrics.responseTime}h</div>
                    <div className="text-[10px] font-bold text-slate-500">响应时效</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_420px]">
          <main className="space-y-5">
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Brain className="h-5 w-5 text-sky-600" />
                  <div>
                    <h2 className="text-lg font-black text-slate-950">AI 处置报告生成</h2>
                    <p className="text-xs text-slate-500">输入报告侧重点，自动整理成因、方案与执行建议。</p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-sky-600 px-2.5 py-1 text-xs font-bold text-white">
                  GPT-5.4 mini
                </span>
              </div>

              <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_260px]">
                <textarea
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  placeholder="例如：生成成因分析、推荐方案、执行计划..."
                  className="min-h-[132px] w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-500 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-100"
                  disabled={isAiLoading}
                />
                <div className="flex flex-col gap-2">
                  {['成因分析', '推荐方案', '执行计划'].map((item) => (
                    <button
                      key={item}
                      onClick={() => setAiPrompt((current) => current ? `${current}、${item}` : item)}
                      className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-left text-sm font-bold text-slate-700 hover:border-sky-200 hover:bg-sky-50"
                    >
                      {item}
                    </button>
                  ))}
                  <button
                    onClick={handleGenerateReport}
                    disabled={isAiLoading || !aiPrompt.trim()}
                    className="mt-auto inline-flex items-center justify-center gap-2 rounded-lg bg-sky-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-sky-500 disabled:cursor-not-allowed disabled:bg-slate-300"
                  >
                    {isAiLoading ? <><Loader className="h-4 w-4 animate-spin" /> 生成中...</> : <><Send className="h-4 w-4" /> 生成报告</>}
                  </button>
                </div>
              </div>

              {aiGeneratedReport && (
                <div className="mt-4 whitespace-pre-wrap rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-7 text-slate-800">
                  {aiGeneratedReport}
                </div>
              )}
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <FileText className="h-5 w-5 text-sky-600" />
                  <div>
                    <h2 className="text-lg font-black text-slate-950">方案样例细节</h2>
                    <p className="text-xs text-slate-500">先看具体怎么处置、对客户怎么解释，再进入指标比较。</p>
                  </div>
                </div>
                <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-bold text-sky-700">{selectedStrategyData.name}</span>
              </div>

              <div className="grid gap-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(280px,0.9fr)]">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Execution Sample</div>
                  <div className="mt-2 text-sm font-bold text-slate-950">{selectedStrategyDetail.scenario}</div>
                  <div className="mt-4 space-y-3">
                    {selectedStrategyDetail.route.map((step, index) => (
                      <div key={step} className="flex gap-3 rounded-lg bg-white p-3">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sky-100 text-xs font-black text-sky-700">{index + 1}</span>
                        <div className="text-sm leading-6 text-slate-700">{step}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <DetailBlock title="资源配置" items={selectedStrategyDetail.resources} />
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                    <div className="text-xs font-black text-emerald-700">客户沟通样例</div>
                    <p className="mt-2 text-sm leading-6 text-emerald-900">{selectedStrategyDetail.customerMessage}</p>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-sky-200 bg-sky-50 p-4">
                      <div className="text-xs font-black text-sky-700">预期结果</div>
                      <p className="mt-2 text-xs leading-5 text-sky-900">{selectedStrategyDetail.expectedResult}</p>
                    </div>
                    <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
                      <div className="text-xs font-black text-amber-700">取舍说明</div>
                      <p className="mt-2 text-xs leading-5 text-amber-900">{selectedStrategyDetail.tradeoff}</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="mb-4 flex items-center gap-3">
                <Lightbulb className="h-5 w-5 text-emerald-600" />
                <div>
                  <h2 className="text-lg font-black text-slate-950">方案对比</h2>
                  <p className="text-xs text-slate-500">点击方案后，右侧推荐摘要与执行策略同步更新。</p>
                </div>
              </div>

              <div className="grid gap-3 lg:grid-cols-3">
                {disposalStrategies.map((strategy) => (
                  <button
                    key={strategy.type}
                    type="button"
                    onClick={() => setSelectedStrategy(strategy.type)}
                    className={cn(
                      'rounded-xl border p-4 text-left transition hover:border-sky-300 hover:shadow-sm',
                      selectedStrategy === strategy.type
                        ? 'border-sky-500 bg-sky-50 ring-2 ring-sky-100'
                        : 'border-slate-200 bg-white'
                    )}
                  >
                    <div className="flex min-h-[44px] items-start justify-between gap-3">
                      <div>
                        <div className="font-black text-slate-950">{strategy.name}</div>
                        <p className="mt-1 text-xs leading-5 text-slate-600">{strategy.description}</p>
                      </div>
                      {selectedStrategy === strategy.type && <CheckCircle2 className="h-5 w-5 shrink-0 text-sky-600" />}
                    </div>
                    <div className="mt-4 space-y-3">
                      <MetricBar label="风险规避" value={strategy.metrics.riskReduction} color="bg-emerald-500" />
                      <MetricBar label="成本压力" value={strategy.metrics.cost} color="bg-amber-500" />
                      <MetricBar label="执行难度" value={strategy.metrics.difficulty} color="bg-slate-500" />
                      <MetricBar label="合规性" value={strategy.metrics.compliance} color="bg-indigo-500" />
                    </div>
                  </button>
                ))}
              </div>
            </section>

            <section className="grid gap-5 lg:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="mb-4 flex items-center gap-2">
                  <TrendingDown className="h-5 w-5 text-red-500" />
                  <h3 className="font-black text-slate-950">影响研判</h3>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <ImpactList title="直接影响" items={aiReport.directImpact} tone="red" />
                  <ImpactList title="间接影响" items={aiReport.indirectImpact} tone="amber" />
                </div>
              </div>

              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 shadow-sm">
                <div className="mb-4 flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-amber-600" />
                  <h3 className="font-black text-amber-950">薄弱节点</h3>
                </div>
                <div className="space-y-2">
                  {aiReport.bottlenecks.map((node) => (
                    <div key={node} className="rounded-lg border border-amber-200 bg-white/70 px-3 py-2 text-xs leading-5 text-amber-900">
                      {node}
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </main>

          <aside className="space-y-5 xl:sticky xl:top-5 xl:self-start">
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Workflow className="h-5 w-5 text-sky-600" />
                  <div>
                    <h2 className="font-black text-slate-950">执行闭环</h2>
                    <p className="text-xs text-slate-500">{executionPlan.id}</p>
                  </div>
                </div>
                <select
                  value={executionPlan.phase}
                  onChange={(event) => setExecutionPlan((current) => ({ ...current, phase: event.target.value as DisposalPhase }))}
                  className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs font-bold text-slate-700"
                >
                  {Object.entries(phaseLabel).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                </select>
              </div>

              <div className="space-y-3">
                {executionPlan.steps.map((step, index) => (
                  <button
                    key={step.id}
                    onClick={() => updateStepStatus(step.id)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-left hover:border-sky-200 hover:bg-sky-50"
                  >
                    <div className="flex items-start gap-3">
                      <span className={cn(
                        'mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-black',
                        step.status === 'completed' ? 'bg-emerald-100 text-emerald-700' : step.status === 'in-progress' ? 'bg-sky-100 text-sky-700' : 'bg-slate-200 text-slate-600'
                      )}>
                        {step.status === 'completed' ? <CheckCircle2 className="h-4 w-4" /> : index + 1}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-bold text-slate-950">{step.task}</div>
                        <div className="mt-1 flex flex-wrap gap-2 text-xs text-slate-500">
                          <span>{step.owner}</span>
                          <span>/</span>
                          <span>{step.deadline}</span>
                          <span className="ml-auto font-bold text-slate-700">{statusLabel[step.status]}</span>
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="mb-4 flex items-center gap-2">
                <FileText className="h-5 w-5 text-slate-600" />
                <h3 className="font-black text-slate-950">证据与案例</h3>
              </div>
              <div className="space-y-2">
                {executionPlan.evidence.map((item) => (
                  <div key={item.id} className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
                    <span className="truncate text-xs font-bold text-slate-700">{item.name}</span>
                    <span className="text-[10px] text-slate-500">{item.uploadedAt}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 space-y-2">
                {caseReferences.map((item) => (
                  <div key={item.id} className="rounded-lg border border-slate-200 bg-white p-3">
                    <div className="text-xs font-black text-slate-950">{item.title}</div>
                    <div className="mt-1 text-xs leading-5 text-slate-600">{item.outcome}</div>
                    <div className="mt-1 text-xs font-bold text-emerald-700">{item.result}</div>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="mb-3 flex items-center gap-2">
                <Clock3 className="h-5 w-5 text-slate-600" />
                <h3 className="font-black text-slate-950">趋势窗口</h3>
              </div>
              <div className="space-y-2">
                {aiReport.trends.map((trend) => (
                  <div key={trend} className="rounded-lg bg-slate-50 p-3 text-xs leading-5 text-slate-600">{trend}</div>
                ))}
              </div>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
};

function ImpactList({ title, items, tone }: { title: string; items: string[]; tone: 'red' | 'amber' }) {
  return (
    <div>
      <h4 className={cn('mb-2 text-sm font-black', tone === 'red' ? 'text-red-700' : 'text-amber-700')}>{title}</h4>
      <div className="space-y-2">
        {items.map((item) => (
          <div key={item} className="flex gap-2 rounded-lg bg-slate-50 p-2 text-xs leading-5 text-slate-600">
            <span className={cn('mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full', tone === 'red' ? 'bg-red-500' : 'bg-amber-500')} />
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function DetailBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="text-xs font-black text-slate-700">{title}</div>
      <div className="mt-3 space-y-2">
        {items.map((item) => (
          <div key={item} className="flex gap-2 text-xs leading-5 text-slate-600">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ActionCenterView;
