import React from 'react';
import {
  Shield,
  Map,
  Network,
  BarChart3,
  Activity,
  ClipboardCheck,
  BookOpen,
  Settings,
  LogOut,
} from 'lucide-react';
import { cn } from '../lib/utils';

export type ViewType =
  | 'HOME'
  | 'DASHBOARD'
  | 'SUPPLY_NETWORK'
  | 'ANALYSIS'
  | 'MONITORING'
  | 'HOTSPOTS'
  | 'HOTSPOT_DETAIL'
  | 'ACTION'
  | 'KNOWLEDGE'
  | 'SETTINGS'
  | 'AUTH';

interface SidebarProps {
  activeView: ViewType;
  onSetView: (view: ViewType) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeView, onSetView }) => {
  const navItems = [
    { id: 'DASHBOARD', label: '风险提示', icon: Map },
    { id: 'SUPPLY_NETWORK', label: '供应网络', icon: Network },
    { id: 'ANALYSIS', label: '风险量化', icon: BarChart3 },
    { id: 'MONITORING', label: '监测预警', icon: Activity },
    { id: 'ACTION', label: '风险处置', icon: ClipboardCheck },
    { id: 'KNOWLEDGE', label: '复盘知识库', icon: BookOpen },
    { id: 'SETTINGS', label: '用户中心', icon: Settings },
  ];

  return (
    <div className="w-full border-b border-[#242c3d] bg-[#0b0f19] z-40">
      <div className="max-w-[1280px] mx-auto px-4">
        <div className="h-14 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-blue-500/20 flex items-center justify-center rounded-xl border border-blue-500/30">
                <Shield className="text-blue-500 w-5 h-5" />
              </div>
              <div>
                <div className="text-white font-bold tracking-tighter uppercase text-sm">OMNIRISK</div>
                <div className="text-slate-500 text-[10px] uppercase font-medium">供应链风险中心</div>
              </div>
            </div>

            <nav className="ml-6 flex items-center gap-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onSetView(item.id as ViewType)}
                  className={cn(
                    'px-3 py-2 rounded-lg text-sm font-medium inline-flex items-center gap-2',
                    activeView === item.id
                      ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-[#161b26]'
                  )}
                >
                  <item.icon className={cn('w-4 h-4', activeView === item.id ? 'text-blue-400' : 'text-slate-400')} />
                  <span className="hidden sm:inline">{item.label}</span>
                </button>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <button onClick={() => onSetView('AUTH')} className="text-slate-400 hover:text-red-400 px-3 py-2 rounded-lg">
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
