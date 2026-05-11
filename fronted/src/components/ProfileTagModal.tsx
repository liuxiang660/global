import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Bell, Boxes, Check, Globe2, Handshake, MapPin, ShieldAlert, X } from 'lucide-react';
import { cn } from '../lib/utils';

export type TagGroupKey = 'products' | 'upstream' | 'downstream' | 'regions' | 'risks' | 'push';
export type ProfileTags = Record<TagGroupKey, string[]> & { updatedAt?: string };

type TagGroup = {
  key: TagGroupKey;
  title: string;
  subtitle: string;
  icon: React.ElementType;
  options: string[];
};

export const tagGroups: TagGroup[] = [
  {
    key: 'products',
    title: '商品关注',
    subtitle: '采购、销售或持续跟踪的品类',
    icon: Boxes,
    options: ['钢材', '煤炭', '有色金属', '化工品', '粮食', '电子元器件', '机械设备', '新能源材料', '包装材料', '物流服务'],
  },
  {
    key: 'upstream',
    title: '上游来源',
    subtitle: '主要采购来源或供应风险来源',
    icon: Handshake,
    options: ['原材料供应商', '零部件供应商', '生产工厂', '贸易商', '海外供应商', '港口/仓储', '物流承运商', '金融服务商'],
  },
  {
    key: 'downstream',
    title: '下游客户',
    subtitle: '销售对象和希望匹配的机会',
    icon: Globe2,
    options: ['工厂', '贸易商', '经销商', '品牌方', '电商平台', '工程项目', '政府/园区', '海外客户'],
  },
  {
    key: 'regions',
    title: '关注地区',
    subtitle: '行情、政策和风险预警覆盖范围',
    icon: MapPin,
    options: ['全国', '华东', '华南', '华北', '华中', '西南', '东北', '长三角', '珠三角', '东南亚', '欧洲', '北美'],
  },
  {
    key: 'risks',
    title: '风险类型',
    subtitle: '需要优先提醒的供应链变化',
    icon: ShieldAlert,
    options: ['价格波动', '供应中断', '物流延误', '政策变化', '企业信用风险', '汇率风险', '关税/出口限制', '天气灾害', '港口拥堵'],
  },
  {
    key: 'push',
    title: '推送偏好',
    subtitle: '控制信息频率和触达方式',
    icon: Bell,
    options: ['实时预警', '每日简报', '每周汇总', '只推重要消息', '站内信', '短信', '邮件', '微信'],
  },
];

export const emptyTags = tagGroups.reduce<Record<TagGroupKey, string[]>>((result, group) => {
  result[group.key] = [];
  return result;
}, {} as Record<TagGroupKey, string[]>);

export function loadProfileTags(): ProfileTags {
  try {
    const parsed = JSON.parse(localStorage.getItem('supply_profile_tags') || '{}');
    return { ...emptyTags, ...parsed };
  } catch {
    return { ...emptyTags };
  }
}

export function saveProfileTags(tags: Record<TagGroupKey, string[]>) {
  localStorage.setItem('supply_profile_tags', JSON.stringify({ ...tags, updatedAt: new Date().toISOString() }));
  localStorage.removeItem('profile_onboarding_pending');
}

