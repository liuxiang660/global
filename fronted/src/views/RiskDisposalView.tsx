import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Brain,
  CheckCircle2,
  Clock,
  AlertTriangle,
  TrendingDown,
  TrendingUp,
  DollarSign,
  Users,
  Zap,
  FileText,
  Plus,
  Edit2,
  Save,
  Upload,
  MessageSquare,
  Archive,
  RefreshCw,
  BarChart3,
  Target,
  Shield,
  Lightbulb,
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
  steps: Array<{
    id: string;
    task: string;
    owner: string;
    deadline: string;
    status: 'pending' | 'in-progress' | 'completed';
  }>;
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
    description: '优先规避风险，可接受成本提升。',
    metrics: {
      riskReduction: 95,
      cost: 85,
      difficulty: 45,
      responseTime: 36,
      compliance: 98,
      secondaryRisk: 15,
    },
  },
  {
    type: 'balanced',
    name: '均衡稳健方案',
    description: '兼顾风险和成本，通用优选。',
    metrics: {
      riskReduction: 78,
      cost: 58,
      difficulty: 62,
      responseTime: 24,
      compliance: 95,
      secondaryRisk: 28,
    },
  },
  {
    type: 'aggressive',
    name: '激进增效方案',
    description: '最小成本投入，接受可控风险。',
    metrics: {
      riskReduction: 55,
      cost: 28,
      difficulty: 78,
      responseTime: 12,
      compliance: 88,
      secondaryRisk: 42,
    },
  },
];

const aiReport = {
  causes: [
    '胡塞武装频繁袭击商船，通过苏伊士运河船队减少 30%',
    '替代北冰洋航线正在筹备，短期运力缺口无法填补',
    '新加坡港及鹿特丹港库存压力增加，靠泊窗口延长',
  ],
  directImpact: [
    '18 个欧洲交付订单预计延后 4-7 天',
    '华南港口库存释放成本上升 12-15%',
    '预期损失 $1.2M-$1.8M',
  ],
  indirectImpact: [
    '下游客户可能触发合同罚款条款',
    '竞品可能抢占市场份额',
    '供应链金融融资成本上升',
  ],
  trends: [
    '中短期（72h-10d）：运力紧张持续，建议立即启动转运',
    '中期（10d-30d）：北冰洋航线逐步补充，压力缓解',
    '长期：红海通道常态化压力，需要长期备选方案',
  ],
  bottlenecks: [
    '华南港口仓容：目前利用率 78%，备用空间有限',
    '人力资源：夜班装卸工人紧缺',
    '备选港口：马尼拉港靠泊费用较高',
  ],
};

const caseReferences = [
  {
    id: 'case-001',
    title: '2022 年乌克兰冲突 · 黑海航线中断',
    outcome: '实施方案：启用多港转运 + 空运加急',
    result: '损失控制在 15%，成本增加 22%',
  },
  {
    id: 'case-002',
    title: '2021 年苏伊士运河堵塞 · Ever Given 事件',
    outcome: '实施方案：库存提前释放 + 陆路替代',
    result: '延期 3 天解除，成本压力消化',
  },
];

const MetricBar: React.FC<{ label: string; value: number; color: string }> = ({ label, value, color }) => (
  <div className="space-y-1">
    <div className="flex justify-between text-xs">
      <span className="text-slate-600">{label}</span>
      <span className="font-bold text-slate-900">{value}%</span>
    </div>
    <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
      <div
        className={cn('h-full transition-all', color)}
        style={{ width: `${value}%` }}
      />
    </div>
  </div>
);

