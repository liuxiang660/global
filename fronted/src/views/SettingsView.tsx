import React, { useMemo, useState } from 'react';
import {
  Bell,
  Building2,
  CalendarClock,
  Check,
  ClipboardList,
  Database,
  FileText,
  Globe2,
  KeyRound,
  Lock,
  Mail,
  MapPin,
  Monitor,
  Phone,
  Radio,
  Save,
  Settings,
  ShieldCheck,
  Ship,
  UserCircle2,
  Users,
} from 'lucide-react';
import { cn } from '../lib/utils';

type SectionId = 'profile' | 'roles' | 'subscriptions' | 'push' | 'alerts' | 'reports' | 'audit' | 'preferences';

const sections: Array<{ id: SectionId; label: string; icon: React.ElementType }> = [
  { id: 'profile', label: '个人信息', icon: UserCircle2 },
  { id: 'roles', label: '权限角色', icon: ShieldCheck },
  { id: 'subscriptions', label: '风险订阅', icon: Radio },
  { id: 'push', label: '预警推送', icon: Bell },
  { id: 'alerts', label: '我的预警', icon: ClipboardList },
  { id: 'reports', label: '数据报表', icon: FileText },
  { id: 'audit', label: '日志审计', icon: Database },
  { id: 'preferences', label: '系统偏好', icon: Settings },
];

const userInfo = {
  name: '王明',
  phone: '138 0000 6789',
  email: 'risk.ops@example.com',
  department: '供应链风控部',
  position: '风控专员',
  company: '华东制造集团',
  status: '已启用',
};

const roleTags = ['普通用户', '风控专员', '管理员', '企业运营', '数据查看员'];
const permissions = [
  { module: '数据查看', admin: true, operator: true, viewer: true },
  { module: '风险预警配置', admin: true, operator: true, viewer: false },
  { module: '报表导出', admin: true, operator: true, viewer: true },
  { module: '热点可视化查看', admin: true, operator: true, viewer: true },
  { module: '后台管理', admin: true, operator: false, viewer: false },
];

const subAccounts = [
  { name: 'linda.zhao', role: '管理员', scope: '全球 / 全行业', status: '启用' },
  { name: 'chen.risk', role: '风控专员', scope: '华东 / 制造', status: '启用' },
  { name: 'ops.viewer', role: '数据查看员', scope: '港口 / 物流', status: '禁用' },
];

const subscriptionRules = [
  { name: '红海航线运输中断', industry: '物流', region: '红海 / 欧洲', target: '航线', level: '高', status: '启用' },
  { name: '华东港口拥堵', industry: '跨境贸易', region: '宁波港 / 上海港', target: '港口', level: '中', status: '启用' },
  { name: '大宗商品价格波动', industry: '大宗商品', region: '全球', target: '铜 / 原油 / 小麦', level: '中', status: '启用' },
];

const pendingAlerts = [
  { title: '宁波港拥堵指数升高', level: '高', type: '运输中断', route: '华东 -> 欧洲', status: '待处理' },
  { title: '东南亚暴雨影响陆运', level: '中', type: '自然灾害', route: '越南 -> 华南', status: '处理中' },
  { title: '铜价连续三日波动', level: '低', type: '价格波动', route: '原材料采购', status: '已读' },
];

const reports = [
  { name: '供应链韧性分析 Q2', type: '韧性分析', time: '2026-05-14 16:30', status: '已导出' },
  { name: '红海航线风险报告', type: '风险报告', time: '2026-05-13 09:18', status: '已导出' },
  { name: '企业风险台账', type: '风险台账', time: '2026-05-12 18:02', status: '生成中' },
];

const auditLogs = [
  { time: '2026-05-15 09:32', user: '王明', action: '修改风险订阅', module: '风险订阅', result: '成功' },
  { time: '2026-05-14 17:10', user: 'linda.zhao', action: '导出风险报告', module: '数据报表', result: '成功' },
  { time: '2026-05-14 08:45', user: 'chen.risk', action: '处理高风险预警', module: '我的预警', result: '成功' },
  { time: '2026-05-13 21:14', user: 'ops.viewer', action: '异地登录提醒', module: '账号安全', result: '已提醒' },
];

const scopeItems = ['能源', '物流', '制造', '跨境贸易', '大宗商品', '全球', '华东', '宁波港', '上海港', '红海航线', '供应中断', '合规风险'];

