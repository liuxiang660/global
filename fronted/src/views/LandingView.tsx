import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import HeroBanner from '../components/HeroBanner';

const sectionImages = {
  solutions: 'https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&w=1800&q=82',
  advantages: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1800&q=82',
  capabilities: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1800&q=82',
  workflow: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1800&q=82',
  alerts: 'https://images.unsplash.com/photo-1529070538774-1843cb3265df?auto=format&fit=crop&w=1800&q=82',
  cases: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=1800&q=82',
  insights: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1800&q=82',
  security: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1800&q=82',
  ecosystem: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1800&q=82',
  results: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1800&q=82',
  partners: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1800&q=82',
};

type BackdropVariant = 'routes' | 'cards' | 'bars' | 'steps' | 'alerts' | 'gallery' | 'matrix' | 'shield' | 'orbit' | 'results' | 'partners';
type BackdropPalette = 'harbor' | 'clean' | 'violet' | 'process' | 'alert' | 'industry' | 'data' | 'secure' | 'network' | 'growth' | 'ecosystem';

const paletteMap: Record<BackdropPalette, { primary: string; secondary: string; accent: string; overlay: string; ribbon: string; text: string; particle: string; meter: string }> = {
  harbor: {
    primary: '#38bdf8',
    secondary: '#f97316',
    accent: '#fbbf24',
    overlay: 'bg-[linear-gradient(90deg,rgba(4,12,24,0.84),rgba(6,28,48,0.54),rgba(45,19,8,0.76))]',
    ribbon: 'section-ribbon-harbor',
    text: 'border-orange-200/18 bg-slate-950/34 text-orange-50',
    particle: 'bg-orange-200/70',
    meter: 'from-orange-300/80 via-sky-300/80 to-cyan-200/80',
  },
  clean: {
    primary: '#2563eb',
    secondary: '#14b8a6',
    accent: '#0ea5e9',
    overlay: 'bg-[linear-gradient(90deg,rgba(241,245,249,0.8),rgba(219,234,254,0.55),rgba(240,253,250,0.78))]',
    ribbon: 'section-ribbon-clean',
    text: 'border-blue-700/12 bg-white/46 text-slate-700',
    particle: 'bg-blue-600/50',
    meter: 'from-blue-500/70 via-teal-400/70 to-slate-600/50',
  },
  violet: {
    primary: '#a78bfa',
    secondary: '#22d3ee',
    accent: '#f0abfc',
    overlay: 'bg-[linear-gradient(90deg,rgba(15,10,34,0.86),rgba(28,20,58,0.58),rgba(3,35,50,0.82))]',
    ribbon: 'section-ribbon-violet',
    text: 'border-fuchsia-200/18 bg-slate-950/34 text-fuchsia-50',
    particle: 'bg-fuchsia-200/70',
    meter: 'from-fuchsia-300/80 via-violet-300/80 to-cyan-300/80',
  },
  process: {
    primary: '#0f766e',
    secondary: '#f59e0b',
    accent: '#65a30d',
    overlay: 'bg-[linear-gradient(90deg,rgba(236,253,245,0.82),rgba(220,252,231,0.56),rgba(254,243,199,0.74))]',
    ribbon: 'section-ribbon-process',
    text: 'border-emerald-800/12 bg-white/42 text-slate-700',
    particle: 'bg-emerald-600/50',
    meter: 'from-emerald-500/70 via-lime-400/70 to-amber-400/70',
  },
  alert: {
    primary: '#fb7185',
    secondary: '#f97316',
    accent: '#facc15',
    overlay: 'bg-[linear-gradient(90deg,rgba(39,8,18,0.88),rgba(69,20,14,0.62),rgba(15,23,42,0.84))]',
    ribbon: 'section-ribbon-alert',
    text: 'border-rose-200/18 bg-slate-950/38 text-rose-50',
    particle: 'bg-rose-200/75',
    meter: 'from-rose-300/80 via-orange-300/80 to-yellow-200/80',
  },
  industry: {
    primary: '#f59e0b',
    secondary: '#64748b',
    accent: '#fb923c',
    overlay: 'bg-[linear-gradient(90deg,rgba(255,247,237,0.82),rgba(254,243,199,0.52),rgba(226,232,240,0.76))]',
    ribbon: 'section-ribbon-industry',
    text: 'border-amber-800/12 bg-white/42 text-slate-700',
    particle: 'bg-amber-600/50',
    meter: 'from-amber-500/70 via-orange-400/70 to-slate-500/60',
  },
  data: {
    primary: '#22d3ee',
    secondary: '#818cf8',
    accent: '#2dd4bf',
    overlay: 'bg-[linear-gradient(90deg,rgba(4,18,32,0.86),rgba(8,47,73,0.56),rgba(30,27,75,0.82))]',
    ribbon: 'section-ribbon-data',
    text: 'border-cyan-200/18 bg-slate-950/34 text-cyan-50',
    particle: 'bg-cyan-200/75',
    meter: 'from-cyan-300/80 via-indigo-300/80 to-teal-300/80',
  },
  secure: {
    primary: '#34d399',
    secondary: '#60a5fa',
    accent: '#a7f3d0',
    overlay: 'bg-[linear-gradient(90deg,rgba(3,24,20,0.88),rgba(6,42,47,0.6),rgba(5,15,30,0.84))]',
    ribbon: 'section-ribbon-secure',
    text: 'border-emerald-200/18 bg-slate-950/36 text-emerald-50',
    particle: 'bg-emerald-200/70',
    meter: 'from-emerald-300/80 via-blue-300/80 to-teal-200/80',
  },
  network: {
    primary: '#60a5fa',
    secondary: '#c084fc',
    accent: '#f0abfc',
    overlay: 'bg-[linear-gradient(90deg,rgba(12,20,45,0.88),rgba(30,27,75,0.58),rgba(8,24,48,0.84))]',
    ribbon: 'section-ribbon-network',
    text: 'border-violet-200/18 bg-slate-950/34 text-violet-50',
    particle: 'bg-violet-200/70',
    meter: 'from-blue-300/80 via-violet-300/80 to-fuchsia-300/80',
  },
  growth: {
    primary: '#84cc16',
    secondary: '#22c55e',
    accent: '#facc15',
    overlay: 'bg-[linear-gradient(90deg,rgba(7,25,17,0.88),rgba(20,83,45,0.58),rgba(44,29,4,0.82))]',
    ribbon: 'section-ribbon-growth',
    text: 'border-lime-200/18 bg-slate-950/34 text-lime-50',
    particle: 'bg-lime-200/70',
    meter: 'from-lime-300/80 via-emerald-300/80 to-yellow-200/80',
  },
  ecosystem: {
    primary: '#f472b6',
    secondary: '#38bdf8',
    accent: '#fbbf24',
    overlay: 'bg-[linear-gradient(90deg,rgba(42,12,32,0.86),rgba(12,35,55,0.56),rgba(55,36,10,0.82))]',
    ribbon: 'section-ribbon-ecosystem',
    text: 'border-pink-200/18 bg-slate-950/34 text-pink-50',
    particle: 'bg-pink-200/70',
    meter: 'from-pink-300/80 via-sky-300/80 to-amber-200/80',
  },
};

