import React, { useEffect, useState } from 'react';
import { 
  ArrowLeft, 
  Share2, 
  Printer, 
  MoreHorizontal, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  ExternalLink,
  ChevronRight,
  FileText,
  MessageCircle,
  History
} from 'lucide-react';
import { cn } from '../utils';
import { notifyAction } from '../utils/notify';
import { downloadTextFile, shareText, copyToClipboard } from '../utils/actions';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

export const EventDetail: React.FC<{ onBack: () => void; eventId?: string | null }> = ({ onBack, eventId }) => {
  const [showMoreActions, setShowMoreActions] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [eventData, setEventData] = useState<any>(null);
  const displayEventId = eventId || 'EVT-UNKNOWN';

  useEffect(() => {
    if (!eventId) {
      setEventData(null);
      setLoadError('未提供事件 ID');
      return;
    }

    let mounted = true;
    setLoading(true);
    setLoadError(null);

    const loadEvent = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/events/${encodeURIComponent(eventId)}`);
        const result = await response.json();

        if (!mounted) return;

        if (!result?.success || !result?.data) {
          setEventData(null);
          setLoadError(result?.error || '事件详情加载失败');
          return;
        }

        setEventData(result.data);
      } catch (error) {
        if (!mounted) return;
        console.error('Load event detail failed:', error);
        setEventData(null);
        setLoadError('事件详情加载失败');
      } finally {
        if (mounted) setLoading(false);
      }
    };

    void loadEvent();

    return () => {
      mounted = false;
    };
  }, [eventId]);

  const detailSeverity = eventData?.severity || 'info';
  const severityLabel =
    detailSeverity === 'critical' ? '严重风险' : detailSeverity === 'warning' ? '中等风险' : '一般风险';
  const detailTitle = eventData?.title || '事件详情';
  const detailLocation = eventData?.event_locations?.[0]?.location_name || '未标注';
  const detailTime = eventData?.occurred_at || eventData?.created_at;
  const detailConfidence = Number(eventData?.confidence_score ?? 0);
  const detailDescription = eventData?.description || '暂无事件描述。';
  const detailTarget =
    eventData?.event_impacts?.find((item: any) => item?.impact_type === 'target')?.supply_chain_stage ||
    '未标注';
  const detailType =
    eventData?.event_impacts?.find((item: any) => item?.impact_type === 'event_type')?.supply_chain_stage ||
    eventData?.event_type_id ||
    '未分类';

  const evidenceItems = (eventData?.evidence_chain || [])
    .slice(0, 3)
    .map((item: any, index: number) => {
      const rawTime = item?.created_at || item?.collected_at || eventData?.occurred_at;
      const time = rawTime ? new Date(rawTime).toLocaleString() : '-';
      return {
        time,
        title: item?.content_type || `证据 ${index + 1}`,
        desc: item?.content || '无详情',
        source: item?.hash_value ? `哈希: ${String(item.hash_value).slice(0, 10)}...` : '系统采集',
      };
    });

  const handleShare = async () => {
    const summaryText = `事件 ${displayEventId}：汉堡港口罢工警报：关键物流枢纽受阻`;
    try {
      const mode = await shareText('事件分享', summaryText);
      notifyAction(mode === 'shared' ? '已打开系统分享面板' : '事件标题已复制到剪贴板');
    } catch {
      notifyAction('复制失败，请手动复制');
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* Breadcrumbs & Actions */}
      <div className="flex justify-between items-center mb-8">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-[#8b90a0] hover:text-[#adc6ff] transition-colors group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span className="text-sm font-bold">返回事件库</span>
        </button>
        <div className="flex gap-3">
          <button
            onClick={handleShare}
            className="p-2 bg-[#131b2e] border border-[#414755]/20 rounded-lg text-[#8b90a0] hover:text-[#adc6ff] transition-all"
          >
            <Share2 className="w-5 h-5" />
          </button>
          <button
            onClick={() => {
              window.print();
              notifyAction('已触发打印');
            }}
            className="p-2 bg-[#131b2e] border border-[#414755]/20 rounded-lg text-[#8b90a0] hover:text-[#adc6ff] transition-all"
          >
            <Printer className="w-5 h-5" />
          </button>
          <button
            onClick={() => setShowMoreActions((prev) => !prev)}
            className="p-2 bg-[#131b2e] border border-[#414755]/20 rounded-lg text-[#8b90a0] hover:text-[#adc6ff] transition-all"
          >
            <MoreHorizontal className="w-5 h-5" />
          </button>
        </div>
      </div>

      {showMoreActions && (
        <div className="mb-6 p-3 rounded-lg border border-[#414755]/20 bg-[#131b2e] flex flex-wrap gap-2">
          <button
            onClick={async () => {
              try {
                await copyToClipboard(displayEventId);
                notifyAction(`事件ID ${displayEventId} 已复制`);
              } catch {
                notifyAction('复制事件ID失败');
              }
            }}
            className="px-3 py-1.5 text-xs rounded bg-[#2d3449] text-[#adc6ff]"
          >
            复制事件ID
          </button>
          <button
            onClick={() => {
              downloadTextFile(
                `event-${displayEventId}.txt`,
                `事件ID: ${displayEventId}\n标题: 汉堡港口罢工警报\n地点: 汉堡, 德国\n严重性: 严重风险\n建议: 改道不来梅哈芬港并同步下游工厂`
              );
              notifyAction('事件简报已导出为 TXT');
            }}
            className="px-3 py-1.5 text-xs rounded bg-[#2d3449] text-[#adc6ff]"
          >
            导出简报
          </button>
          <button
            onClick={() => {
              onBack();
              notifyAction('已返回事件库');
            }}
            className="px-3 py-1.5 text-xs rounded bg-[#2d3449] text-[#adc6ff]"
          >
            回到事件库
          </button>
        </div>
      )}

      {/* Main Header */}
      <div className="bg-[#131b2e] p-8 rounded-2xl border border-[#414755]/10 mb-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#ff5545]/5 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <span className="px-3 py-1 bg-[#ff5545] text-[#690005] text-[10px] font-black rounded uppercase tracking-widest">{severityLabel}</span>
            <span className="text-xs text-[#8b90a0] font-bold">ID: {displayEventId}</span>
          </div>
          <h1 className="text-4xl font-black text-[#dae2fd] mb-4 tracking-tight">{detailTitle}</h1>
          <div className="flex flex-wrap gap-6 text-sm text-[#c1c6d7]">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#adc6ff]" />
              <span>{detailLocation}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#adc6ff]" />
              <span>发生时间: {detailTime ? new Date(detailTime).toLocaleString() : '未知'}</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#adc6ff]" />
              <span>置信度: {detailConfidence}%</span>
            </div>
            <div className="flex items-center gap-2">
              <span>类型: {detailType}</span>
            </div>
            <div className="flex items-center gap-2">
              <span>关联对象: {detailTarget}</span>
            </div>
          </div>
          {loading ? <p className="text-xs text-[#8b90a0] mt-3">详情加载中...</p> : null}
          {loadError ? <p className="text-xs text-[#ffbc7c] mt-3">{loadError}</p> : null}
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        {/* Left Column: Content */}
        <div className="col-span-12 lg:col-span-8 space-y-8">
          {/* Event Cover Image */}
          {eventData?.cover_image && (
            <section className="bg-[#131b2e] p-0 rounded-2xl border border-[#414755]/10 overflow-hidden">
              <img 
                src={eventData.cover_image} 
                alt={detailTitle}
                className="w-full h-80 object-cover"
                onError={(e) => { e.currentTarget.style.display = 'none'; }}
              />
            </section>
          )}

          {/* Key Takeaway */}
          {eventData?.key_takeaway && (
            <section className="bg-gradient-to-r from-[#ff5545]/10 to-[#fe9400]/10 p-6 rounded-2xl border border-[#ff5545]/20">
              <h3 className="text-lg font-bold text-[#ffbc7c] mb-3 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" />
                关键见解
              </h3>
              <p className="text-[#dae2fd] text-sm leading-relaxed">{eventData.key_takeaway}</p>
            </section>
          )}

          {/* Media Keywords */}
          {eventData?.media_keywords && eventData.media_keywords.length > 0 && (
            <section className="bg-[#131b2e] p-6 rounded-xl border border-[#414755]/10">
              <h4 className="text-sm font-bold text-[#c1c6d7] mb-3 uppercase tracking-widest">相关关键词</h4>
              <div className="flex flex-wrap gap-2">
                {eventData.media_keywords.map((kw: string) => (
                  <span key={kw} className="bg-[#4b8eff]/20 text-[#adc6ff] text-xs px-3 py-1.5 rounded-full border border-[#4b8eff]/30">
                    {kw}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* Source Links */}
          {eventData?.source_links && eventData.source_links.length > 0 && (
            <section className="bg-[#131b2e] p-6 rounded-xl border border-[#414755]/10">
              <h4 className="text-sm font-bold text-[#c1c6d7] mb-4 uppercase tracking-widest flex items-center gap-2">
                <ExternalLink className="w-4 h-4 text-[#adc6ff]" />
                相关来源 ({eventData.source_links.length})
              </h4>
              <div className="space-y-2">
                {eventData.source_links.map((link: string, idx: number) => (
                  <a
                    key={idx}
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 p-3 bg-[#060e20] hover:bg-[#131b2e] rounded-lg transition-colors group"
                  >
                    <ExternalLink className="w-4 h-4 text-[#8b90a0] group-hover:text-[#adc6ff]" />
                    <span className="text-sm text-[#8b90a0] group-hover:text-[#adc6ff] truncate font-mono">
                      {link.replace(/^https?:\/\/(www\.)?/, '').substring(0, 60)}...
                    </span>
                  </a>
                ))}
              </div>
            </section>
          )}

          {/* Predicted Recovery Days */}
          {eventData?.predicted_recovery_days && (
            <section className="bg-[#131b2e] p-6 rounded-xl border border-[#fe9400]/20">
              <h4 className="text-sm font-bold text-[#c1c6d7] mb-2">预计恢复时间</h4>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-black text-[#fe9400]">{eventData.predicted_recovery_days}</span>
                <span className="text-lg text-[#c1c6d7]">天</span>
              </div>
              <p className="text-xs text-[#8b90a0] mt-2">基于历史数据和当前情况的估计</p>
            </section>
          )}
          
          {/* Incident Description */}
          <section className="bg-[#131b2e] p-8 rounded-2xl border border-[#414755]/10">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <FileText className="w-5 h-5 text-[#adc6ff]" />
              事件详情
            </h3>
            <div className="prose prose-invert max-w-none text-[#c1c6d7] leading-relaxed">
              <p>{detailDescription}</p>
            </div>
          </section>

          {/* Evidence Chain / Timeline */}
          <section className="bg-[#131b2e] p-8 rounded-2xl border border-[#414755]/10">
            <h3 className="text-xl font-bold mb-8 flex items-center gap-2">
              <History className="w-5 h-5 text-[#adc6ff]" />
              证据链追踪
            </h3>
            <div className="space-y-8 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-0.5 before:bg-[#414755]/30">
              {evidenceItems.length > 0 ? (
                evidenceItems.map((item: any, index: number) => (
                  <TimelineItem
                    key={`${item.time}-${index}`}
                    time={item.time}
                    title={item.title}
                    desc={item.desc}
                    source={item.source}
                    active={index === 0}
                  />
                ))
              ) : (
                <TimelineItem
                  time={detailTime ? new Date(detailTime).toLocaleString() : '-'}
                  title="事件记录"
                  desc={detailDescription}
                  source="事件主记录"
                  active
                />
              )}
            </div>
          </section>

          {/* Similar Events */}
          <section className="bg-[#131b2e] p-8 rounded-2xl border border-[#414755]/10">
            <h3 className="text-xl font-bold mb-6">相似历史事件</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <SimilarEventCard title="2022 鹿特丹港大罢工" date="2022-06-12" impact="延误 5 天" onOpen={() => notifyAction('已打开: 2022 鹿特丹港大罢工')} />
              <SimilarEventCard title="2023 安特卫普港口受阻" date="2023-03-15" impact="延误 3 天" onOpen={() => notifyAction('已打开: 2023 安特卫普港口受阻')} />
            </div>
          </section>
        </div>

        {/* Right Column: Analysis & Map */}
        <div className="col-span-12 lg:col-span-4 space-y-8">
          {/* Map Thumbnail */}
          <div className="bg-[#131b2e] rounded-2xl border border-[#414755]/10 overflow-hidden">
            <div className="h-48 bg-[#060e20] relative">
              <img 
                src="https://picsum.photos/seed/hamburg/600/400?grayscale" 
                alt="Map" 
                className="w-full h-full object-cover opacity-40"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-8 h-8 bg-[#ff5545] rounded-full animate-ping absolute"></div>
                <MapPin className="w-8 h-8 text-[#ff5545] relative z-10" />
              </div>
              <button
                onClick={() => {
                  window.open('https://www.google.com/maps/search/?api=1&query=Hamburg+Port', '_blank', 'noopener,noreferrer');
                  notifyAction('已在新窗口打开地图定位');
                }}
                className="absolute bottom-3 right-3 p-2 bg-[#131b2e]/80 backdrop-blur-md rounded-lg text-xs font-bold text-[#adc6ff] flex items-center gap-1"
              >
                <ExternalLink className="w-3 h-3" /> 全屏查看
              </button>
            </div>
            <div className="p-6">
              <h4 className="font-bold text-[#dae2fd] mb-2">地理位置分析</h4>
              <p className="text-xs text-[#8b90a0] leading-relaxed">
                汉堡港位于易北河下游，是连接中欧与全球贸易的关键节点。当前罢工影响范围覆盖了 100% 的集装箱吞吐能力。
              </p>
            </div>
          </div>

          {/* Impact Analysis */}
          <div className="bg-[#131b2e] p-6 rounded-2xl border border-[#ff5545]/20 shadow-2xl shadow-[#ff5545]/5">
            <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
              <Zap className="w-5 h-5 text-[#ff5545]" />
              影响分析
            </h3>
            <div className="space-y-6">
              <ImpactMetric label="物流延误" value="72h+" color="#ff5545" />
              <ImpactMetric label="受影响订单" value="1,240" color="#fe9400" />
              <ImpactMetric label="成本增加预估" value="15.4%" color="#fe9400" />
            </div>
            <div className="mt-8 pt-6 border-t border-[#414755]/20">
              <h4 className="text-[10px] font-bold text-[#8b90a0] uppercase tracking-widest mb-3">建议行动</h4>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-xs text-[#c1c6d7]">
                  <ChevronRight className="w-4 h-4 text-[#adc6ff] shrink-0 mt-0.5" />
                  立即联系货运代理，评估改道至不来梅哈芬港的可能性。
                </li>
                <li className="flex items-start gap-2 text-xs text-[#c1c6d7]">
                  <ChevronRight className="w-4 h-4 text-[#adc6ff] shrink-0 mt-0.5" />
                  通知下游生产基地，核心组件交付可能推迟 3-5 天。
                </li>
              </ul>
            </div>
          </div>

          {/* Expert Chat Simulation */}
          <div className="bg-[#222a3d]/40 p-6 rounded-2xl border border-[#414755]/10">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-[#adc6ff] flex items-center justify-center">
                <MessageCircle className="w-6 h-6 text-[#001a41]" />
              </div>
              <div>
                <h4 className="font-bold text-sm">智能助手分析</h4>
                <p className="text-[10px] text-[#8b90a0]">实时 AI 研判</p>
              </div>
            </div>
            <p className="text-xs text-[#c1c6d7] italic leading-relaxed">
              "根据历史数据，此类罢工通常在 48 小时内解决，但积压的货物需要额外 1 周时间才能完全消化。建议优先处理高价值订单。"
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const TimelineItem = ({ time, title, desc, source, active }: any) => (
  <div className="relative pl-8">
    <div className={cn(
      "absolute left-0 top-1.5 w-6 h-6 rounded-full border-4 border-[#131b2e] flex items-center justify-center z-10",
      active ? "bg-[#ff5545]" : "bg-[#414755]"
    )}>
      {active && <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>}
    </div>
    <div className="flex justify-between items-start mb-1">
      <h4 className={cn("font-bold text-sm", active ? "text-[#dae2fd]" : "text-[#8b90a0]")}>{title}</h4>
      <span className="text-[10px] font-bold text-[#8b90a0]">{time}</span>
    </div>
    <p className="text-xs text-[#c1c6d7] mb-2">{desc}</p>
    <div className="flex items-center gap-1.5">
      <span className="text-[10px] text-[#414755] font-bold uppercase tracking-tighter">来源:</span>
      <span className="text-[10px] text-[#adc6ff] font-medium">{source}</span>
    </div>
  </div>
);

const SimilarEventCard = ({ title, date, impact, onOpen }: any) => (
  <button onClick={onOpen} className="w-full text-left p-4 bg-[#171f33] rounded-xl border border-[#414755]/10 hover:border-[#adc6ff]/30 transition-all cursor-pointer group">
    <h5 className="font-bold text-sm text-[#dae2fd] group-hover:text-[#adc6ff] transition-colors mb-1">{title}</h5>
    <div className="flex justify-between items-center">
      <span className="text-[10px] text-[#8b90a0]">{date}</span>
      <span className="text-[10px] font-bold text-[#ffbc7c]">{impact}</span>
    </div>
  </button>
);

const ImpactMetric = ({ label, value, color }: any) => (
  <div>
    <div className="flex justify-between items-end mb-2">
      <span className="text-xs font-bold text-[#8b90a0]">{label}</span>
      <span className="text-xl font-black" style={{ color }}>{value}</span>
    </div>
    <div className="w-full h-1.5 bg-[#2d3449] rounded-full overflow-hidden">
      <div className="h-full" style={{ backgroundColor: color, width: '70%' }}></div>
    </div>
  </div>
);

const Zap = ({ className }: any) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
);
