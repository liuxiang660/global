import React from 'react';
import { Bell, Settings, HelpCircle } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="h-14 border-b border-[#242c3d] bg-[#0b0f19] flex items-center justify-between px-6 shrink-0 z-30">
      <div className="flex items-center gap-6" />

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1 border-r border-[#242c3d] pr-4 mr-2">
          <button aria-label="查看预警通知" data-view="MONITORING" data-label="监测预警" className="p-2 text-slate-400 hover:text-white rounded-lg transition-colors relative">
            <Bell className="w-4 h-4" />
            <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-red-500 rounded-full border-2 border-[#0b0f19]" />
          </button>
          <button aria-label="打开用户中心" data-view="SETTINGS" data-label="用户中心" className="p-2 text-slate-400 hover:text-white rounded-lg transition-colors">
            <Settings className="w-4 h-4" />
          </button>
          <button aria-label="打开帮助知识库" data-view="KNOWLEDGE" data-label="复盘知识库" className="p-2 text-slate-400 hover:text-white rounded-lg transition-colors">
            <HelpCircle className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