function SectionBackdrop({ image, label, variant = 'routes', palette = 'harbor' }: { image: string; label: string; variant?: BackdropVariant; palette?: BackdropPalette }) {
  const colors = paletteMap[palette];
  const primary = colors.primary;
  const secondary = colors.secondary;
  const textClass = colors.text;
  const isLightPalette = palette === 'clean' || palette === 'process' || palette === 'industry';

  const renderVisual = () => {
    if (variant === 'cards') {
      return (
        <div className="absolute right-[6%] top-[16%] hidden w-[360px] grid-cols-2 gap-3 lg:grid">
          {['多源接入', '智能预警', '闭环处置', '决策看板'].map((item, index) => (
            <motion.div
              key={item}
              animate={{ y: [0, -10, 0], rotate: [0, index % 2 ? -1 : 1, 0] }}
              transition={{ duration: 4 + index * 0.3, repeat: Infinity, ease: 'easeInOut' }}
              className={`rounded-2xl border px-4 py-3 text-xs backdrop-blur-xl ${textClass}`}
            >
              <div className="text-[10px] uppercase tracking-[0.18em] opacity-60">0{index + 1}</div>
              <div className="mt-2 font-semibold">{item}</div>
            </motion.div>
          ))}
        </div>
      );
    }

    if (variant === 'bars') {
      return (
        <div className="absolute bottom-[12%] right-[8%] hidden h-44 w-[360px] items-end gap-2 rounded-3xl border border-white/10 bg-slate-950/28 p-5 backdrop-blur-xl lg:flex">
          {[42, 78, 55, 92, 64, 83, 48, 72, 96, 58].map((height, index) => (
            <motion.span
              key={index}
              animate={{ height: [`${Math.max(height - 18, 20)}%`, `${height}%`, `${Math.max(height - 10, 28)}%`] }}
              transition={{ duration: 2.8, delay: index * 0.12, repeat: Infinity, ease: 'easeInOut' }}
              className="flex-1 rounded-t"
              style={{ background: `linear-gradient(to top, ${secondary}, ${primary})` }}
            />
          ))}
        </div>
      );
    }

    if (variant === 'steps') {
      return (
        <div className="absolute right-[7%] top-[18%] hidden w-[340px] space-y-3 lg:block">
          {['接入', '识别', '预警', '处置'].map((item, index) => (
            <motion.div
              key={item}
              animate={{ x: [0, index % 2 ? 12 : -12, 0], opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 3.8, delay: index * 0.35, repeat: Infinity, ease: 'easeInOut' }}
              className={`rounded-full border px-4 py-2 text-xs backdrop-blur-xl ${textClass}`}
            >
              <span className="mr-3 font-mono opacity-60">0{index + 1}</span>{item}
            </motion.div>
          ))}
        </div>
      );
    }

    if (variant === 'alerts') {
      return (
        <div className="absolute right-[6%] top-[18%] hidden w-[380px] space-y-3 lg:block">
          {[
            ['高危', '南海航线拥堵', 'text-red-300'],
            ['中危', '越南制造延迟', 'text-amber-300'],
            ['关注', '欧洲政策变动', 'text-sky-300'],
          ].map(([level, title, tone], index) => (
            <motion.div
              key={title}
              animate={{ x: [0, 8, 0], scale: [1, 1.02, 1] }}
              transition={{ duration: 3.2, delay: index * 0.45, repeat: Infinity, ease: 'easeInOut' }}
              className="rounded-2xl border border-white/10 bg-slate-950/38 px-4 py-3 text-xs text-slate-200 backdrop-blur-xl"
            >
              <div className={`text-[10px] font-black ${tone}`}>{level}</div>
              <div className="mt-1 font-semibold">{title}</div>
            </motion.div>
          ))}
        </div>
      );
    }

    if (variant === 'gallery') {
      return (
        <div className="absolute right-[6%] top-[16%] hidden h-[330px] w-[420px] lg:block">
          {[0, 1, 2].map((item) => (
            <motion.div
              key={item}
              animate={{ y: [0, -12, 0], rotate: [0, item - 1, 0] }}
              transition={{ duration: 5, delay: item * 0.35, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute h-40 w-64 overflow-hidden rounded-3xl border border-white/18 shadow-2xl"
              style={{ right: item * 42, top: item * 62 }}
            >
              <img src={image} alt="" className="h-full w-full object-cover" />
            </motion.div>
          ))}
        </div>
      );
    }

    if (variant === 'matrix') {
      return (
        <div className="absolute right-[7%] top-[14%] hidden grid w-[360px] grid-cols-6 gap-2 lg:grid">
          {Array.from({ length: 36 }).map((_, index) => (
            <motion.span
              key={index}
              animate={{ opacity: [0.18, 0.9, 0.28], scale: [0.9, 1, 0.9] }}
              transition={{ duration: 2.4, delay: (index % 8) * 0.12, repeat: Infinity, ease: 'easeInOut' }}
              className="aspect-square rounded-md"
              style={{ backgroundColor: primary, opacity: 0.32 }}
            />
          ))}
        </div>
      );
    }

    if (variant === 'shield') {
      return (
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
          className="absolute right-[10%] top-[18%] hidden h-64 w-64 rounded-full border bg-white/5 lg:block"
          style={{ borderColor: `${primary}55`, boxShadow: `0 0 90px ${primary}33` }}
        >
          <div className="absolute inset-10 rounded-full border border-emerald-300/20" />
          <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-sky-300/25" />
          <div className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-sky-300/25" />
        </motion.div>
      );
    }

    if (variant === 'orbit') {
      return (
        <div className="absolute right-[9%] top-[16%] hidden h-72 w-72 lg:block">
          {[0, 1, 2].map((item) => (
            <motion.div
              key={item}
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 12 + item * 4, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-full border border-white/10"
              style={{ inset: item * 28 }}
            >
              <span className="absolute -top-1 left-1/2 h-2.5 w-2.5 rounded-full" style={{ backgroundColor: primary, boxShadow: `0 0 18px ${primary}` }} />
            </motion.div>
          ))}
        </div>
      );
    }

    if (variant === 'results') {
      return (
        <div className="absolute right-[7%] top-[20%] hidden w-[340px] space-y-4 lg:block">
          {['发现时延 -60%', '可视率 x3', '告警噪声 -45%'].map((item, index) => (
            <motion.div
              key={item}
              animate={{ width: ['68%', '100%', '82%'] }}
              transition={{ duration: 3.4, delay: index * 0.3, repeat: Infinity, ease: 'easeInOut' }}
              className="rounded-full px-4 py-2 text-xs font-semibold text-slate-950"
              style={{ background: `linear-gradient(90deg, ${primary}, ${secondary})` }}
            >
              {item}
            </motion.div>
          ))}
        </div>
      );
    }

    if (variant === 'partners') {
      return (
        <div className="absolute right-[6%] top-[18%] hidden h-60 w-[420px] lg:block">
          {Array.from({ length: 10 }).map((_, index) => (
            <motion.span
              key={index}
              animate={{ y: [0, -18, 0], x: [0, index % 2 ? 10 : -10, 0] }}
              transition={{ duration: 4 + index * 0.18, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute h-10 w-24 rounded-full border border-white/12 bg-slate-950/34 backdrop-blur-xl"
              style={{ left: `${(index % 5) * 78}px`, top: `${Math.floor(index / 5) * 78}px` }}
            />
          ))}
        </div>
      );
    }

    return (
      <svg className="absolute inset-0 h-full w-full opacity-70" viewBox="0 0 1200 700" preserveAspectRatio="none">
        <g className="page-visual-routes" fill="none" strokeLinecap="round">
          <path d="M80 520 C260 290, 460 430, 640 235 S920 160, 1120 330" stroke={primary} strokeWidth="3" />
          <path d="M120 210 C310 145, 520 270, 730 205 S960 245, 1130 120" stroke={secondary} strokeWidth="2" />
        </g>
      </svg>
    );
  };

  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <motion.img
        src={image}
        alt=""
        initial={{ scale: 1.08, opacity: 0, x: isLightPalette ? -24 : 24 }}
        whileInView={{ scale: 1, opacity: isLightPalette ? 0.3 : 0.42, x: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 1.45, ease: 'easeOut' }}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className={`absolute inset-0 ${colors.overlay}`} />
      <div className={`absolute inset-0 ${colors.ribbon}`} />
      <div className="section-scanline absolute inset-0 opacity-35" />
      <div className="absolute inset-0 page-visual-grid opacity-25" />
      <div className="absolute inset-0 section-particles">
        {[0, 1, 2, 3, 4, 5].map((index) => (
          <span
            key={index}
            className={`absolute h-1.5 w-1.5 rounded-full ${colors.particle} shadow-[0_0_18px_currentColor]`}
            style={{ left: `${10 + (index * 14) % 80}%`, top: `${18 + (index * 19) % 62}%`, animationDelay: `${index * 0.45}s` }}
          />
        ))}
      </div>
      {renderVisual()}
      <motion.div
        initial={{ opacity: 0, y: 24, rotate: -1 }}
        whileInView={{ opacity: 1, y: 0, rotate: 0 }}
        viewport={{ once: false, amount: 0.35 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        className="absolute bottom-[10%] right-[7%] hidden h-20 w-[min(32vw,420px)] rounded-[28px] border backdrop-blur-2xl lg:block"
        style={{ borderColor: `${primary}44`, backgroundColor: palette === 'clean' || palette === 'process' || palette === 'industry' ? 'rgba(255,255,255,0.26)' : 'rgba(2,6,23,0.34)' }}
      >
        <div className={`absolute inset-x-6 top-5 h-2 rounded-full bg-gradient-to-r ${colors.meter} section-meter`} />
        <div className="absolute bottom-4 left-6 right-6 grid grid-cols-3 gap-3">
          {[0, 1, 2].map((item) => (
            <span key={item} className="h-1.5 rounded-full" style={{ backgroundColor: `${colors.accent}33` }} />
          ))}
        </div>
      </motion.div>
      <motion.div
        animate={{ y: [0, -12, 0], opacity: [0.55, 0.95, 0.55] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        className={`absolute left-[7%] bottom-[12%] hidden rounded-2xl border px-4 py-3 text-xs backdrop-blur-xl lg:block ${textClass}`}
      >
        <div className="text-[10px] uppercase tracking-[0.22em] opacity-70">{label}</div>
      </motion.div>
    </div>
  );
}

export const LandingView: React.FC<{ onEnter?: () => void }> = ({ onEnter }) => {
  const [activeSection, setActiveSection] = useState('hero');
  const shellRef = useRef<HTMLDivElement | null>(null);

const paletteClasses = ['module-palette-1', 'module-palette-2', 'module-palette-3', 'module-palette-4', 'module-palette-5', 'module-palette-6'];

const advantageCards = [
    {
      title: '全域数据接入',
      desc: '多源数据统一接入。'
    },
    {
      title: '智能预警引擎',
      desc: '提前识别风险信号。'
    },
    {
      title: '处置闭环联动',
      desc: '发现到复盘全闭环。'
    },
    {
      title: '决策看板可视化',
      desc: '多角色看板各取所需。'
    },
  ];

  const metrics = [
    { value: '120+', label: '数据源接入类型' },
    { value: '5min', label: '异常捕捉时延' },
    { value: '98.7%', label: '预警有效率' },
    { value: '24/7', label: '全天候监测' },
  ];

  const flowSteps = [
    { step: '01', title: '接入', desc: '统一采集内外部数据并完成标准化。' },
    { step: '02', title: '识别', desc: '模型识别供应链网络中的异常节点与关联风险。' },
    { step: '03', title: '预警', desc: '按影响程度生成分级预警并推送到责任人。' },
    { step: '04', title: '处置', desc: '协同跨部门行动，沉淀经验库与复盘策略。' },
  ];

  const complianceItems = [
    '权限分层与多租户隔离',
    '日志审计与操作留痕',
    '数据加密传输与存储',
    '私有化/混合云可部署',
  ];

  const solutionRows = [
    {
      number: '01',
      title: '供应链全景态势',
      desc: '统一看见关键节点与异常波动。',
      chips: ['全球供应网络', '节点热度', '风险路径'],
      image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80'
    },
    {
      number: '02',
      title: '风险识别与预判',
      desc: '提前识别事件，预判影响范围。',
      chips: ['规则引擎', '模型预判', '影响分析'],
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80'
    },
    {
      number: '03',
      title: '联动处置与复盘',
      desc: '告警、派单、协作、复盘一条线。',
      chips: ['协同派单', '流程闭环', '知识沉淀'],
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80'
    },
  ];

  const sectionNav = [
    { href: '#hero', label: '首页' },
    { href: '#advantages', label: '平台优势' },
    { href: '#workflow', label: '运行闭环' },
    { href: '#realtime-alerts', label: '实时预警' },
    { href: '#insights', label: '数据洞察' },
    { href: '#ecosystem', label: '生态与成果' },
  ];

  const pageFadeIn = {
    hidden: { opacity: 0, y: 28, filter: 'blur(8px)' },
    visible: { opacity: 1, y: 0, filter: 'blur(0px)' },
  };

  useEffect(() => {
    const sections = sectionNav
      .map((item) => document.querySelector(item.href))
      .filter(Boolean) as HTMLElement[];

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target?.id) {
          setActiveSection(visible.target.id);
        }
      },
      {
        root: null,
        threshold: [0.35, 0.5, 0.65],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const shell = shellRef.current;
    if (!shell) return;

    let frame = 0;
    const handlePointerMove = (event: PointerEvent) => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        const rect = shell.getBoundingClientRect();
        shell.style.setProperty('--cursor-x', `${((event.clientX - rect.left) / rect.width) * 100}%`);
        shell.style.setProperty('--cursor-y', `${((event.clientY - rect.top) / Math.max(rect.height, window.innerHeight)) * 100}%`);
        frame = 0;
      });
    };

    shell.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => {
      shell.removeEventListener('pointermove', handlePointerMove);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={shellRef}
      className="min-h-screen w-full bg-[radial-gradient(circle_at_top,_#0c2346_0%,_#081a33_40%,_#061225_100%)] text-slate-100 landing-shell"
    >
      <div className="pointer-events-none fixed inset-0 z-[2] landing-cursor-glow" />
      {/* Top fixed global nav */}
      <header className="fixed inset-x-0 top-0 z-50 bg-[#07192f]/88 backdrop-blur-md border-b border-[#13345c]/45">
        <div className="max-w-[1300px] mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-md bg-[#0b2747] flex items-center justify-center text-slate-100 font-bold shadow-sm">OM</div>
            <nav className="hidden md:flex items-center gap-6 text-sm text-slate-200/80">
              <a className="hover:text-slate-100 transition-colors">首页</a>
              <a className="hover:text-slate-100 transition-colors">产品方案</a>
              <a className="hover:text-slate-100 transition-colors">风险预警</a>
              <a className="hover:text-slate-100 transition-colors">数据分析</a>
              <a className="hover:text-slate-100 transition-colors">行业案例</a>
              <a className="hover:text-slate-100 transition-colors">服务支持</a>
              <a className="hover:text-slate-100 transition-colors">关于我们</a>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <button data-scroll="capabilities" data-label="能力总览" className="text-slate-200/80 hover:text-slate-50 transition-colors">搜索</button>
            <button onClick={onEnter} className="text-slate-200/80 hover:text-slate-50 transition-colors">登录</button>
            <button data-view="DASHBOARD" data-label="控制台" className="bg-[#123b72] text-slate-50 px-3 py-1.5 rounded-md text-sm shadow-sm hover:shadow-lg hover:shadow-slate-900/20 transition-all">控制台</button>
          </div>
        </div>
      </header>

      <aside className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col gap-3">
        {sectionNav.map((item) => (
          <a key={item.href} href={item.href} className="group flex items-center justify-end gap-3">
            <span className={`opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-xs ${activeSection === item.href.slice(1) ? 'text-slate-100' : 'text-slate-400'}`}>{item.label}</span>
            <span className={`w-2.5 h-2.5 rounded-full border shadow-sm transition-colors ${activeSection === item.href.slice(1) ? 'bg-[#6f8fbd] border-[#6f8fbd]' : 'border-[#26446d] bg-transparent group-hover:bg-[#6f8fbd] group-hover:border-[#6f8fbd]'}`} />
          </a>
        ))}
      </aside>

      {/* Hero */}
      <section id="hero" className="pt-20 min-h-screen snap-start scroll-mt-20 page-section">
        <HeroBanner />
      </section>

      {/* Solutions grid */}
      <section id="solutions" className="relative overflow-hidden py-16 bg-transparent min-h-screen snap-start scroll-mt-20 page-section flex items-center">
        <SectionBackdrop image={sectionImages.solutions} label="Solutions" variant="gallery" palette="harbor" />
        <div className="relative z-10 max-w-[1200px] mx-auto px-6">
          <motion.div variants={pageFadeIn} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.28 }} transition={{ duration: 0.7, ease: 'easeOut' }} className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.35em] text-slate-400">
            <span className="w-10 h-px bg-slate-300" />
            Page 02
          </motion.div>
          <motion.h2 variants={pageFadeIn} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.28 }} transition={{ duration: 0.7, delay: 0.05, ease: 'easeOut' }} className="mt-3 text-2xl font-bold text-[#06223f]">产品方案</motion.h2>
          <motion.p variants={pageFadeIn} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.28 }} transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }} className="text-slate-600 mt-2 max-w-3xl">识别、预警、处置一体化。</motion.p>

          <div className="mt-8 space-y-5">
            {solutionRows.map((item) => (
              <motion.div key={item.number} variants={pageFadeIn} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.28 }} transition={{ duration: 0.65, ease: 'easeOut' }} whileHover={{ y: -4, scale: 1.01 }} className="group overflow-hidden rounded-[28px] bg-[#0c1f37]/76 shadow-[0_16px_40px_rgba(15,23,42,0.18)] transition-shadow hover:shadow-[0_22px_60px_rgba(15,23,42,0.22)]">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  <div className="lg:col-span-3 h-48 lg:h-full min-h-[210px] overflow-hidden">
                    <img src={item.image} alt={item.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  </div>
                  <div className="lg:col-span-2 px-6 lg:px-0 text-5xl font-bold text-[#6f8fbd]/18 transition-colors group-hover:text-[#9cb2d8]/26">{item.number}</div>
                  <div className="lg:col-span-5 px-6 lg:px-0 py-6">
                    <div className="text-xl font-semibold text-slate-100">{item.title}</div>
                    <p className="mt-3 text-sm leading-7 text-slate-300 max-w-3xl">{item.desc}</p>
                  </div>
                  <div className="lg:col-span-2 flex flex-wrap gap-2 px-6 pb-6 lg:justify-end lg:px-6 lg:pb-0">
                    {item.chips.map((chip) => (
                    <motion.span key={chip} whileHover={{ y: -2 }} className="rounded-full bg-[#173253] px-3 py-1 text-xs text-slate-200">{chip}</motion.span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Platform advantages */}
      <section id="advantages" className="relative overflow-hidden py-16 bg-[rgba(255,255,255,0.30)] min-h-screen snap-start scroll-mt-20 page-section flex items-center backdrop-blur-[1px]">
        <SectionBackdrop image={sectionImages.advantages} label="Advantages" variant="cards" palette="clean" />
        <div className="relative z-10 max-w-[1200px] mx-auto px-6">
          <motion.div variants={pageFadeIn} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.3 }} transition={{ duration: 0.7, ease: 'easeOut' }} className="flex flex-col gap-3 max-w-3xl">
            <div className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.35em] text-slate-400">
              <span className="w-10 h-px bg-slate-300" />
              Page 03
            </div>
            <h3 className="text-2xl font-bold text-[#06223f]">平台优势</h3>
            <p className="text-slate-600 max-w-3xl">看得见、判得准、推得快、管得住。</p>
          </motion.div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {advantageCards.map((card, index) => {
              const palette = paletteClasses[index % paletteClasses.length];
              return (
                <motion.div key={card.title} variants={pageFadeIn} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.3 }} transition={{ duration: 0.7, delay: index * 0.08, ease: 'easeOut' }} whileHover={{ scale: 1.01, y: -4 }} className={`rounded-[28px] p-7 min-h-[240px] flex flex-col justify-between shadow-[0_12px_30px_rgba(15,23,42,0.04)] ${palette}`}>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="text-sm font-semibold text-slate-400">0{index + 1}</div>
                      <h4 className="mt-1 text-xl font-semibold text-[#08335f]">{card.title}</h4>
                    </div>
                    <motion.div animate={{ scale: [1, 1.12, 1] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }} className="w-10 h-10 rounded-full bg-[#0b4ea2]/12" />
                  </div>
                  <p className="mt-4 text-sm leading-7 text-slate-600">{card.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Core features */}
      <section id="capabilities" className="relative overflow-hidden py-16 min-h-screen snap-start scroll-mt-20 page-section flex items-center bg-transparent">
        <SectionBackdrop image={sectionImages.capabilities} label="Capabilities" variant="bars" palette="violet" />
        <div className="relative z-10 max-w-[1200px] mx-auto px-6">
          <motion.div variants={pageFadeIn} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.28 }} transition={{ duration: 0.7, ease: 'easeOut' }} className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.35em] text-slate-400">
            <span className="w-10 h-px bg-slate-300" />
            Page 04
          </motion.div>
          <motion.h3 variants={pageFadeIn} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.28 }} transition={{ duration: 0.7, delay: 0.05, ease: 'easeOut' }} className="text-2xl font-bold text-[#06223f]">核心能力</motion.h3>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
              <motion.div whileHover={{ y: -4 }} className="p-6 rounded-[26px] bg-[#0c1f37]/78 min-h-[240px] flex flex-col justify-between shadow-[0_12px_30px_rgba(15,23,42,0.16)]">
                <div className="text-lg font-semibold text-slate-100">多源数据融合</div>
              <div className="text-sm text-slate-300 mt-2 leading-7">贸易、天气、舆情、物流统一入库。</div>
              </motion.div>
              <motion.div whileHover={{ y: -4 }} className="p-6 rounded-[26px] bg-[#0c1f37]/78 min-h-[240px] flex flex-col justify-between shadow-[0_12px_30px_rgba(15,23,42,0.16)]">
                <div className="text-lg font-semibold text-slate-100">智能预警引擎</div>
              <div className="text-sm text-slate-300 mt-2 leading-7">模型预测，分级预警。</div>
              </motion.div>
              <motion.div whileHover={{ y: -4 }} className="p-6 rounded-[26px] bg-[#0c1f37]/78 min-h-[240px] flex flex-col justify-between shadow-[0_12px_30px_rgba(15,23,42,0.16)]">
              <div className="text-lg font-semibold text-slate-100">可视化决策大屏</div>
              <div className="text-sm text-slate-300 mt-2 leading-7">态势总览，钻取分析。</div>
              </motion.div>
          </div>
        </div>
      </section>

      {/* Operating flow */}
      <section id="workflow" className="relative overflow-hidden py-16 bg-[linear-gradient(180deg,rgba(229,240,255,0.9),rgba(210,227,248,0.95))] min-h-screen snap-start scroll-mt-20 page-section flex items-center">
        <SectionBackdrop image={sectionImages.workflow} label="Workflow" variant="steps" palette="process" />
        <div className="relative z-10 max-w-[1200px] mx-auto px-6">
          <motion.div variants={pageFadeIn} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.28 }} transition={{ duration: 0.7, ease: 'easeOut' }} className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.35em] text-slate-400">
            <span className="w-10 h-px bg-slate-300" />
            Page 05
          </motion.div>
          <motion.h3 variants={pageFadeIn} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.28 }} transition={{ duration: 0.7, delay: 0.05, ease: 'easeOut' }} className="text-2xl font-bold text-[#06223f]">运行闭环</motion.h3>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-6">
            {flowSteps.map((item) => (
              <motion.div key={item.step} whileHover={{ y: -6 }} className="rounded-[26px] bg-[#0c1f37]/78 p-6 hover:shadow-lg transition-shadow min-h-[230px] flex flex-col justify-between shadow-[0_12px_30px_rgba(15,23,42,0.16)]">
                <div className="text-sm font-semibold text-[#8aa5d2]">{item.step}</div>
                <div className="mt-2 text-lg font-semibold text-slate-100">{item.title}</div>
                <div className="mt-3 text-sm leading-7 text-slate-300">{item.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Realtime alerts */}
      <section id="realtime-alerts" className="relative overflow-hidden py-16 bg-[linear-gradient(180deg,rgba(8,24,48,0.96),rgba(7,20,38,0.98))] min-h-screen snap-start scroll-mt-20 page-section flex items-center">
        <SectionBackdrop image={sectionImages.alerts} label="Alerts" variant="alerts" palette="alert" />
        <div className="relative z-10 max-w-[1200px] mx-auto px-6 w-full">
          <motion.div variants={pageFadeIn} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.28 }} transition={{ duration: 0.7, ease: 'easeOut' }} className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.35em] text-slate-400">
            <span className="w-10 h-px bg-slate-300" />
            Page 06
          </motion.div>
          <motion.h3 variants={pageFadeIn} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.28 }} transition={{ duration: 0.7, delay: 0.05, ease: 'easeOut' }} className="mt-3 text-2xl font-bold text-slate-100">实时预警摘要</motion.h3>
          <motion.p variants={pageFadeIn} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.28 }} transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }} className="text-slate-300 mt-2 max-w-3xl">关键事件、影响范围、处置进度。</motion.p>
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-4">
            {[
              { title: '南海航线拥堵', desc: '船队排队延长，已触发二级预警。', tone: 'text-red-300' },
              { title: '越南制造延迟', desc: '上游零部件到港晚于计划 12 小时。', tone: 'text-amber-300' },
              { title: '欧洲政策变动', desc: '合规规则更新，相关站点重新评估。', tone: 'text-sky-300' },
            ].map((item) => (
              <div key={item.title} className="rounded-[24px] border border-[#242c3d] bg-[#0b0f19]/72 p-5">
                <div className={`text-sm font-semibold ${item.tone}`}>{item.title}</div>
                <div className="mt-2 text-sm leading-7 text-slate-300">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cases / Industry */}
      <section id="cases" className="relative overflow-hidden py-16 bg-[linear-gradient(180deg,rgba(220,233,250,0.85),rgba(200,221,246,0.92))] min-h-screen snap-start scroll-mt-20 page-section flex items-center">
        <SectionBackdrop image={sectionImages.cases} label="Cases" variant="gallery" palette="industry" />
        <div className="relative z-10 max-w-[1200px] mx-auto px-6">
          <motion.div variants={pageFadeIn} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.28 }} transition={{ duration: 0.7, ease: 'easeOut' }} className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.35em] text-slate-400">
            <span className="w-10 h-px bg-slate-300" />
            Page 07
          </motion.div>
          <motion.h3 variants={pageFadeIn} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.28 }} transition={{ duration: 0.7, delay: 0.05, ease: 'easeOut' }} className="text-2xl font-bold text-[#06223f]">行业场景</motion.h3>
          <motion.p variants={pageFadeIn} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.28 }} transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }} className="text-slate-600 mt-2 max-w-3xl">按行业快速套用风险策略。</motion.p>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {['制造业','零售与分销','能源与化工'].map((c, index)=> (
              <motion.div key={c} whileHover={{ y: -4 }} className="rounded-[24px] bg-[#0c1f37]/78 p-5 hover:shadow-lg transition-shadow shadow-[0_12px_30px_rgba(15,23,42,0.16)]">
                <div className="font-semibold text-slate-100">{c}</div>
                <div className="text-sm text-slate-300 mt-2 leading-7">事件、应对与效果摘要。</div>
                <div className="mt-4 text-xs text-slate-400">案例编号 {index + 1}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Data highlights */}
      <section id="insights" className="relative overflow-hidden py-16 bg-[linear-gradient(180deg,rgba(11,31,61,0.98),rgba(10,28,54,0.96))] min-h-screen snap-start scroll-mt-20 page-section flex items-center">
        <SectionBackdrop image={sectionImages.insights} label="Insights" variant="matrix" palette="data" />
        <div className="relative z-10 max-w-[1200px] mx-auto px-6">
          <motion.div variants={pageFadeIn} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.28 }} transition={{ duration: 0.7, ease: 'easeOut' }} className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.35em] text-slate-400">
            <span className="w-10 h-px bg-slate-300" />
            Page 08
          </motion.div>
          <motion.h3 variants={pageFadeIn} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.28 }} transition={{ duration: 0.7, delay: 0.05, ease: 'easeOut' }} className="text-2xl font-bold text-slate-100">数据可视化亮点</motion.h3>
          <motion.p variants={pageFadeIn} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.28 }} transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }} className="text-slate-300 mt-2 max-w-3xl">图表、地图、关系网络一屏联动。</motion.p>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div whileHover={{ y: -4 }} className="rounded-[24px] overflow-hidden bg-[#0c1f37]/78 p-4 shadow-[0_12px_30px_rgba(15,23,42,0.16)]">
              <div className="h-40 bg-gradient-to-r from-[#0b2747] to-[#083055] rounded-lg" />
              <div className="mt-3 text-sm text-slate-300">交互式地理热力图与趋势分析。</div>
            </motion.div>
            <motion.div whileHover={{ y: -4 }} className="rounded-[24px] overflow-hidden bg-[#0c1f37]/78 p-4 shadow-[0_12px_30px_rgba(15,23,42,0.16)]">
              <div className="h-40 bg-gradient-to-r from-[#07324a] to-[#0b2747] rounded-lg" />
              <div className="mt-3 text-sm text-slate-300">供应链依赖关系图与风险传播模拟。</div>
            </motion.div>
            <motion.div whileHover={{ y: -4 }} className="rounded-[24px] overflow-hidden bg-[#0c1f37]/78 p-4 shadow-[0_12px_30px_rgba(15,23,42,0.16)]">
              <div className="h-40 bg-gradient-to-r from-[#08365b] to-[#0b2747] rounded-lg" />
              <div className="mt-3 text-sm text-slate-300">实时预警时间线与处置闭环追踪。</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Security & deployment */}
      <section id="security" className="relative overflow-hidden py-16 bg-[linear-gradient(180deg,rgba(9,26,49,0.98),rgba(8,22,42,0.98))] min-h-screen snap-start scroll-mt-20 page-section flex items-center">
        <SectionBackdrop image={sectionImages.security} label="Security" variant="shield" palette="secure" />
        <div className="relative z-10 max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <motion.div variants={pageFadeIn} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.28 }} transition={{ duration: 0.7, ease: 'easeOut' }}>
            <h3 className="text-2xl font-bold text-slate-100">安全合规与部署方式</h3>
            <p className="text-slate-300 mt-3 leading-7">私有化、专有云、混合云灵活部署。</p>
            <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {complianceItems.map((item) => (
                <li key={item} className="rounded-lg border border-[#2a4d77]/18 bg-[#0c1f37]/78 px-4 py-3 text-sm text-slate-200">{item}</li>
              ))}
            </ul>
          </motion.div>
          <motion.div variants={pageFadeIn} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.28 }} transition={{ duration: 0.8, ease: 'easeOut' }} className="rounded-[28px] bg-[linear-gradient(135deg,#0b2747,#154d86,#1d6bbd)] text-slate-100 p-8 shadow-xl relative overflow-hidden">
            <motion.div animate={{ opacity: [0.35, 0.7, 0.35], x: [0, 10, 0] }} transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }} className="absolute -right-8 -top-8 h-36 w-36 rounded-full bg-sky-200/20 blur-2xl" />
            <div className="text-sm uppercase tracking-[0.25em] text-slate-300">Deployment Model</div>
            <div className="mt-3 text-2xl font-semibold">从总部到分支机构统一管控</div>
            <div className="mt-4 text-sm leading-7 text-slate-200">多组织、多角色、多区域统一管控。</div>
            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-slate-100/10 border border-slate-200/10 p-4">
                <div className="text-2xl font-bold">3</div>
                <div className="mt-1 text-xs text-slate-300">部署形态</div>
              </div>
              <div className="rounded-2xl bg-slate-100/10 border border-slate-200/10 p-4">
                <div className="text-2xl font-bold">99.9%</div>
                <div className="mt-1 text-xs text-slate-300">监控可用性目标</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Roadmap and outcomes */}
      <section id="ecosystem" className="relative overflow-hidden py-16 bg-[linear-gradient(180deg,rgba(10,30,60,0.95),rgba(8,24,48,0.98))] min-h-screen snap-start scroll-mt-20 page-section flex items-center">
        <SectionBackdrop image={sectionImages.ecosystem} label="Ecosystem" variant="orbit" palette="network" />
        <div className="relative z-10 max-w-[1200px] mx-auto px-6">
          <motion.div variants={pageFadeIn} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.28 }} transition={{ duration: 0.7, ease: 'easeOut' }} className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.35em] text-slate-400">
            <span className="w-10 h-px bg-slate-500" />
            Page 09
          </motion.div>
          <motion.h3 variants={pageFadeIn} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.28 }} transition={{ duration: 0.7, delay: 0.05, ease: 'easeOut' }} className="text-2xl font-bold text-slate-100">落地路径与成果</motion.h3>
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
            <motion.div variants={pageFadeIn} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.28 }} transition={{ duration: 0.7, ease: 'easeOut' }} whileHover={{ y: -4 }} className="lg:col-span-2 rounded-2xl bg-[#0c1f37]/78 p-6 shadow-[0_12px_30px_rgba(15,23,42,0.16)]">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { title: '第一阶段', desc: '建立统一数据底座与核心看板。' },
                  { title: '第二阶段', desc: '接入智能预警与联动处置流程。' },
                  { title: '第三阶段', desc: '形成行业模板与集团级推广能力。' },
                ].map((item) => (
                  <div key={item.title} className="rounded-2xl bg-[#0c1f37]/78 p-5 shadow-[0_10px_26px_rgba(15,23,42,0.10)]">
                    <div className="text-sm text-[#8aa5d2]">实施阶段</div>
                    <div className="mt-2 font-semibold text-slate-100">{item.title}</div>
                    <div className="mt-3 text-sm leading-7 text-slate-300">{item.desc}</div>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div variants={pageFadeIn} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.28 }} transition={{ duration: 0.8, ease: 'easeOut' }} whileHover={{ y: -4 }} className="rounded-2xl bg-[linear-gradient(135deg,#0b2747,#154d86)] text-slate-100 p-6">
              <div className="text-sm text-slate-300 uppercase tracking-[0.25em]">Expected Outcomes</div>
              <div className="mt-3 text-xl font-semibold">让风险从“事后响应”转向“提前识别”</div>
              <ul className="mt-5 space-y-3 text-sm text-slate-200 leading-7">
                <li>降低关键供应链中断的发现时延</li>
                <li>提升告警准确率与处置协同效率</li>
                <li>沉淀可复用的行业策略与知识资产</li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Customer outcomes */}
      <section id="results" className="relative overflow-hidden py-16 bg-[linear-gradient(180deg,rgba(8,24,48,0.96),rgba(7,20,38,0.98))] min-h-screen snap-start scroll-mt-20 page-section flex items-center">
        <SectionBackdrop image={sectionImages.results} label="Results" variant="results" palette="growth" />
        <div className="relative z-10 max-w-[1200px] mx-auto px-6">
          <motion.div variants={pageFadeIn} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.28 }} transition={{ duration: 0.7, ease: 'easeOut' }} className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.35em] text-slate-400">
            <span className="w-10 h-px bg-slate-300" />
            Page 10
          </motion.div>
          <motion.h3 variants={pageFadeIn} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.28 }} transition={{ duration: 0.7, delay: 0.05, ease: 'easeOut' }} className="text-2xl font-bold text-slate-100">客户成果</motion.h3>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: '集团制造客户', result: '将关键风险发现时间缩短 60%' },
              { name: '跨境贸易客户', result: '核心供应路径可视率提升 3 倍' },
              { name: '区域零售客户', result: '告警噪声下降 45%，协同效率提升' },
            ].map((item) => (
              <motion.div key={item.name} whileHover={{ y: -4 }} className="rounded-[24px] bg-[#0c1f37]/78 p-6 hover:shadow-lg transition-shadow shadow-[0_12px_30px_rgba(15,23,42,0.16)]">
                <div className="text-sm text-[#8aa5d2]">{item.name}</div>
                <div className="mt-2 text-lg font-semibold text-slate-100">{item.result}</div>
                <div className="mt-3 text-sm leading-7 text-slate-300">统一数据、模型、看板与闭环。</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners / Ecosystem */}
      <section id="partners" className="relative overflow-hidden py-12 bg-[linear-gradient(180deg,rgba(9,25,48,0.98),rgba(7,21,40,0.98))] snap-start scroll-mt-20 page-section">
        <SectionBackdrop image={sectionImages.partners} label="Partners" variant="partners" palette="ecosystem" />
        <div className="relative z-10 max-w-[1200px] mx-auto px-6">
          <motion.h4 variants={pageFadeIn} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.28 }} transition={{ duration: 0.7, ease: 'easeOut' }} className="text-xl font-semibold text-slate-100">合作生态</motion.h4>
          <div className="mt-6 flex items-center gap-8 flex-wrap">
            {Array.from({length:6}).map((_,i)=> (
              <motion.div key={i} animate={{ y: [0, -4, 0] }} transition={{ duration: 5 + i * 0.2, repeat: Infinity, ease: 'easeInOut' }} className="w-32 h-12 bg-[#0c1f37]/78 rounded-full flex items-center justify-center text-sm text-slate-200 shadow-sm border border-[#2a4d77]/18">合作伙伴{i+1}</motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer four-column */}
      <footer className="bg-[linear-gradient(180deg,rgba(6,20,38,0.98),rgba(5,15,30,1))] border-t border-slate-800/30 mt-8 snap-start scroll-mt-20 page-section">
        <div className="max-w-[1200px] mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <div className="font-bold text-slate-100">关于我们</div>
            <div className="text-sm text-slate-400 mt-3">公司简介 合作伙伴 招贤纳士</div>
          </div>
          <div>
            <div className="font-bold text-slate-100">产品与方案</div>
            <div className="text-sm text-slate-400 mt-3">风险预警 数据分析 智能监测</div>
          </div>
          <div>
            <div className="font-bold text-slate-100">行业案例</div>
            <div className="text-sm text-slate-400 mt-3">制造业 零售 能源</div>
          </div>
          <div>
            <div className="font-bold text-slate-100">联系我们</div>
            <div className="text-sm text-slate-400 mt-3">电话：400-000-000 邮箱：info@omnisk.com</div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingView;
