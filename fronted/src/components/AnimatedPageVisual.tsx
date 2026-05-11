import React from 'react';
import { motion } from 'motion/react';

type AnimatedPageVisualProps = {
  title: string;
  subtitle: string;
  image: string;
  tone?: 'blue' | 'amber' | 'emerald' | 'rose';
  visual?: 'network' | 'model' | 'radar' | 'workflow' | 'knowledge' | 'security' | 'alerts';
  stats?: Array<{ label: string; value: string }>;
};

const toneMap = {
  blue: {
    line: '#38bdf8',
    soft: 'rgba(56,189,248,0.16)',
    softer: 'rgba(56,189,248,0.08)',
    glow: 'shadow-sky-500/20',
    pulse: 'bg-sky-300',
    badge: 'text-sky-100 border-sky-300/25 bg-sky-400/10',
    bar: 'from-sky-300 via-blue-400 to-cyan-200',
  },
  amber: {
    line: '#f59e0b',
    soft: 'rgba(245,158,11,0.16)',
    softer: 'rgba(245,158,11,0.08)',
    glow: 'shadow-amber-500/20',
    pulse: 'bg-amber-300',
    badge: 'text-amber-100 border-amber-300/25 bg-amber-400/10',
    bar: 'from-amber-200 via-orange-400 to-yellow-200',
  },
  emerald: {
    line: '#34d399',
    soft: 'rgba(52,211,153,0.16)',
    softer: 'rgba(52,211,153,0.08)',
    glow: 'shadow-emerald-500/20',
    pulse: 'bg-emerald-300',
    badge: 'text-emerald-100 border-emerald-300/25 bg-emerald-400/10',
    bar: 'from-emerald-200 via-teal-400 to-lime-200',
  },
  rose: {
    line: '#fb7185',
    soft: 'rgba(251,113,133,0.16)',
    softer: 'rgba(251,113,133,0.08)',
    glow: 'shadow-rose-500/20',
    pulse: 'bg-rose-300',
    badge: 'text-rose-100 border-rose-300/25 bg-rose-400/10',
    bar: 'from-rose-200 via-red-400 to-orange-200',
  },
};

