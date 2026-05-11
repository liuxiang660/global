import React from 'react';
import { Clock3, Download, Flame, Layers3, MapPinned, RadioTower } from 'lucide-react';
import GlobalAlertMap from '../components/GlobalAlertMap';

type UnifiedRiskConsoleViewProps = {
  title: string;
  subtitle: string;
  accentLabel: string;
  hideHeader?: boolean;
  focusEventId?: string | null;
};

const mapStats = [
  { label: '地图事件', value: '11', tone: 'text-sky-300' },
  { label: '高危风险点', value: '3', tone: 'text-rose-300' },
  { label: '影响航线', value: '18', tone: 'text-amber-300' },
  { label: '数据源', value: '7', tone: 'text-emerald-300' },
];

export default function UnifiedRiskConsoleView({ title, subtitle, accentLabel, hideHeader = false, focusEventId = null }: UnifiedRiskConsoleViewProps) {
  return (
    <div className="min-h-[calc(100vh-56px)] bg-white px-4 py-4 lg:px-5 lg:py-5">
      <div className="mx-auto flex w-full max-w-[1720px] flex-col gap-4">
        {!hideHeader && (
          <header className="rounded-[24px] border border-slate-200 bg-white px-5 py-4 shadow-sm">
            <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-sky-400/20 bg-sky-500/10 px-3 py-1 text-[10px] font-black uppercase tracking-[0.22em] text-sky-200">
                    {accentLabel}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-emerald-200">
                    <RadioTower className="h-3.5 w-3.5" />
                    Live
                  </span>
                </div>
                <h1 className="mt-3 text-xl font-semibold text-slate-900 lg:text-2xl">{title}</h1>
                <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">{subtitle}</p>
              </div>

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 xl:w-[560px]">
                {mapStats.map((item) => (
                  <div key={item.label} className="rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2.5">
                    <div className="text-[10px] uppercase tracking-[0.18em] text-slate-500">{item.label}</div>
                    <div className={`mt-1 text-xl font-black ${item.tone}`}>{item.value}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-3">
              <div className="flex flex-wrap items-center gap-2 text-[10px] text-slate-400">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-slate-600">
                  <Clock3 className="h-3.5 w-3.5 text-sky-300" />
                  更新时间 2026-05-11 18:30
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-slate-600">
                  <Layers3 className="h-3.5 w-3.5 text-amber-300" />
                  热点事件 / 设施异常 / 航线风险
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                <button data-view="HOTSPOTS" data-label="热点事件中心" className="inline-flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 hover:border-rose-300/45">
                  <Flame className="h-4 w-4" />
                  热点事件
                </button>
                <button data-action="地图事件快照已加入导出队列" className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:border-sky-400/35">
                  <Download className="h-4 w-4" />
                  导出快照
                </button>
              </div>
            </div>
          </header>
        )}

        <section className="rounded-[24px] border border-slate-200 bg-white p-2 shadow-sm">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-3 px-1">
            <div className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.18em] text-slate-500">
              <MapPinned className="h-4 w-4 text-sky-400" />
              全球风险事件地图
            </div>
            <div className="flex flex-wrap gap-2 text-[10px]">
              <span className="rounded-full border border-red-500/20 bg-red-500/10 px-2.5 py-1 text-red-300">高危事件</span>
              <span className="rounded-full border border-amber-500/20 bg-amber-500/10 px-2.5 py-1 text-amber-300">中危事件</span>
              <span className="rounded-full border border-sky-500/20 bg-sky-500/10 px-2.5 py-1 text-sky-300">关注事件</span>
              <span className="rounded-full border border-violet-500/20 bg-violet-500/10 px-2.5 py-1 text-violet-300">设施点位</span>
            </div>
          </div>
          <GlobalAlertMap focusEventId={focusEventId} />
        </section>
      </div>
    </div>
  );
}