export function ProfileTagModal({ open, onComplete }: { open: boolean; onComplete: () => void }) {
  const [activeKey, setActiveKey] = useState<TagGroupKey>('products');
  const [selectedTags, setSelectedTags] = useState<Record<TagGroupKey, string[]>>({ ...emptyTags });

  useEffect(() => {
    if (!open) return;
    const stored = loadProfileTags();
    setSelectedTags({ ...emptyTags, ...stored });
  }, [open]);

  const activeGroup = tagGroups.find((group) => group.key === activeKey) || tagGroups[0];
  const selectedCount = useMemo(
    () => Object.values(selectedTags).reduce<number>((sum, tags) => sum + (Array.isArray(tags) ? tags.length : 0), 0),
    [selectedTags],
  );

  const toggleTag = (groupKey: TagGroupKey, tag: string) => {
    setSelectedTags((current) => {
      const groupTags = current[groupKey] || [];
      return {
        ...current,
        [groupKey]: groupTags.includes(tag) ? groupTags.filter((item) => item !== tag) : [...groupTags, tag],
      };
    });
  };

  const handleSave = () => {
    saveProfileTags(selectedTags);
    onComplete();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[997] flex items-center justify-center bg-slate-950/35 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="flex max-h-[88vh] w-[min(100%,980px)] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
          >
            <div className="flex items-start justify-between gap-5 border-b border-slate-200 px-5 py-5 sm:px-7">
              <div>
                <div className="text-[10px] font-black uppercase tracking-[0.28em] text-slate-700">推荐画像设置</div>
                <h2 className="mt-2 text-2xl font-black text-slate-950">选择你的商品、上下游、地区和风险标签</h2>
                <p className="mt-2 text-sm leading-6 text-slate-700">这些标签会保存到个人中心，用于后续风险预警和首页推荐排序。</p>
              </div>
              <button
                type="button"
                onClick={onComplete}
                aria-label="关闭标签设置"
                className="rounded-xl border border-slate-200 bg-white p-2 text-slate-800 transition hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid min-h-0 flex-1 grid-cols-1 overflow-hidden md:grid-cols-[260px_1fr]">
              <div className="custom-scrollbar flex gap-2 overflow-x-auto border-b border-slate-200 bg-slate-50 p-4 md:block md:space-y-2 md:overflow-y-auto md:border-b-0 md:border-r">
                {tagGroups.map((group) => {
                  const Icon = group.icon;
                  const isActive = activeKey === group.key;
                  const count = selectedTags[group.key]?.length || 0;

                  return (
                    <button
                      key={group.key}
                      type="button"
                      onClick={() => setActiveKey(group.key)}
                      className={cn(
                        'flex min-w-[180px] items-center gap-3 rounded-xl border px-4 py-3 text-left transition md:w-full',
                        isActive
                          ? 'border-blue-300 bg-blue-50 text-slate-950 shadow-sm'
                          : 'border-slate-200 bg-white text-slate-800 hover:border-blue-200 hover:bg-blue-50',
                      )}
                    >
                      <Icon className={cn('h-5 w-5 shrink-0', isActive ? 'text-slate-950' : 'text-slate-700')} />
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-bold text-slate-950">{group.title}</span>
                        <span className="block truncate text-xs text-slate-700">{group.subtitle}</span>
                      </span>
                      {count > 0 && (
                        <span className="rounded-full border border-blue-200 bg-blue-50 px-2 py-0.5 text-xs font-black text-slate-950">{count}</span>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="custom-scrollbar min-h-0 overflow-y-auto p-5 sm:p-7">
                <div className="mb-5 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-black text-slate-950">{activeGroup.title}</h3>
                    <p className="mt-1 text-sm text-slate-700">{activeGroup.subtitle}</p>
                  </div>
                  <div className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold text-slate-950">已选 {selectedCount}</div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {activeGroup.options.map((tag) => {
                    const checked = selectedTags[activeGroup.key]?.includes(tag);

                    return (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => toggleTag(activeGroup.key, tag)}
                        className={cn(
                          'flex min-h-12 items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm font-bold transition',
                          checked
                            ? 'border-blue-300 bg-blue-50 text-slate-950'
                            : 'border-slate-200 bg-white text-slate-800 hover:border-blue-200 hover:bg-blue-50',
                        )}
                      >
                        <span>{tag}</span>
                        <span
                          className={cn(
                            'flex h-5 w-5 items-center justify-center rounded-full border',
                            checked ? 'border-blue-300 bg-white text-slate-950' : 'border-slate-300 bg-white text-slate-700',
                          )}
                        >
                          {checked && <Check className="h-3.5 w-3.5" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 border-t border-slate-200 bg-slate-50 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
              <div className="text-sm text-slate-700">建议至少选择商品、地区和风险类型，方便系统生成更准确的风险推送。</div>
              <div className="flex gap-3">
                <button type="button" onClick={onComplete} className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-800 transition hover:bg-slate-100">
                  稍后再选
                </button>
                <button type="button" onClick={handleSave} className="rounded-xl border border-blue-300 bg-blue-50 px-5 py-3 text-sm font-black text-slate-950 transition hover:bg-blue-100">
                  保存画像
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
