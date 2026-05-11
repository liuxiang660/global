import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Mail, Lock, Eye, EyeOff, Smartphone, ShieldCheck, ChevronRight, Check } from 'lucide-react';
import { cn } from '../lib/utils';

export const AuthView: React.FC<{ onAuth: () => void }> = ({ onAuth }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPass, setShowPass] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    const normalizedEmail = email.trim() || 'demo@omnirisk.local';
    const username = [firstName.trim(), lastName.trim()].filter(Boolean).join(' ') || normalizedEmail;

    try {
      setIsSubmitting(true);
      localStorage.setItem('auth_token', `demo_${Date.now()}`);
      localStorage.setItem(
        'auth_user',
        JSON.stringify({
          id: `user_${Date.now()}`,
          username,
          email: normalizedEmail,
          phone: phone.trim() || undefined,
          role: 'user',
          status: 'active',
          isVerified: true,
          loggedInAt: new Date().toISOString(),
        }),
      );

      if (!localStorage.getItem('supply_profile_tags')) {
        localStorage.setItem('profile_onboarding_pending', 'true');
      }

      onAuth();
    } catch (submitError) {
      const message = submitError instanceof Error ? submitError.message : '登录失败';
      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="auth-view flex-1 flex bg-[#0f131d] overflow-hidden relative font-sans">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&w=1800&q=80"
          alt="全球物流港口"
          className="absolute inset-0 h-full w-full object-cover"
          style={{ opacity: 0.24 }}
        />
        <div className="auth-backdrop absolute inset-0 bg-[#0f131d]/78" />
        <div className="absolute inset-0 map-mesh opacity-30" />
        <svg className="absolute inset-0 h-full w-full opacity-45" viewBox="0 0 1200 720" preserveAspectRatio="xMidYMid slice">
          <g className="page-visual-routes" fill="none" strokeLinecap="round">
            <path d="M150 520 C330 330, 510 440, 685 280 S970 175, 1090 310" stroke="#38bdf8" strokeWidth="3" />
            <path d="M190 235 C380 160, 540 250, 720 205 S950 230, 1070 150" stroke="#f59e0b" strokeWidth="2" />
          </g>
        </svg>
        <div className="absolute inset-0 bg-gradient-to-tr from-blue-50/5 via-transparent to-amber-50/5" />
        <motion.div
          animate={{ x: [0, 100, 0], y: [0, 50, 0] }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute -top-40 -left-40 w-96 h-96 bg-blue-100/6 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{ x: [0, -100, 0], y: [0, -50, 0] }}
          transition={{ duration: 25, repeat: Infinity }}
          className="absolute -bottom-40 -right-40 w-96 h-96 bg-amber-100/6 rounded-full blur-[120px]"
        />
      </div>

      <div className="relative z-10 w-full flex">
        <div className="auth-hero hidden lg:flex w-7/12 flex-col justify-center px-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <div className="auth-kicker bg-blue-500/10 text-blue-300 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-[0.3em] mb-8 inline-block border border-blue-500/20">
              全球风险情报系统
            </div>
            <h1 className="auth-title text-7xl font-black text-white leading-tight mb-8">
              连接全球，<br />
              <span className="text-blue-500">预见风险。</span>
            </h1>
            <p className="auth-subtitle text-xl text-slate-200 leading-relaxed font-light">
              企业级供应链监控平台。
            </p>
          </motion.div>
        </div>

        <div className="auth-panel-wrap flex-1 flex items-center justify-center p-8 bg-[#0b0f19]/80 backdrop-blur-3xl shadow-[-50px_0_100px_rgba(0,0,0,0.5)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={isLogin ? 'login' : 'register'}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.05, y: -20 }}
              className="auth-card w-full max-w-md bg-white/80 border border-[rgba(15,23,42,0.06)] p-10 rounded-[2.5rem] shadow-lg relative group text-slate-900"
            >
              <div className="absolute inset-0 bg-transparent rounded-[2.5rem] opacity-0 group-hover:opacity-60 transition-opacity duration-700 pointer-events-none" />

              <div className="mb-10 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-50/40 rounded-2xl mb-6 border border-blue-100/40">
                  <ShieldCheck className="w-8 h-8 text-blue-600" />
                </div>
                <h2 className="text-2xl font-black text-slate-900 mb-2">{isLogin ? '欢迎回来' : '创建企业 ID'}</h2>
                <p className="text-xs text-slate-600 uppercase tracking-widest font-bold">任意账号可进入</p>
              </div>

              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-300 uppercase tracking-widest block ml-1">邮箱</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                      <input
                        type="email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        placeholder="name@company.com"
                        className="w-full bg-white border border-[#e6eef9] rounded-2xl py-3.5 pl-12 pr-4 text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/10 transition-all font-medium"
                      />
                  </div>
                </div>

                {!isLogin && (
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-300 uppercase tracking-widest block ml-1">联系人</label>
                    <div className="flex gap-4">
                      <input
                        type="text"
                        value={firstName}
                        onChange={(event) => setFirstName(event.target.value)}
                        placeholder="名"
                        className="flex-1 bg-white border border-[#e6eef9] rounded-2xl py-3.5 px-4 text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:border-blue-500/50 transition-all font-medium"
                      />
                      <input
                        type="text"
                        value={lastName}
                        onChange={(event) => setLastName(event.target.value)}
                        placeholder="姓"
                        className="flex-1 bg-white border border-[#e6eef9] rounded-2xl py-3.5 px-4 text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:border-blue-500/50 transition-all font-medium"
                      />
                    </div>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(event) => setPhone(event.target.value)}
                      placeholder="联系电话"
                      className="w-full bg-white border border-[#e6eef9] rounded-2xl py-3.5 px-4 text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:border-blue-500/50 transition-all font-medium"
                    />
                  </div>
                )}

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-300 uppercase tracking-widest block ml-1">密码</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <input
                      type={showPass ? 'text' : 'password'}
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      placeholder="可留空"
                      className="w-full bg-white border border-[#e6eef9] rounded-2xl py-3.5 pl-12 pr-12 text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/10 transition-all font-medium"
                    />
                    <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 hover:text-white">
                      {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between px-1">
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <div className="w-4 h-4 rounded border border-[#242c3d] bg-[#0b0f19] transition-all group-hover:border-blue-500/50 flex items-center justify-center">
                      <input type="checkbox" className="sr-only peer" />
                      <Check className="w-3 h-3 text-blue-500 opacity-0 peer-checked:opacity-100 scale-0 peer-checked:scale-100 transition-all" />
                    </div>
                    <span className="text-[11px] font-bold text-slate-300 group-hover:text-slate-200">保持登录</span>
                  </label>
                  <button type="button" data-action="已发送访问密钥找回指引" className="text-[11px] font-bold text-blue-500 hover:underline">忘记密码？</button>
                </div>

                <button type="submit" className="auth-primary-button w-full bg-blue-600 hover:bg-blue-500 text-white font-black py-4 rounded-2xl text-[10px] uppercase tracking-[0.3em] transition-all active:scale-[0.98] shadow-2xl shadow-blue-500/20 flex items-center justify-center gap-2">
                  {isSubmitting ? '提交中...' : '进入平台'} <ChevronRight className="w-4 h-4" />
                </button>
              </form>

              {error && (
                <div className="mt-5 rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-100">
                  {error}
                </div>
              )}

              <div className="mt-10 relative">
                <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-[#242c3d]" /></div>
                <div className="relative flex justify-center"><span className="bg-[#161b26] px-4 text-[9px] font-black uppercase text-slate-300 tracking-widest">第三方验证</span></div>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4">
                {[
                  { label: '云端网关', icon: Smartphone, color: 'text-emerald-400' },
                  { label: '安全令牌', icon: Shield, color: 'text-indigo-400' },
                ].map((social) => (
                    <button key={social.label} type="button" data-action={`${social.label}验证通道已打开`} className="flex items-center justify-center gap-3 bg-white/5 border border-[#e6eef9] py-3 rounded-2xl hover:bg-white/10 transition-all group active:scale-95">
                    <social.icon className={cn('w-4 h-4 group-hover:scale-110 transition-transform', social.color)} />
                    <span className="text-[10px] font-black uppercase text-slate-700">{social.label}</span>
                  </button>
                ))}
              </div>

              <div className="mt-10 text-center">
                <button
                  type="button"
                  onClick={() => setIsLogin(!isLogin)}
                  className="text-[11px] font-bold text-slate-400 hover:text-white transition-colors"
                >
                  {isLogin ? '没有账号？注册企业 ID' : '已有 ID？返回登录'}
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <footer className="absolute bottom-6 left-12 right-12 flex flex-col md:flex-row justify-between items-center pointer-events-none opacity-30">
        <div className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-500">2026 OMNIRISK</div>
        <div className="flex gap-8 pointer-events-auto">
          {['合规', '协议', '架构'].map((item) => (
            <button key={item} type="button" data-action={`已打开${item}说明`} className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-500 hover:text-white transition-colors">{item}</button>
          ))}
        </div>
      </footer>
    </div>
  );
};
