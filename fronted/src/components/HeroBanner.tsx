import React from 'react'
import { motion } from 'motion/react'

export default function HeroBanner() {
  const alertItems = [
    { label: '宁波港', value: '台风封港', tone: 'text-red-300' },
    { label: '苏伊士', value: '通行延迟', tone: 'text-amber-300' },
    { label: '鹿特丹', value: '劳资扰动', tone: 'text-sky-300' },
  ];

  return (
    <div className="hero-banner relative w-full min-h-[calc(100vh-5rem)] overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&w=2200&q=85"
        alt="集装箱港口与全球供应链"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(3,9,20,0.92)_0%,rgba(5,17,35,0.72)_42%,rgba(4,12,24,0.35)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_22%,rgba(14,165,233,0.34),transparent_24%),radial-gradient(circle_at_38%_80%,rgba(245,158,11,0.18),transparent_22%)]" />

      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="routeGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#38bdf8" floodOpacity="0.65" />
          </filter>
        </defs>

        <g opacity="0.28" stroke="#7dd3fc" strokeWidth="1">
          <path d="M0 120H1200M0 240H1200M0 360H1200M0 480H1200M0 600H1200M0 720H1200" />
          <path d="M120 0V800M240 0V800M360 0V800M480 0V800M600 0V800M720 0V800M840 0V800M960 0V800M1080 0V800" />
        </g>

        <g className="hero-routes" fill="none" strokeLinecap="round" filter="url(#routeGlow)">
          <path d="M170 560 C360 420, 480 470, 650 330 S930 230, 1080 310" stroke="#38bdf8" strokeWidth="3" />
          <path d="M245 280 C420 180, 580 250, 735 205 S960 150, 1100 220" stroke="#fbbf24" strokeWidth="2" />
          <path d="M270 650 C490 590, 710 650, 930 520" stroke="#34d399" strokeWidth="2" />
        </g>

        {[
          [170, 560, '#ef4444'],
          [650, 330, '#38bdf8'],
          [1080, 310, '#f59e0b'],
          [735, 205, '#34d399'],
          [930, 520, '#ef4444'],
        ].map(([cx, cy, color], index) => (
          <g key={index} className="hero-beacon">
            <circle cx={cx} cy={cy} r="6" fill={color as string} />
            <circle cx={cx} cy={cy} r="16" fill="none" stroke={color as string} strokeWidth="2" opacity="0.48" />
          </g>
        ))}

      </svg>

      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#081a33] to-transparent" />
      <div className="absolute inset-0 hero-particles">
        {Array.from({ length: 8 }).map((_, index) => (
          <span
            key={index}
            className="absolute h-1.5 w-1.5 rounded-full bg-cyan-200/75 shadow-[0_0_18px_rgba(125,211,252,0.9)]"
            style={{ left: `${9 + (index * 11) % 82}%`, top: `${14 + (index * 19) % 68}%`, animationDelay: `${index * 0.34}s` }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 min-h-[calc(100vh-5rem)] flex items-center py-12">
        <div className="max-w-2xl text-slate-100">
          <motion.div initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.7 }} className="inline-flex items-center gap-2 rounded-full border border-sky-300/25 bg-sky-400/10 px-3 py-1.5 text-[10px] uppercase tracking-[0.28em] text-sky-100 backdrop-blur">
            Global Supply Risk Command
          </motion.div>
          <motion.h1 initial={{ y: 18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.85 }} className="mt-5 text-4xl lg:text-6xl font-semibold leading-tight">供应链风险预警平台</motion.h1>
          <motion.p initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.12, duration: 0.8 }} className="mt-5 max-w-xl text-base leading-8 text-slate-200">看见风险，快速预警，闭环处置。</motion.p>

          <div className="mt-7 flex flex-wrap gap-3">
            <motion.a whileHover={{ scale: 1.03, y: -2 }} className="px-5 py-3 rounded-md bg-sky-500 text-slate-950 font-semibold shadow-[0_18px_45px_rgba(14,165,233,0.28)]">立即体验</motion.a>
            <motion.a whileHover={{ scale: 1.03, y: -2 }} className="px-5 py-3 rounded-md border border-slate-100/20 bg-slate-950/30 text-slate-100 backdrop-blur">产品介绍</motion.a>
          </div>

          <div className="mt-8 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              ['68', '在线节点', 'text-slate-100'],
              ['17', '告警中', 'text-amber-300'],
              ['91%', '已处置', 'text-emerald-300'],
              ['14m', '响应时间', 'text-sky-300'],
            ].map(([value, label, tone]) => (
              <motion.div key={label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.18 }} className="rounded-xl border border-white/10 bg-slate-950/35 p-3 backdrop-blur-md">
                <div className={`text-2xl font-semibold ${tone}`}>{value}</div>
                <div className="mt-1 text-[10px] uppercase tracking-[0.16em] text-slate-400">{label}</div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div initial={{ opacity: 0, x: 32 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.9, delay: 0.12 }} className="ml-auto hidden lg:block w-[460px]">
          <div className="relative">
            <div
              className="absolute -right-10 -top-16 h-32 w-48 overflow-hidden rounded-3xl border border-white/18 shadow-2xl"
            >
              <img src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=700&q=80" alt="" className="h-full w-full object-cover" />
            </div>
            <div
              className="absolute -bottom-14 -left-12 h-28 w-44 overflow-hidden rounded-3xl border border-white/18 shadow-2xl"
            >
              <img src="https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=700&q=80" alt="" className="h-full w-full object-cover" />
            </div>

          <div className="hero-console relative rounded-2xl border border-white/12 bg-[#06101f]/72 p-5 shadow-[0_30px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[10px] uppercase tracking-[0.28em] text-slate-400">Live Risk Feed</div>
                <div className="mt-2 text-xl font-semibold text-slate-100">运行态势总览</div>
              </div>
              <div className="h-10 w-10 rounded-full border border-emerald-300/25 bg-emerald-300/10 hero-radar" />
            </div>

            <div className="mt-5 h-36 overflow-hidden rounded-xl border border-white/10 bg-slate-950/35 p-3">
              <div className="hero-bars flex h-full items-end gap-2">
                {[58, 42, 76, 54, 88, 63, 72, 46, 81, 69, 90, 60].map((height, index) => (
                  <span key={index} style={{ height: `${height}%`, animationDelay: `${index * 0.12}s` }} className="flex-1 rounded-t bg-gradient-to-t from-sky-700 to-cyan-300" />
                ))}
              </div>
            </div>

            <div className="mt-4 space-y-2">
              {alertItems.map((item, index) => (
                <div key={item.label} className="flex items-center justify-between rounded-xl border border-white/10 bg-slate-950/35 px-3 py-2">
                  <span className="text-xs text-slate-300">{item.label}</span>
                  <span className={`text-[10px] font-black ${item.tone}`}>{item.value}</span>
                </div>
              ))}
            </div>
          </div>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20">
        <div className="h-1 w-24 rounded-full bg-sky-300/50" />
      </div>
    </div>
  )
}
