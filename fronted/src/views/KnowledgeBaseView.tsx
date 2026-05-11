import React from 'react';
import { motion } from 'motion/react';
import {
  BarChart2,
  BookOpen,
  Briefcase,
  CheckCircle2,
  ExternalLink,
  Eye,
  Globe,
  History,
  Navigation,
  Plus,
  Search,
} from 'lucide-react';
import { cn } from '../lib/utils';

const knowledgeQuickStats = [
  { label: '可复用 SOP', value: '328', icon: BookOpen, tone: 'text-blue-500' },
  { label: '复盘完成率', value: '94%', icon: CheckCircle2, tone: 'text-emerald-500' },
  { label: '本周引用', value: '1.2k', icon: BarChart2, tone: 'text-amber-500' },
  { label: '最近更新', value: '3h', icon: History, tone: 'text-rose-500' },
];

const reportRows = [
  { id: '#EV-2023-0982', type: '海运风险', date: '2023-11-24', owner: '张利', status: '已完成', done: true },
  { id: '#EV-2023-1004', type: '地缘政治', date: '2023-12-01', owner: '马库斯', status: '进行中', done: false },
  { id: '#EV-2023-1021', type: '供应商违约', date: '2023-12-05', owner: '埃琳娜', status: '已完成', done: true },
];

const categories = [
  { label: '物流 SOP', docs: '128 条目', updated: '昨天', icon: Navigation, color: 'text-blue-500', bg: 'bg-blue-50' },
  { label: '地缘政治报告', docs: '45 条目', updated: '实时', icon: Globe, color: 'text-emerald-500', bg: 'bg-emerald-50' },
  { label: '替代货源方案', docs: '82 条目', updated: '每周', icon: Briefcase, color: 'text-amber-500', bg: 'bg-amber-50' },
];