export const SettingsView: React.FC = () => {
  const [activeSection, setActiveSection] = useState<SectionId>('profile');
  const [selectedScope, setSelectedScope] = useState(scopeItems.slice(0, 7));
  const [quietHours, setQuietHours] = useState(true);
  const [forcePush, setForcePush] = useState(true);
  const [message, setMessage] = useState('');

  const activeMeta = sections.find((section) => section.id === activeSection) || sections[0];
  const pendingCount = pendingAlerts.filter((item) => item.status !== '已读').length;
  const enabledRules = subscriptionRules.filter((item) => item.status === '启用').length;
  const enabledAccounts = subAccounts.filter((item) => item.status === '启用').length;
  const scopeSummary = useMemo(() => selectedScope.slice(0, 5).join(' / '), [selectedScope]);

  const toggleScope = (item: string) => {
    setSelectedScope((current) => (current.includes(item) ? current.filter((scope) => scope !== item) : [...current, item]));
  };

  const saveAction = (label: string) => {
    setMessage(`${label}已保存`);
    window.setTimeout(() => setMessage(''), 1600);
  };

  return (
    <div className="min-h-full bg-slate-100 p-5 text-slate-900">
      <div className="mx-auto max-w-[1480px] space-y-5">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-black text-slate-950">
                <ShieldCheck className="h-4 w-4" />
                用户中心
              </div>
              <h1 className="mt-4 text-3xl font-black text-slate-950">供应链风险预警平台用户后台</h1>
              <p className="mt-2 text-sm leading-6 text-slate-700">权限管理、个人信息、订阅配置、预警推送、日志管理和系统设置。</p>
            </div>
            <button
              type="button"
              onClick={() => saveAction('用户中心配置')}
              className="inline-flex items-center gap-2 rounded-xl border border-blue-300 bg-blue-50 px-5 py-3 text-sm font-black text-slate-950 hover:bg-blue-100"
            >
              <Save className="h-4 w-4" />
              保存配置
            </button>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard label="启用账号" value={enabledAccounts} icon={Users} index={0} />
            <StatCard label="订阅规则" value={enabledRules} icon={Radio} index={1} />
            <StatCard label="待处理预警" value={pendingCount} icon={Bell} index={2} />
            <StatCard label="权限范围" value={selectedScope.length} icon={Globe2} index={3} />
          </div>
        </section>

        {message && (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-bold text-slate-950">
            {message}
          </div>
        )}

        <section className="grid grid-cols-1 gap-5 xl:grid-cols-[260px_minmax(0,1fr)]">
          <aside className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
            <nav className="space-y-2">
              {sections.map((section) => {
                const Icon = section.icon;
                const active = activeSection === section.id;
                return (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => setActiveSection(section.id)}
                    className={cn(
                      'flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm font-black transition',
                      active ? 'border-blue-300 bg-blue-50 text-slate-950' : 'border-slate-200 bg-white text-slate-900 hover:bg-slate-50',
                    )}
                  >
                    <Icon className="h-4 w-4 text-slate-900" />
                    {section.label}
                  </button>
                );
              })}
            </nav>
          </aside>

          <main className="space-y-5">
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-black uppercase tracking-[0.24em] text-slate-700">当前模块</div>
                  <h2 className="mt-2 text-2xl font-black text-slate-950">{activeMeta.label}</h2>
                </div>
                <activeMeta.icon className="h-7 w-7 text-slate-900" />
              </div>
            </section>

            {activeSection === 'profile' && <ProfilePanel onSave={() => saveAction('个人信息')} />}
            {activeSection === 'roles' && <RolePanel selectedScope={selectedScope} toggleScope={toggleScope} />}
            {activeSection === 'subscriptions' && <SubscriptionPanel />}
            {activeSection === 'push' && <PushPanel quietHours={quietHours} setQuietHours={setQuietHours} forcePush={forcePush} setForcePush={setForcePush} onSave={() => saveAction('预警推送')} />}
            {activeSection === 'alerts' && <AlertPanel />}
            {activeSection === 'reports' && <ReportPanel />}
            {activeSection === 'audit' && <AuditPanel />}
            {activeSection === 'preferences' && <PreferencePanel scopeSummary={scopeSummary} onSave={() => saveAction('系统偏好')} />}
          </main>
        </section>
      </div>
    </div>
  );
};

const paletteClasses = ['module-palette-1', 'module-palette-2', 'module-palette-3', 'module-palette-4', 'module-palette-5', 'module-palette-6'];