export const RiskDisposalView: React.FC = () => {
  const [selectedStrategy, setSelectedStrategy] = useState<StrategyType>('balanced');
  const [executionPhase, setExecutionPhase] = useState<DisposalPhase>('pending');
  const [isEditingPlan, setIsEditingPlan] = useState(false);
  const [executionPlan, setExecutionPlan] = useState<ExecutionPlan>({
    id: 'PLAN-001',
    phase: 'pending',
    steps: [
      { id: 's1', task: '联系华南港口确认库容', owner: '李昊', deadline: '今日 18:00', status: 'pending' },
      { id: 's2', task: '启动与马尼拉港谈判', owner: '陈嘉', deadline: '明日 10:00', status: 'pending' },
      { id: 's3', task: '发布转运通知给下游', owner: '王若琳', deadline: '今日 20:00', status: 'pending' },
    ],
    evidence: [],
    notes: '',
  });

  const selectedStrategyData = disposalStrategies.find((s) => s.type === selectedStrategy)!;

  return (
    <div className="flex-1 p-6 bg-slate-100 overflow-y-auto custom-scrollbar">
      <div className="max-w-[1600px] mx-auto space-y-6">
        {/* Header */}
        <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs font-bold text-red-700">
                  <AlertTriangle className="h-3 w-3" /> 紧急事件
                </span>
                <span className="text-xs text-slate-500">{riskInfo.id}</span>
              </div>
              <h1 className="mt-3 text-2xl font-black text-slate-900">{riskInfo.title}</h1>
              <p className="mt-2 text-sm text-slate-600">{riskInfo.scope} · {riskInfo.timeline}</p>
            </div>
            <button className="rounded-lg bg-sky-600 px-4 py-2 text-xs font-black text-white hover:bg-sky-500 inline-flex items-center gap-2">
              <RefreshCw className="h-4 w-4" /> AI 重新研判
            </button>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
            {[
              ['风险类型', riskInfo.type],
              ['等级', '严重'],
              ['涉及设施', riskInfo.affectedEntities.length + ' 个'],
              ['预期损失', '$1.2M - $1.8M'],
            ].map(([label, value]) => (
              <div key={label} className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div className="text-xs text-slate-500">{label}</div>
                <div className="mt-1 text-sm font-bold text-slate-900">{value}</div>
              </div>
            ))}
          </div>
        </section>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* 3.2 AI 智能研判报告 */}
          <section className="lg:col-span-2 rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-5">
              <Brain className="h-5 w-5 text-sky-600" />
              <h2 className="text-lg font-bold text-slate-900">AI 智能研判报告</h2>
            </div>

            <div className="space-y-5">
              <div>
                <h3 className="text-sm font-bold text-slate-900 mb-2">风险成因</h3>
                <ul className="space-y-2">
                  {aiReport.causes.map((cause, i) => (
                    <li key={i} className="flex gap-2 text-xs text-slate-600">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-sky-500 shrink-0" />
                      <span>{cause}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 mb-2 flex items-center gap-1">
                    <TrendingDown className="h-4 w-4 text-red-500" /> 直接影响
                  </h3>
                  <ul className="space-y-1">
                    {aiReport.directImpact.map((impact, i) => (
                      <li key={i} className="text-xs text-slate-600">• {impact}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 mb-2 flex items-center gap-1">
                    <TrendingUp className="h-4 w-4 text-amber-500" /> 间接影响
                  </h3>
                  <ul className="space-y-1">
                    {aiReport.indirectImpact.map((impact, i) => (
                      <li key={i} className="text-xs text-slate-600">• {impact}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="border-t border-slate-200 pt-4">
                <h3 className="text-sm font-bold text-slate-900 mb-2">演变趋势</h3>
                <div className="space-y-2">
                  {aiReport.trends.map((trend, i) => (
                    <div key={i} className="rounded-lg bg-slate-50 p-2 text-xs text-slate-600">
                      {trend}
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-lg border border-amber-200 bg-amber-50 p-3">
                <h3 className="text-xs font-bold text-amber-900 mb-2">供应链薄弱节点定位</h3>
                <ul className="space-y-1">
                  {aiReport.bottlenecks.map((node, i) => (
                    <li key={i} className="text-xs text-amber-800">📌 {node}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* 3.4 AI 最优方案推荐 */}
          <section className="rounded-lg border border-emerald-200 bg-emerald-50 p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-5">
              <Lightbulb className="h-5 w-5 text-emerald-600" />
              <h2 className="text-lg font-bold text-emerald-900">AI 最优推荐</h2>
            </div>

            <div className="space-y-4">
              <div className="rounded-lg border border-emerald-300 bg-white p-4">
                <div className="text-sm font-bold text-emerald-900 mb-2">推荐方案</div>
                <div className="text-2xl font-black text-emerald-600">均衡稳健方案</div>
                <p className="mt-2 text-xs text-emerald-700">
                  兼顾风险规避与成本控制，符合当前风险场景和企业风控配置。
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-xs font-bold text-emerald-900">推荐理由</h3>
                <ul className="space-y-1">
                  {[
                    '风险规避效果显著（78%）',
                    '成本增幅可控（58%）',
                    '执行难度适中（62%）',
                    '合规风险最低（95%）',
                  ].map((reason, i) => (
                    <li key={i} className="flex gap-2 text-xs text-emerald-700">
                      <CheckCircle2 className="h-3.5 w-3.5 mt-0.5 flex-shrink-0" />
                      <span>{reason}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-lg border border-amber-200 bg-amber-50 p-3">
                <h3 className="text-xs font-bold text-amber-900 mb-2">风险短板提示</h3>
                <ul className="space-y-1 text-xs text-amber-800">
                  <li>• 次生风险：28%（库存积压风险）</li>
                  <li>• 响应周期：24 小时（需提前启动）</li>
                </ul>
              </div>

              <button className="w-full rounded-lg bg-emerald-600 px-4 py-2 text-xs font-black text-white hover:bg-emerald-500">
                确认采纳此方案
              </button>
            </div>
          </section>
        </div>

        {/* 3.3 AI 多策略对比核心区 */}
        <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900 mb-5 flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-sky-600" />
            AI 多策略对比
          </h2>

          <div className="grid gap-4 lg:grid-cols-3">
            {disposalStrategies.map((strategy) => (
              <motion.div
                key={strategy.type}
                onClick={() => setSelectedStrategy(strategy.type)}
                className={cn(
                  'rounded-lg border-2 p-4 cursor-pointer transition-all',
                  selectedStrategy === strategy.type
                    ? 'border-sky-500 bg-sky-50 shadow-md'
                    : 'border-slate-200 bg-slate-50 hover:border-slate-300'
                )}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-bold text-slate-900">{strategy.name}</h3>
                    <p className="text-xs text-slate-600 mt-1">{strategy.description}</p>
                  </div>
                  {selectedStrategy === strategy.type && (
                    <CheckCircle2 className="h-5 w-5 text-sky-600 flex-shrink-0" />
                  )}
                </div>

                <div className="space-y-3">
                  <MetricBar label="风险规避" value={strategy.metrics.riskReduction} color="bg-emerald-500" />
                  <MetricBar label="成本提升" value={strategy.metrics.cost} color="bg-amber-500" />
                  <MetricBar label="执行难度" value={strategy.metrics.difficulty} color="bg-red-500" />
                  <MetricBar label="响应时效" value={100 - strategy.metrics.responseTime} color="bg-sky-500" />
                  <MetricBar label="合规性" value={strategy.metrics.compliance} color="bg-emerald-600" />
                  <MetricBar label="次生风险" value={strategy.metrics.secondaryRisk} color="bg-red-600" />
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* 3.5 方案落地执行区 */}
          <section className="lg:col-span-2 rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Target className="h-5 w-5 text-sky-600" />
                方案落地执行区
              </h2>
              {!isEditingPlan && (
                <button
                  onClick={() => setIsEditingPlan(true)}
                  className="rounded-lg bg-sky-100 px-3 py-1.5 text-xs font-bold text-sky-700 hover:bg-sky-200 inline-flex items-center gap-1"
                >
                  <Edit2 className="h-3.5 w-3.5" /> 编辑计划
                </button>
              )}
            </div>

            {/* 状态流转 */}
            <div className="mb-5 flex gap-2">
              {(['pending', 'processing', 'closed', 'archived'] as const).map((phase) => (
                <button
                  key={phase}
                  onClick={() => setExecutionPhase(phase)}
                  className={cn(
                    'px-3 py-1.5 text-xs font-bold rounded-lg transition-all',
                    executionPhase === phase
                      ? 'bg-sky-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  )}
                >
                  {['待处置', '处置中', '已闭环', '忽略归档'][['pending', 'processing', 'closed', 'archived'].indexOf(phase)]}
                </button>
              ))}
            </div>

            {/* 执行步骤 */}
            <div className="space-y-3 mb-6">
              {executionPlan.steps.map((step) => (
                <div key={step.id} className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={step.status === 'completed'}
                          className="rounded"
                        />
                        <span className={cn('text-sm font-semibold', step.status === 'completed' ? 'line-through text-slate-400' : 'text-slate-900')}>
                          {step.task}
                        </span>
                      </div>
                      <div className="mt-2 flex gap-4 text-xs text-slate-500">
                        <span>👤 {step.owner}</span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" /> {step.deadline}
                        </span>
                      </div>
                    </div>
                    <span className={cn(
                      'px-2 py-1 rounded text-xs font-bold text-white',
                      step.status === 'completed' ? 'bg-emerald-500' :
                      step.status === 'in-progress' ? 'bg-sky-500' : 'bg-slate-400'
                    )}>
                      {['待处理', '进行中', '已完成'][['pending', 'in-progress', 'completed'].indexOf(step.status as any)]}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* 凭证上传 */}
            <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-4 text-center mb-4">
              <Upload className="h-6 w-6 text-slate-400 mx-auto mb-2" />
              <p className="text-xs text-slate-600">点击或拖拽上传处置凭证（照片、文件）</p>
            </div>

            {/* 复盘备注 */}
            {isEditingPlan && (
              <div className="mb-4">
                <label className="block text-xs font-bold text-slate-700 mb-2">复盘备注</label>
                <textarea
                  value={executionPlan.notes}
                  onChange={(e) => setExecutionPlan({ ...executionPlan, notes: e.target.value })}
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 outline-none"
                  rows={3}
                  placeholder="记录执行过程中的关键信息、变更说明等..."
                />
              </div>
            )}

            {isEditingPlan && (
              <button
                onClick={() => setIsEditingPlan(false)}
                className="w-full rounded-lg bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-500 inline-flex items-center justify-center gap-2"
              >
                <Save className="h-4 w-4" /> 保存执行计划
              </button>
            )}
          </section>

          {/* 3.6 案例参考与归档溯源 */}
          <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 mb-5 flex items-center gap-2">
              <FileText className="h-5 w-5 text-sky-600" />
              案例参考
            </h2>

            <div className="space-y-3 mb-6">
              {caseReferences.map((caseItem) => (
                <div key={caseItem.id} className="rounded-lg border border-slate-200 bg-slate-50 p-3 hover:bg-slate-100 cursor-pointer transition-all">
                  <h3 className="text-xs font-bold text-slate-900">{caseItem.title}</h3>
                  <p className="text-xs text-slate-600 mt-1">{caseItem.outcome}</p>
                  <p className="text-xs text-emerald-700 font-semibold mt-2">✓ {caseItem.result}</p>
                </div>
              ))}
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <h3 className="text-xs font-bold text-slate-900 mb-3 flex items-center gap-2">
                <Archive className="h-4 w-4" /> 审计溯源
              </h3>
              <div className="space-y-2 text-xs text-slate-600">
                <div className="flex justify-between pb-2 border-b border-slate-200">
                  <span>风险研判</span>
                  <span className="text-slate-400">2026-05-14 16:30</span>
                </div>
                <div className="flex justify-between pb-2 border-b border-slate-200">
                  <span>方案选定</span>
                  <span className="text-slate-400">待执行</span>
                </div>
                <div className="flex justify-between pb-2 border-b border-slate-200">
                  <span>执行启动</span>
                  <span className="text-slate-400">待执行</span>
                </div>
                <div className="flex justify-between">
                  <span>闭环归档</span>
                  <span className="text-slate-400">待执行</span>
                </div>
              </div>
            </div>

            <button className="mt-4 w-full rounded-lg bg-slate-200 px-4 py-2 text-xs font-bold text-slate-900 hover:bg-slate-300">
              导出台账
            </button>
          </section>
        </div>
      </div>
    </div>
  );
};