export const KnowledgeBaseView: React.FC = () => {
  return (
    <div className="flex-1 overflow-y-auto bg-[#f4f8fd] p-6 text-slate-900 custom-scrollbar">
      <div className="mx-auto max-w-[1400px] space-y-6">
        <section className="grid grid-cols-1 gap-4 xl:grid-cols-12">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-7">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <div className="text-[10px] font-black uppercase tracking-[0.22em] text-slate-500">知识检索工作台</div>
                <div className="mt-2 text-xl font-black text-slate-950">复盘知识库</div>
                <div className="mt-1 text-sm leading-6 text-slate-600">按事件、区域、物料和处置方案快速定位经验。</div>
              </div>
              <button className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-3 py-2 text-[10px] font-black uppercase tracking-widest text-blue-700">
                <ExternalLink className="h-3.5 w-3.5" />
                导出知识包
              </button>
            </div>
            <div className="relative mt-4">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-emerald-400"
                placeholder="搜索：港口拥堵、替代供应商、海运 SOP"
              />
            </div>
            <div className="mt-3 flex flex-wrap gap-2 text-[10px] font-black uppercase tracking-widest">
              {['全部', '高频 SOP', '复盘报告', '专家共识', '待补充'].map((tag, index) => (
                <button key={tag} className={cn('rounded-full border px-3 py-1.5', index === 0 ? 'border-emerald-200 bg-emerald-50 text-emerald-700' : 'border-slate-200 bg-white text-slate-600 hover:text-slate-950')}>
                  {tag}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 xl:col-span-5">
            {knowledgeQuickStats.map((item) => (
              <div key={item.label} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="text-[10px] font-black uppercase tracking-[0.18em] text-slate-500">{item.label}</div>
                  <item.icon className={cn('h-4 w-4', item.tone)} />
                </div>
                <div className="mt-2 text-2xl font-black text-slate-950">{item.value}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <StatCard label="事后总结报告总数" value="1,284" tone="text-blue-600" detail="较上月增长 12%" />
          <StatCard label="报告完成率" value="94.2%" tone="text-emerald-600" progress={94.2} />
          <StatCard label="知识条目数" value="4,510" tone="text-amber-600" detail="本周新增 42 条专家共识" />
        </section>

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 p-6">
            <div>
              <h3 className="text-lg font-bold text-slate-950">事后总结报告管理</h3>
              <p className="text-xs text-slate-500">对已识别风险事件进行复盘、审计与质量评分。</p>
            </div>
            <button className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-[10px] font-black uppercase tracking-widest text-white shadow-lg shadow-blue-600/10 transition-all active:scale-95">
              <Plus className="h-3 w-3" />
              新建复盘
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-[9px] font-black uppercase tracking-widest text-slate-500">
                  <th className="px-6 py-4">事件 ID</th>
                  <th className="px-6 py-4">类型</th>
                  <th className="px-6 py-4">事件日期</th>
                  <th className="px-6 py-4">负责人</th>
                  <th className="px-6 py-4 text-center">状态</th>
                  <th className="px-6 py-4 text-right">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {reportRows.map((row) => (
                  <tr key={row.id} className="border-l-2 border-transparent transition-colors hover:border-blue-500 hover:bg-blue-50/40">
                    <td className="px-6 py-5 font-mono font-bold text-slate-700">{row.id}</td>
                    <td className="px-6 py-5 text-[9px] font-black uppercase tracking-widest text-slate-500">{row.type}</td>
                    <td className="px-6 py-5 text-slate-500">{row.date}</td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-2">
                        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 text-[8px] font-black uppercase text-slate-700">{row.owner[0]}</div>
                        <span className="text-slate-700">{row.owner}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-center">
                      <span className={cn('rounded-full border px-3 py-1 text-[9px] font-black uppercase', row.done ? 'border-emerald-200 bg-emerald-50 text-emerald-700' : 'border-blue-200 bg-blue-50 text-blue-700')}>
                        {row.status}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-right">
                      <Eye title="查看" className="inline-block h-4 w-4 text-slate-400 transition-colors hover:text-blue-500" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-8 xl:grid-cols-12">
          <div className="space-y-6 xl:col-span-4">
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">知识库分类</h3>
            <div className="grid gap-3">
              {categories.map((cat) => (
                <div key={cat.label} className="flex cursor-pointer items-center gap-5 rounded-2xl border border-slate-200 bg-white p-5 transition-all hover:border-blue-200">
                  <div className={cn('rounded-xl p-2.5', cat.bg)}>
                    <cat.icon className={cn('h-5 w-5', cat.color)} />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-bold text-slate-950">{cat.label}</div>
                    <div className="mt-0.5 text-[10px] text-slate-500">{cat.docs} / 更新于 {cat.updated}</div>
                  </div>
                  <Plus className="h-4 w-4 text-slate-400" />
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm xl:col-span-8">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">最近 SOP 更新</h3>
              <div className="flex gap-2">
                <span className="rounded bg-slate-100 px-2 py-1 text-[9px] font-black uppercase text-slate-500">全部</span>
                <span className="rounded border border-blue-200 bg-blue-50 px-2 py-1 text-[9px] font-black uppercase text-blue-700">高优先级</span>
              </div>
            </div>
            <div className="space-y-4">
              {[1, 2].map((item) => (
                <div key={item} className="cursor-pointer rounded-2xl border border-slate-200 bg-slate-50 p-5 transition-all hover:border-blue-200 hover:bg-blue-50/40">
                  <div className="mb-3 flex items-start justify-between">
                    <h4 className="text-sm font-bold text-slate-950">东南亚港口拥堵响应指南 V2.1</h4>
                    <span className="font-mono text-[9px] uppercase text-slate-500">3 小时前</span>
                  </div>
                  <p className="line-clamp-2 text-xs leading-relaxed text-slate-600">
                    针对新加坡或巴生港拥堵超过 48 小时的应急路线，包含替代港口、陆运接驳和客户交付窗口调整建议。
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-4">
                    <div className="flex items-center gap-6 text-[10px] font-bold uppercase text-slate-500">
                      <span className="flex items-center gap-1.5"><Eye className="h-3 w-3" /> 1,024</span>
                      <span>共识度 高</span>
                    </div>
                    <span className="text-[9px] font-black uppercase text-blue-600 hover:underline">阅读全文</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

function StatCard({ label, value, tone, detail, progress }: { label: string; value: string; tone: string; detail?: string; progress?: number }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <p className="mb-2 text-[10px] font-black uppercase tracking-widest text-slate-500">{label}</p>
      <h3 className={cn('text-3xl font-black', tone)}>{value}</h3>
      {typeof progress === 'number' ? (
        <div className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
          <motion.div initial={{ width: 0 }} animate={{ width: `${progress}%` }} className="h-full bg-emerald-500" />
        </div>
      ) : (
        <div className="mt-4 text-[10px] font-bold uppercase text-emerald-600">{detail}</div>
      )}
    </div>
  );
}