function StatCard({ label, value, icon: Icon, index = 0 }: { label: string; value: number | string; icon: React.ElementType; index?: number }) {
  const palette = paletteClasses[index % paletteClasses.length];
  return (
    <div className={`rounded-xl border border-slate-200 p-4 ${palette}`}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-slate-700">{label}</span>
        <Icon className="h-4 w-4 text-slate-900" />
      </div>
      <div className="mt-2 text-2xl font-black text-slate-950">{value}</div>
    </div>
  );
}

function ProfilePanel({ onSave }: { onSave: () => void }) {
  return (
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1.3fr)_minmax(320px,0.7fr)]">
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <PanelTitle icon={UserCircle2} title="基础信息" />
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          <InputBox label="姓名" value={userInfo.name} />
          <InputBox label="手机号" value={userInfo.phone} icon={Phone} />
          <InputBox label="邮箱" value={userInfo.email} icon={Mail} />
          <InputBox label="部门" value={userInfo.department} />
          <InputBox label="岗位" value={userInfo.position} />
          <InputBox label="企业名称" value={userInfo.company} icon={Building2} />
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          {roleTags.map((role) => (
            <span key={role} className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-black text-slate-950">
              {role}
            </span>
          ))}
        </div>
        <button type="button" onClick={onSave} className="mt-5 rounded-xl border border-blue-300 bg-blue-50 px-5 py-3 text-sm font-black text-slate-950 hover:bg-blue-100">
          保存个人信息
        </button>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <PanelTitle icon={Lock} title="账号安全" />
        <div className="mt-5 space-y-3">
          {[
            ['修改密码', '可用'],
            ['短信验证', '已开启'],
            ['邮箱验证', '已开启'],
            ['二次验证', '待开启'],
            ['登录设备管理', '3 台设备'],
            ['异地登录提醒', '已开启'],
          ].map(([label, value]) => (
            <InfoRow key={label} label={label} value={value} />
          ))}
        </div>
      </section>
    </div>
  );
}