export default function AnimatedPageVisual({ title, subtitle, image, tone = 'blue', visual = 'network', stats = [] }: AnimatedPageVisualProps) {
  const colors = toneMap[tone];
  const displayStats = stats.length ? stats : [
    { label: '在线节点', value: '68' },
    { label: '预警中', value: '17' },
    { label: '命中率', value: '93%' },
  ];

  const renderVisual = () => {
    if (visual === 'model') {
      return (
        <div className={`relative w-full max-w-[460px] rounded-[24px] border border-white/10 bg-slate-950/38 p-5 shadow-2xl ${colors.glow} backdrop-blur-xl`}>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-slate-500">Quant Engine</div>
              <div className="mt-1 text-sm font-semibold text-slate-100">模型评分仪表</div>
            </div>
            <div className={`rounded-full border px-2.5 py-1 text-[10px] ${colors.badge}`}>Calibrating</div>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-5">
            <div className="relative flex aspect-square items-center justify-center rounded-full border border-white/10" style={{ background: `conic-gradient(${colors.line} 0 245deg, rgba(255,255,255,0.08) 245deg 360deg)` }}>
              <div className="flex h-[72%] w-[72%] flex-col items-center justify-center rounded-full bg-[#071426]">
                <div className="text-3xl font-black text-white">68</div>
                <div className="text-[10px] uppercase tracking-widest text-slate-500">Risk Score</div>
              </div>
            </div>
            <div className="space-y-3 self-center">
              {[76, 52, 88, 61].map((width, index) => (
                <div key={index}>
                  <div className="mb-1 flex justify-between text-[10px] text-slate-500">
                    <span>Factor {index + 1}</span>
                    <span>{width}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-white/8">
                    <div style={{ width: `${width}%` }} className={`h-full rounded-full bg-gradient-to-r ${colors.bar}`} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    if (visual === 'radar') {
      return (
        <div className={`relative h-[220px] w-full max-w-[460px] overflow-hidden rounded-[24px] border border-white/10 bg-slate-950/38 p-5 shadow-2xl ${colors.glow} backdrop-blur-xl`}>
          <div className="absolute left-5 top-5 z-10">
            <div className="text-[10px] uppercase tracking-[0.2em] text-slate-500">Alert Radar</div>
            <div className="mt-1 text-sm font-semibold text-slate-100">全球信号扫描</div>
          </div>
          <div className="absolute right-8 top-8 h-36 w-36 rounded-full border border-white/10" />
          <div className="absolute right-14 top-14 h-24 w-24 rounded-full border border-white/10" />
          <div className="absolute right-20 top-20 h-12 w-12 rounded-full border border-white/10" />
          <div className="absolute right-8 top-8 h-36 w-36 rounded-full" style={{ background: `conic-gradient(from 0deg, ${colors.line}66, transparent 88deg)` }} />
          {[
            ['right-16', 'top-20'],
            ['right-28', 'top-32'],
            ['right-12', 'top-40'],
            ['right-32', 'top-16'],
          ].map(([x, y], index) => (
            <span key={index} className={`absolute ${x} ${y} h-2.5 w-2.5 rounded-full ${colors.pulse} shadow-[0_0_18px_currentColor]`} />
          ))}
          <div className="absolute bottom-5 left-5 right-5 grid grid-cols-3 gap-2">
            {['Port', 'Weather', 'Policy'].map((item) => (
              <div key={item} className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-[10px] text-slate-300">{item}</div>
            ))}
          </div>
        </div>
      );
    }

    if (visual === 'workflow') {
      return (
        <div className={`relative w-full max-w-[460px] rounded-[24px] border border-white/10 bg-slate-950/38 p-5 shadow-2xl ${colors.glow} backdrop-blur-xl`}>
          <div className="text-[10px] uppercase tracking-[0.2em] text-slate-500">Response Flow</div>
          <div className="mt-1 text-sm font-semibold text-slate-100">处置流程推进</div>
          <div className="relative mt-6 grid grid-cols-4 gap-2">
            <div className="absolute left-[12%] right-[12%] top-7 h-px bg-white/12" />
            <div className="absolute left-[78%] top-[25px] h-1.5 w-1.5 rounded-full" style={{ backgroundColor: colors.line, boxShadow: `0 0 16px ${colors.line}` }} />
            {['发现', '研判', '派单', '复盘'].map((step, index) => (
              <div key={step} className="relative rounded-2xl border border-white/10 bg-white/5 p-3 text-center">
                <div className="mx-auto flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-[10px] text-white" style={{ backgroundColor: index === 2 ? colors.soft : colors.softer }}>0{index + 1}</div>
                <div className="mt-3 text-xs font-semibold text-slate-200">{step}</div>
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-2xl border border-white/10 bg-white/5 p-3 text-xs text-slate-300">当前阶段：方案执行与验收确认</div>
        </div>
      );
    }

    if (visual === 'knowledge') {
      return (
        <div className={`relative w-full max-w-[460px] rounded-[24px] border border-white/10 bg-slate-950/38 p-5 shadow-2xl ${colors.glow} backdrop-blur-xl`}>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-slate-500">Knowledge Index</div>
              <div className="mt-1 text-sm font-semibold text-slate-100">文档检索与沉淀</div>
            </div>
            <div className={`rounded-full border px-2.5 py-1 text-[10px] ${colors.badge}`}>Indexed</div>
          </div>
          <div className="mt-5 space-y-2">
            {['港口拥堵 SOP', '替代供应商评估', '事件复盘模板'].map((doc, index) => (
              <div key={doc} className="rounded-2xl border border-white/10 bg-white/5 p-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-100">{doc}</span>
                  <span className="text-[10px] text-slate-500">v{index + 2}.1</span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/8">
                  <div style={{ width: `${64 + index * 8}%` }} className={`h-full rounded-full bg-gradient-to-r ${colors.bar}`} />
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (visual === 'security') {
      return (
        <div className={`relative flex h-[220px] w-full max-w-[460px] items-center justify-center overflow-hidden rounded-[24px] border border-white/10 bg-slate-950/38 p-5 shadow-2xl ${colors.glow} backdrop-blur-xl`}>
          <div className="absolute left-5 top-5">
            <div className="text-[10px] uppercase tracking-[0.2em] text-slate-500">Account Guard</div>
            <div className="mt-1 text-sm font-semibold text-slate-100">身份与权限防护</div>
          </div>
          <div className="absolute h-40 w-40 rounded-full border border-dashed border-white/16" />
          <div className="absolute h-28 w-28 rounded-full border border-white/12" />
          <div className="relative mt-10 flex h-20 w-20 items-center justify-center rounded-[28px] border border-white/10" style={{ backgroundColor: colors.soft, boxShadow: `0 0 70px ${colors.soft}` }}>
            <div className="h-9 w-7 rounded-b-lg rounded-t-xl border-2" style={{ borderColor: colors.line }} />
          </div>
          <div className="absolute bottom-5 left-5 right-5 grid grid-cols-3 gap-2 text-[10px] text-slate-300">
            {['Profile', 'MFA', 'Audit'].map((item) => <div key={item} className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-center">{item}</div>)}
          </div>
        </div>
      );
    }

    if (visual === 'alerts') {
      return (
        <div className={`relative w-full max-w-[460px] rounded-[24px] border border-white/10 bg-slate-950/38 p-5 shadow-2xl ${colors.glow} backdrop-blur-xl`}>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-slate-500">Event Stream</div>
              <div className="mt-1 text-sm font-semibold text-slate-100">热点告警队列</div>
            </div>
            <span className={`h-3 w-3 rounded-full ${colors.pulse}`} />
          </div>
          <div className="mt-5 space-y-3">
            {['高危航线拥堵', '苏伊士通行压力', '供应商交付延迟'].map((item, index) => (
              <div key={item} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-100">{item}</span>
                  <span className="text-[10px] text-slate-500">0{index + 1}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    return (
      <div className={`relative h-[220px] w-full max-w-[460px] overflow-hidden rounded-[24px] border border-white/10 bg-slate-950/38 p-5 shadow-2xl ${colors.glow} backdrop-blur-xl`}>
        <div className="absolute left-5 top-5 z-10">
          <div className="text-[10px] uppercase tracking-[0.2em] text-slate-500">Supply Network</div>
          <div className="mt-1 text-sm font-semibold text-slate-100">节点关系与链路状态</div>
        </div>
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 460 220">
          <g fill="none" stroke={colors.line} strokeOpacity="0.34" strokeWidth="1.5">
            <path d="M70 150 C155 60, 235 160, 330 75" />
            <path d="M125 92 C210 35, 275 140, 395 110" />
            <path d="M92 175 C190 195, 250 92, 380 166" />
          </g>
          {[[70, 150], [125, 92], [225, 125], [330, 75], [395, 110], [380, 166], [92, 175]].map(([cx, cy], index) => (
            <circle key={index} cx={cx} cy={cy} r={index === 2 ? 8 : 5} fill={colors.line} opacity={index === 2 ? 0.95 : 0.72} />
          ))}
        </svg>
      </div>
    );
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="relative min-h-[240px] overflow-hidden rounded-[28px] border border-[#242c3d] bg-[#071426]"
    >
      <img src={image} alt={title} className="absolute inset-0 h-full w-full object-cover opacity-36 saturate-[0.85]" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,11,22,0.96)_0%,rgba(7,20,38,0.86)_46%,rgba(7,20,38,0.56)_100%)]" />
      <div className="absolute inset-0 page-visual-grid opacity-20" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />

      <div className="relative z-10 grid min-h-[240px] grid-cols-1 gap-6 p-5 lg:grid-cols-12 lg:p-6">
        <div className="lg:col-span-7 flex flex-col justify-center">
          <div className={`inline-flex w-fit items-center rounded-full border px-3 py-1.5 text-[10px] uppercase tracking-[0.24em] ${colors.badge}`}>
            Live Command Panel
          </div>
          <h2 className="mt-4 text-2xl font-semibold text-white">{title}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-300">{subtitle}</p>
          <div className="mt-5 grid max-w-2xl grid-cols-3 gap-2">
            {displayStats.map((item, index) => (
              <div key={item.label} className="rounded-2xl border border-white/10 bg-slate-950/34 px-3 py-2 backdrop-blur-md">
                <div className="text-[10px] uppercase tracking-[0.14em] text-slate-500">{item.label}</div>
                <div className="mt-1 text-xl font-semibold text-white">
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 flex items-center justify-start lg:justify-end">
          {renderVisual()}
        </div>
      </div>
    </motion.section>
  );
}
