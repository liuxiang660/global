import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sidebar, ViewType } from './components/Sidebar';
import { DashboardView } from './views/DashboardView';
import { SupplyNetworkView } from './views/SupplyNetworkView';
import { RiskAnalysisView } from './views/RiskAnalysisView';
import { MonitoringView } from './views/MonitoringView';
import { ActionCenterView } from './views/ActionCenterView';
import { KnowledgeBaseView } from './views/KnowledgeBaseView';
import { SettingsView } from './views/SettingsView';
import { AuthView } from './views/AuthView';
import { LandingView } from './views/LandingView';
import { HotspotEventDetailView, HotspotEventsView, hotspotEvents } from './views/HotspotEventsView';
import { ProfileTagModal } from './components/ProfileTagModal';

const loadingSteps = ['数据源握手', '设施网络加载', '风险模型预热', '控制台就绪'];

function LoadingOverlay() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, filter: 'blur(10px)' }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      className="light-platform fixed inset-0 z-[999] flex items-center justify-center overflow-hidden bg-slate-50 pointer-events-none"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(14,165,233,0.24),transparent_28%),radial-gradient(circle_at_78%_30%,rgba(245,158,11,0.16),transparent_24%),linear-gradient(135deg,#050b16_0%,#07162d_52%,#09111f_100%)]" />
      <div className="absolute inset-0 loading-grid opacity-35" />

      <svg className="absolute inset-0 h-full w-full opacity-70" viewBox="0 0 1200 720" preserveAspectRatio="xMidYMid slice">
        <defs>
          <filter id="loadingGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="0" stdDeviation="5" floodColor="#38bdf8" floodOpacity="0.75" />
          </filter>
        </defs>
        <g className="loading-routes" fill="none" strokeLinecap="round" filter="url(#loadingGlow)">
          <path d="M120 470 C280 315, 430 380, 560 255 S850 170, 1040 290" stroke="#38bdf8" strokeWidth="3" />
          <path d="M180 230 C380 150, 535 235, 720 205 S930 235, 1080 145" stroke="#fbbf24" strokeWidth="2" />
          <path d="M235 565 C420 520, 610 600, 790 485 S960 410, 1100 455" stroke="#34d399" strokeWidth="2" />
        </g>
        {[
          [120, 470, '#38bdf8'],
          [560, 255, '#fbbf24'],
          [1040, 290, '#ef4444'],
          [720, 205, '#34d399'],
          [790, 485, '#38bdf8'],
        ].map(([cx, cy, color], index) => (
          <g key={index} className="loading-node">
            <circle cx={cx} cy={cy} r="5" fill={color as string} />
            <circle cx={cx} cy={cy} r="18" fill="none" stroke={color as string} strokeWidth="2" opacity="0.44" />
          </g>
        ))}
      </svg>

      <motion.div
        initial={{ y: 18, opacity: 0, scale: 0.98 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 0.65, ease: 'easeOut' }}
        className="relative z-10 w-[min(92vw,560px)] rounded-[28px] border border-sky-300/18 bg-[#071426]/78 p-6 shadow-[0_30px_90px_rgba(0,0,0,0.42)] backdrop-blur-xl"
      >
        <div className="flex items-start justify-between gap-5">
          <div>
            <div className="text-[10px] uppercase tracking-[0.34em] text-sky-200">OmniRisk Command</div>
            <div className="mt-2 text-2xl font-semibold text-white">供应链风险平台启动中</div>
            <div className="mt-2 text-sm leading-6 text-slate-400">正在接入全球设施、航线、供应商层级与预警模型。</div>
          </div>
          <div className="loading-orbit h-16 w-16 shrink-0 rounded-full border border-sky-300/24 bg-sky-300/10" />
        </div>

        <div className="mt-6 overflow-hidden rounded-full border border-white/10 bg-slate-950/60 p-1">
          <div className="loading-progress h-2 rounded-full bg-gradient-to-r from-sky-400 via-emerald-300 to-amber-300" />
        </div>

        <div className="mt-5 grid grid-cols-2 gap-2">
          {loadingSteps.map((step, index) => (
            <motion.div
              key={step}
              initial={{ opacity: 0.35, x: -8 }}
              animate={{ opacity: [0.35, 1, 0.55], x: 0 }}
              transition={{ duration: 1.2, delay: index * 0.25, repeat: Infinity, repeatDelay: 1.3, ease: 'easeInOut' }}
              className="rounded-xl border border-white/10 bg-slate-950/35 px-3 py-2 text-xs text-slate-300"
            >
              <span className="mr-2 font-mono text-sky-300">0{index + 1}</span>
              {step}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

function ActionToast({ message }: { message: string | null }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.96 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="fixed bottom-5 right-5 z-[998] max-w-[320px] rounded-2xl border border-sky-300/20 bg-[#08192d]/92 px-4 py-3 text-xs font-semibold text-slate-100 shadow-[0_20px_60px_rgba(0,0,0,0.38)] backdrop-blur-xl"
        >
          {message}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function PersonalizedRiskBanner({ activeView }: { activeView: ViewType }) {
  if (activeView !== 'DASHBOARD') return null;

  let user: { companyRole?: string; region?: string; focusDirection?: string } = {};
  let tags: Record<string, string[]> = {};

  try {
    user = JSON.parse(localStorage.getItem('auth_user') || '{}');
    tags = JSON.parse(localStorage.getItem('supply_profile_tags') || '{}');
  } catch {
    user = {};
    tags = {};
  }

  const products = tags.products?.slice(0, 2) || [];
  const regions = tags.regions?.slice(0, 2) || [];
  const risks = tags.risks?.slice(0, 2) || [];
  const hasTags = products.length || regions.length || risks.length;

  return (
    <section className="border-b border-slate-200 bg-white px-5 py-3">
      <div className="mx-auto flex max-w-[1480px] flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-sm font-black text-slate-950">个性化风险推送</div>
          <div className="mt-1 text-xs leading-5 text-slate-600">
            基于注册信息：{user.companyRole || '企业用户'} / {user.region || '全国'} / {user.focusDirection || '看风险'}
            {hasTags ? `，优先关注：${[...products, ...regions, ...risks].join('、')}` : '。完成首次标签选择后，推送会更精准。'}
          </div>
        </div>
        <div className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-bold text-amber-700">
          推荐：港口拥堵、供应中断、价格波动
        </div>
      </div>
    </section>
  );
}

function App() {
  const [activeView, setActiveView] = useState<ViewType>(() => {
    return 'HOME';
  });
  const [isLoaded, setIsLoaded] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [showProfileTags, setShowProfileTags] = useState(false);
  const [selectedHotspotId, setSelectedHotspotId] = useState<string>(hotspotEvents[0]?.id || '');
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 2200);
    return () => clearTimeout(timer);
  }, []);

  const handleAuth = () => {
    setActiveView('DASHBOARD');
    const hasProfileTags = Boolean(localStorage.getItem('supply_profile_tags'));
    const shouldPrompt = localStorage.getItem('profile_onboarding_pending') === 'true' || !hasProfileTags;
    setShowProfileTags(shouldPrompt);
  };

  const handleSetView = (view: ViewType) => {
    if (view === 'AUTH') {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('auth_user');
      setShowProfileTags(false);
    }
    setActiveView(view);
  };

  const showToast = (message: string) => {
    setToast(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => setToast(null), 1800);
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const handleGlobalClick = (event: React.MouseEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement | null;
    const actionEl = target?.closest('button, a') as HTMLElement | null;
    if (!actionEl || actionEl.closest('.leaflet-control-attribution')) return;

    if (actionEl.getAttribute('aria-disabled') === 'true' || actionEl.hasAttribute('disabled')) {
      return;
    }

    const view = actionEl.dataset.view as ViewType | undefined;
    const eventId = actionEl.dataset.eventId;
    const scrollTarget = actionEl.dataset.scroll;
    const action = actionEl.dataset.action;
    const href = actionEl instanceof HTMLAnchorElement ? actionEl.getAttribute('href') : null;

    if (view) {
      event.preventDefault();
      if (eventId) {
        setSelectedHotspotId(eventId);
      }
      handleSetView(view);
      showToast(`已跳转：${actionEl.dataset.label || actionEl.textContent?.trim() || '目标模块'}`);
      return;
    }

    const hashTarget = scrollTarget || (href?.startsWith('#') ? href.slice(1) : '');
    if (hashTarget) {
      event.preventDefault();
      const node = document.getElementById(hashTarget);
      if (node) {
        node.scrollIntoView({ behavior: 'smooth', block: 'start' });
        showToast(`已定位：${actionEl.dataset.label || actionEl.textContent?.trim() || hashTarget}`);
      }
      return;
    }

    if (action) {
      showToast(action);
      return;
    }

    if (actionEl.tagName === 'BUTTON' && (actionEl as HTMLButtonElement).type !== 'submit') {
      const label = actionEl.getAttribute('aria-label') || actionEl.textContent?.trim() || '操作';
      showToast(`已触发：${label}`);
    }
  };

  const renderView = () => {
    switch (activeView) {
      case 'HOME': return <LandingView onEnter={() => setActiveView('AUTH')} />;
      case 'DASHBOARD': return <DashboardView />;
      case 'SUPPLY_NETWORK': return <SupplyNetworkView />;
      case 'ANALYSIS': return <RiskAnalysisView />;
      case 'MONITORING': return <MonitoringView focusEventId={selectedHotspotId} />;
      case 'HOTSPOTS': return <HotspotEventsView />;
      case 'HOTSPOT_DETAIL': return <HotspotEventDetailView eventId={selectedHotspotId} />;
      case 'ACTION': return <ActionCenterView />;
      case 'KNOWLEDGE': return <KnowledgeBaseView />;
      case 'SETTINGS': return <SettingsView />;
      default: return <DashboardView />;
    }
  };

  if (activeView === 'AUTH') {
    return (
      <div onClickCapture={handleGlobalClick} className="light-platform h-screen w-full bg-slate-50 text-slate-900">
        <AuthView onAuth={handleAuth} />
        <ActionToast message={toast} />
      </div>
    );
  }

  return (
    <div onClickCapture={handleGlobalClick} className="light-platform flex min-h-screen w-full flex-col overflow-x-hidden bg-slate-50 font-sans text-slate-900 selection:bg-blue-200">
      <Sidebar activeView={activeView} onSetView={handleSetView} />

      <div className="flex-1 flex flex-col min-w-0 relative">
        <main className="flex-1 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeView}-${activeView === 'HOTSPOT_DETAIL' ? selectedHotspotId : ''}`}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="min-h-full flex flex-col"
            >
              <PersonalizedRiskBanner activeView={activeView} />
              {renderView()}
            </motion.div>
          </AnimatePresence>
        </main>

        <AnimatePresence>{!isLoaded && <LoadingOverlay />}</AnimatePresence>
        <ProfileTagModal open={showProfileTags} onComplete={() => setShowProfileTags(false)} />
        <ActionToast message={toast} />
      </div>
    </div>
  );
}

export default App;