function RolePanel({ selectedScope, toggleScope }: { selectedScope: string[]; toggleScope: (item: string) => void }) {
  return (
    <div className="space-y-5">
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <PanelTitle icon={ShieldCheck} title="角色权限配置" />
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs text-slate-700">
                <th className="px-4 py-3">模块</th>
                <th className="px-4 py-3">管理员</th>
                <th className="px-4 py-3">风控专员</th>
                <th className="px-4 py-3">数据查看员</th>
              </tr>
            </thead>
            <tbody>
              {permissions.map((row) => (
                <tr key={row.module} className="border-b border-slate-100">
                  <td className="px-4 py-3 font-bold text-slate-950">{row.module}</td>
                  <PermCell enabled={row.admin} />
                  <PermCell enabled={row.operator} />
                  <PermCell enabled={row.viewer} />
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <PanelTitle icon={MapPin} title="数据权限范围" />
          <div className="mt-4 flex flex-wrap gap-2">
            {scopeItems.map((item) => {
              const checked = selectedScope.includes(item);
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => toggleScope(item)}
                  className={cn('rounded-full border px-3 py-1.5 text-xs font-bold', checked ? 'border-blue-300 bg-blue-50 text-slate-950' : 'border-slate-200 bg-white text-slate-900')}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <PanelTitle icon={Users} title="子账号管理" />
          <div className="mt-4 space-y-3">
            {subAccounts.map((account) => (
              <div key={account.name} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="font-black text-slate-950">{account.name}</div>
                  <span className="rounded-full border border-slate-200 bg-white px-2 py-1 text-[10px] font-black text-slate-950">{account.status}</span>
                </div>
                <div className="mt-2 text-xs text-slate-700">{account.role} / {account.scope}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function SubscriptionPanel() {
  return (
    <div className="space-y-5">
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <PanelTitle icon={Radio} title="风险订阅与监控配置" />
        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-4">
          <SelectBox label="行业" value="物流 / 制造 / 大宗商品" />
          <SelectBox label="区域" value="全球 / 港口 / 重点节点" />
          <SelectBox label="风险类型" value="运输中断 / 价格波动" />
          <SelectBox label="等级阈值" value="高 / 中 / 低" />
        </div>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[820px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs text-slate-700">
                <th className="px-4 py-3">订阅名称</th>
                <th className="px-4 py-3">行业</th>
                <th className="px-4 py-3">区域</th>
                <th className="px-4 py-3">监控对象</th>
                <th className="px-4 py-3">等级</th>
                <th className="px-4 py-3">状态</th>
              </tr>
            </thead>
            <tbody>
              {subscriptionRules.map((rule) => (
                <tr key={rule.name} className="border-b border-slate-100">
                  <td className="px-4 py-3 font-black text-slate-950">{rule.name}</td>
                  <td className="px-4 py-3 text-slate-800">{rule.industry}</td>
                  <td className="px-4 py-3 text-slate-800">{rule.region}</td>
                  <td className="px-4 py-3 text-slate-800">{rule.target}</td>
                  <td className="px-4 py-3"><LevelBadge level={rule.level} /></td>
                  <td className="px-4 py-3 text-slate-800">{rule.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 lg:grid-cols-4">
        {['指定供应商', '港口', '航线', '原材料品类 / iBox / 大宗价格'].map((item) => (
          <div key={item} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="text-sm font-black text-slate-950">{item}</div>
            <div className="mt-2 text-xs text-slate-700">已纳入监控对象池</div>
          </div>
        ))}
      </section>
    </div>
  );
}

function PushPanel({
  quietHours,
  setQuietHours,
  forcePush,
  setForcePush,
  onSave,
}: {
  quietHours: boolean;
  setQuietHours: (value: boolean) => void;
  forcePush: boolean;
  setForcePush: (value: boolean) => void;
  onSave: () => void;
}) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <PanelTitle icon={Bell} title="预警推送设置" />
      <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <OptionGroup title="推送方式" items={['平台站内消息', '邮箱', '短信', '企业微信 / 钉钉', 'API 回调']} />
        <OptionGroup title="推送频率" items={['实时推送', '每日汇总', '每周简报']} />
      </div>
      <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
        <ToggleRow label="免打扰时段" value={quietHours} onChange={setQuietHours} />
        <ToggleRow label="紧急预警强制推送" value={forcePush} onChange={setForcePush} />
      </div>
      <button type="button" onClick={onSave} className="mt-5 rounded-xl border border-blue-300 bg-blue-50 px-5 py-3 text-sm font-black text-slate-950 hover:bg-blue-100">
        保存推送设置
      </button>
    </section>
  );
}

function AlertPanel() {
  return (
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_360px]">
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <PanelTitle icon={ClipboardList} title="待处理预警" />
        <div className="mt-4 space-y-3">
          {pendingAlerts.map((alert) => (
            <div key={alert.title} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="font-black text-slate-950">{alert.title}</div>
                <LevelBadge level={alert.level} />
              </div>
              <div className="mt-2 text-xs text-slate-700">{alert.type} / {alert.route} / {alert.status}</div>
              <div className="mt-3 flex gap-2">
                {['标记已读', '处理', '忽略'].map((action) => (
                  <button key={action} type="button" className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-950 hover:bg-blue-50">
                    {action}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <PanelTitle icon={Mail} title="消息中心" />
        <div className="mt-4 space-y-3">
          {['系统公告', '平台更新', '风控政策通知'].map((item) => (
            <InfoRow key={item} label={item} value="未读 2" />
          ))}
        </div>
      </section>
    </div>
  );
}

function ReportPanel() {
  return (
    <div className="space-y-5">
      <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {[
          ['我的收藏', '风险事件 / 热点 3D 球体节点 / 供应商 / 航线'],
          ['导出记录', '风险报告 / 韧性分析 / 风险台账'],
          ['自定义看板', '全球风险球体 / 价格监控 / 热点排行'],
        ].map(([title, desc]) => (
          <div key={title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="text-base font-black text-slate-950">{title}</div>
            <div className="mt-2 text-xs leading-5 text-slate-700">{desc}</div>
          </div>
        ))}
      </section>
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <PanelTitle icon={FileText} title="导出记录" />
        <SimpleTable rows={reports} columns={['name', 'type', 'time', 'status']} labels={['名称', '类型', '时间', '状态']} />
      </section>
    </div>
  );
}

function AuditPanel() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <PanelTitle icon={Database} title="操作日志与审计" />
      <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-4">
        <SelectBox label="时间" value="近 7 天" />
        <SelectBox label="用户" value="全团队" />
        <SelectBox label="操作类型" value="全部" />
        <SelectBox label="结果" value="全部" />
      </div>
      <SimpleTable rows={auditLogs} columns={['time', 'user', 'action', 'module', 'result']} labels={['时间', '用户', '操作', '模块', '结果']} />
    </section>
  );
}

function PreferencePanel({ scopeSummary, onSave }: { scopeSummary: string; onSave: () => void }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <PanelTitle icon={Settings} title="系统偏好设置" />
      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
        <SelectBox label="界面主题" value="亮色" />
        <SelectBox label="语言" value="简体中文" />
        <SelectBox label="时间格式" value="YYYY-MM-DD HH:mm" />
        <SelectBox label="默认展示区域 / 行业" value={scopeSummary || '全球 / 物流'} />
        <SelectBox label="3D 球体配色" value="标准风险色" />
        <SelectBox label="地图样式" value="浅色业务地图" />
      </div>
      <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
        <div className="text-sm font-black text-slate-950">风险等级色彩映射</div>
        <div className="mt-3 flex flex-wrap gap-2">
          {['高风险：红色', '中风险：黄色', '低风险：绿色', '观察：蓝色'].map((item) => (
            <span key={item} className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-950">{item}</span>
          ))}
        </div>
      </div>
      <button type="button" onClick={onSave} className="mt-5 rounded-xl border border-blue-300 bg-blue-50 px-5 py-3 text-sm font-black text-slate-950 hover:bg-blue-100">
        保存系统偏好
      </button>
    </section>
  );
}

function PanelTitle({ icon: Icon, title }: { icon: React.ElementType; title: string }) {
  return (
    <div className="flex items-center gap-2">
      <Icon className="h-5 w-5 text-slate-900" />
      <h3 className="text-base font-black text-slate-950">{title}</h3>
    </div>
  );
}

function InputBox({ label, value, icon: Icon }: { label: string; value: string; icon?: React.ElementType }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-black text-slate-800">{label}</span>
      <div className="relative">
        {Icon && <Icon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-700" />}
        <input className={cn('w-full rounded-xl border border-slate-200 bg-white py-3 text-sm font-bold text-slate-950 outline-none focus:border-blue-300', Icon ? 'pl-10 pr-3' : 'px-3')} defaultValue={value} />
      </div>
    </label>
  );
}

function SelectBox({ label, value }: { label: string; value: string }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-black text-slate-800">{label}</span>
      <select className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm font-bold text-slate-950 outline-none focus:border-blue-300" defaultValue={value}>
        <option>{value}</option>
      </select>
    </label>
  );
}

function InfoRow({ label, value }: { key?: React.Key; label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
      <span className="text-sm font-bold text-slate-800">{label}</span>
      <span className="text-sm font-black text-slate-950">{value}</span>
    </div>
  );
}

function PermCell({ enabled }: { enabled: boolean }) {
  return (
    <td className="px-4 py-3">
      <span className={cn('inline-flex items-center gap-1 rounded-full border px-2 py-1 text-xs font-black', enabled ? 'border-emerald-200 bg-emerald-50 text-slate-950' : 'border-slate-200 bg-slate-50 text-slate-700')}>
        {enabled ? <Check className="h-3 w-3" /> : null}
        {enabled ? '允许' : '关闭'}
      </span>
    </td>
  );
}

function LevelBadge({ level }: { level: string }) {
  const tone = level === '高' ? 'border-red-200 bg-red-50' : level === '中' ? 'border-amber-200 bg-amber-50' : 'border-emerald-200 bg-emerald-50';
  return <span className={cn('rounded-full border px-2 py-1 text-xs font-black text-slate-950', tone)}>{level}</span>;
}

function OptionGroup({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
      <div className="text-sm font-black text-slate-950">{title}</div>
      <div className="mt-3 flex flex-wrap gap-2">
        {items.map((item) => (
          <label key={item} className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-950">
            <input type="checkbox" defaultChecked className="h-3.5 w-3.5 accent-blue-600" />
            {item}
          </label>
        ))}
      </div>
    </div>
  );
}

function ToggleRow({ label, value, onChange }: { label: string; value: boolean; onChange: (value: boolean) => void }) {
  return (
    <button type="button" onClick={() => onChange(!value)} className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-left">
      <span className="text-sm font-black text-slate-950">{label}</span>
      <span className={cn('rounded-full border px-3 py-1 text-xs font-black text-slate-950', value ? 'border-blue-200 bg-blue-50' : 'border-slate-200 bg-white')}>
        {value ? '开启' : '关闭'}
      </span>
    </button>
  );
}

function SimpleTable<T extends Record<string, string>>({ rows, columns, labels }: { rows: T[]; columns: Array<keyof T>; labels: string[] }) {
  return (
    <div className="mt-5 overflow-x-auto">
      <table className="w-full min-w-[760px] text-left text-sm">
        <thead>
          <tr className="border-b border-slate-200 text-xs text-slate-700">
            {labels.map((label) => (
              <th key={label} className="px-4 py-3">{label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index} className="border-b border-slate-100">
              {columns.map((column) => (
                <td key={String(column)} className="px-4 py-3 font-bold text-slate-900">{row[column]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
