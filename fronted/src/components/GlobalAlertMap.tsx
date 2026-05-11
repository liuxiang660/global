import React, { useEffect, useMemo, useState } from 'react';
import { Building2, Clock3, ExternalLink, Filter, Layers3, MapPin, Route, Search } from 'lucide-react';
import { CircleMarker, MapContainer, Pane, Polygon, Polyline, Popup, TileLayer, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { fetchHotspotEvents, hotspotEvents, type HotspotEvent } from '../views/HotspotEventsView';

type Incident = {
  id: number;
  name: string;
  region: string;
  lat: number;
  lng: number;
  severity: '高危' | '中度' | '普通';
  facilityType: '港口' | '制造' | '仓储' | '航道';
  transportMode: '海运' | '铁路' | '公路' | '空运';
  note: string;
};

const incidents: Incident[] = [
  { id: 1, name: '宁波港', region: '东亚', lat: 29.8683, lng: 121.5439, severity: '高危', facilityType: '港口', transportMode: '海运', note: '台风影响，港口临时封闭。' },
  { id: 2, name: '苏伊士运河', region: '中东', lat: 30.5852, lng: 32.2654, severity: '中度', facilityType: '航道', transportMode: '海运', note: '船舶排队长度增长，通行受限。' },
  { id: 3, name: '鹿特丹港', region: '欧洲', lat: 51.885, lng: 4.2867, severity: '普通', facilityType: '港口', transportMode: '海运', note: '外部工会通知，存在短时扰动。' },
  { id: 4, name: '洛杉矶港', region: '北美', lat: 33.7383, lng: -118.2711, severity: '高危', facilityType: '港口', transportMode: '海运', note: '码头拥堵，出货周期延长。' },
  { id: 5, name: '新加坡港', region: '东南亚', lat: 1.2644, lng: 103.82, severity: '中度', facilityType: '港口', transportMode: '海运', note: '航线调整，等待重新分配舱位。' },
  { id: 6, name: '深圳制造集群', region: '东亚', lat: 22.5431, lng: 114.0579, severity: '普通', facilityType: '制造', transportMode: '公路', note: '关键工厂集群与零部件转运中心。' },
  { id: 7, name: '孟买工业带', region: '南亚', lat: 19.076, lng: 72.8777, severity: '中度', facilityType: '制造', transportMode: '铁路', note: '原材料短缺导致排产波动。' },
  { id: 8, name: '芝加哥中转仓', region: '北美', lat: 41.8781, lng: -87.6298, severity: '普通', facilityType: '仓储', transportMode: '铁路', note: '北美中转仓与铁路换装节点。' },
];

const riskPoints = incidents.map((item) => ({
  ...item,
  radius: item.severity === '高危' ? 10 : item.severity === '中度' ? 8 : 6,
  fillOpacity: item.severity === '高危' ? 0.9 : item.severity === '中度' ? 0.86 : 0.82,
}));

const worldBounds: [[number, number], [number, number]] = [[-84, -180], [84, 180]];
const regionOptions = ['全部区域', ...Array.from(new Set(incidents.map((item) => item.region)))];
const facilityOptions = ['全部设施', '港口', '制造', '仓储', '航道'];
const transportOptions = ['全部方式', '海运', '铁路', '公路', '空运'];
const eventLevelOptions = ['全部等级', '高危', '中危', '关注'];
const eventCategoryOptions = ['全部类型', '运输中断', '航道风险', '供应商交付'];
const sourceOptions = ['全部来源', '新闻', '港口数据', '航运数据', '天气灾害', '内部系统'];
const riskZones: Array<{ name: string; level: string; points: [number, number][] }> = [
  { name: '西太平洋台风影响区', level: '高危', points: [[8, 108], [30, 110], [35, 134], [10, 138]] },
  { name: '红海-苏伊士通行压力区', level: '中度', points: [[13, 30], [32, 30], [34, 44], [15, 45]] },
];
const routeLines: Array<{ name: string; mode: Incident['transportMode']; points: [number, number][] }> = [
  { name: '东亚-欧洲海运主线', mode: '海运', points: [[29.8683, 121.5439], [1.2644, 103.82], [30.5852, 32.2654], [51.885, 4.2867]] },
  { name: '亚太-北美跨太平洋航线', mode: '海运', points: [[29.8683, 121.5439], [33.7383, -118.2711]] },
  { name: '南亚-中欧陆运联络', mode: '铁路', points: [[19.076, 72.8777], [41.8781, -87.6298]] },
];

const eventColor = (level: HotspotEvent['level']) => {
  if (level === '高危') return { stroke: '#fb7185', fill: '#ef4444', soft: '#fecdd3' };
  if (level === '中危') return { stroke: '#fbbf24', fill: '#f59e0b', soft: '#fde68a' };
  return { stroke: '#38bdf8', fill: '#0ea5e9', soft: '#bae6fd' };
};

const eventButtonClass = (level: HotspotEvent['level'], active: boolean) => {
  if (level === '高危') {
    return active
      ? 'border-rose-300/75 bg-rose-400/20 text-rose-50 shadow-[0_0_18px_rgba(244,63,94,0.18)]'
      : 'border-rose-400/30 bg-rose-500/10 text-rose-100 hover:border-rose-300/65';
  }
  if (level === '中危') {
    return active
      ? 'border-amber-200/75 bg-amber-300/20 text-amber-50 shadow-[0_0_18px_rgba(251,191,36,0.16)]'
      : 'border-amber-300/30 bg-amber-400/10 text-amber-100 hover:border-amber-200/65';
  }
  return active
    ? 'border-sky-200/75 bg-sky-300/20 text-sky-50 shadow-[0_0_18px_rgba(56,189,248,0.16)]'
    : 'border-sky-300/30 bg-sky-400/10 text-sky-100 hover:border-sky-200/65';
};

const eventLevelBadgeClass = (level: HotspotEvent['level']) => {
  if (level === '高危') return 'bg-rose-300/18 text-rose-50';
  if (level === '中危') return 'bg-amber-300/18 text-amber-50';
  return 'bg-sky-300/18 text-sky-50';
};

const shortEventLabel = (event: HotspotEvent) => {
  const text = event.title
    .replace(/(导致|影响|叠加|升高|新增|下降|延迟|拥堵)/g, ' ')
    .replace(/\s+/g, ' ')
    .trim() || event.region || event.id;

  return text.length > 14 ? `${text.slice(0, 14)}...` : text;
};

const eventSourceType = (event: HotspotEvent) => {
  if (event.source) return event.source;
  if (event.category.includes('航道') || event.category.includes('运输')) return '航运数据';
  if (event.category.includes('供应商')) return '内部系统';
  return '新闻';
};

function MapBoundsSync() {
  const map = useMap();

  useEffect(() => {
    const sync = () => {
      map.invalidateSize({ pan: false });
      map.setMinZoom(3);
      map.setMaxZoom(7);
    };

    sync();
    const timers = [80, 240, 520].map((delay) => window.setTimeout(sync, delay));
    const resizeObserver = new ResizeObserver(sync);
    resizeObserver.observe(map.getContainer());
    window.addEventListener('resize', sync);
    map.on('resize', sync);

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      resizeObserver.disconnect();
      window.removeEventListener('resize', sync);
      map.off('resize', sync);
    };
  }, [map]);

  return null;
}

function RiskLayer({ selected, points, transportMode, onSelect }: { selected: Incident | null; points: Incident[]; transportMode: string; onSelect: (item: Incident) => void }) {
  const map = useMap();

  useEffect(() => {
    if (!selected) return;
    map.flyTo([selected.lat, selected.lng], selected.severity === '高危' ? 5 : 5.5, { duration: 0.75, easeLinearity: 0.25 });
  }, [map, selected]);

  return (
    <Pane name="risk-network" style={{ zIndex: 320 }}>
      {riskZones.map((zone) => (
        <Polygon
          key={zone.name}
          positions={zone.points}
          pathOptions={{
            color: zone.level === '高危' ? '#ef4444' : '#f59e0b',
            fillColor: zone.level === '高危' ? '#ef4444' : '#f59e0b',
            fillOpacity: 0.12,
            opacity: 0.45,
            weight: 1,
          }}
        >
          <Popup>
            <div className="space-y-1">
              <div className="font-semibold">{zone.name}</div>
              <div className="text-xs text-slate-600">风险区域 · {zone.level}</div>
            </div>
          </Popup>
        </Polygon>
      ))}

      {routeLines
        .filter((route) => transportMode === '全部方式' || route.mode === transportMode)
        .map((route) => (
          <Polyline
            key={route.name}
            positions={route.points}
            pathOptions={{ color: route.mode === '海运' ? '#38bdf8' : '#a78bfa', opacity: 0.6, weight: 2, dashArray: '6 8' }}
          >
            <Popup>
              <div className="space-y-1">
                <div className="font-semibold">{route.name}</div>
                <div className="text-xs text-slate-600">运输方式 · {route.mode}</div>
              </div>
            </Popup>
          </Polyline>
        ))}

      {points.map((item) => {
        const isSelected = selected?.id === item.id;
        const strokeColor = item.severity === '高危' ? '#fb7185' : item.severity === '中度' ? '#fbbf24' : '#60a5fa';
        const fillColor = item.severity === '高危' ? '#ef4444' : item.severity === '中度' ? '#f59e0b' : '#3b82f6';
        const radius = item.severity === '高危' ? 10 : item.severity === '中度' ? 8 : 6;
        const fillOpacity = item.severity === '高危' ? 0.9 : item.severity === '中度' ? 0.86 : 0.82;

        return (
          <CircleMarker
            key={item.id}
            center={[item.lat, item.lng]}
            radius={isSelected ? radius + 6 : radius}
            pathOptions={{
              color: strokeColor,
              fillColor,
              fillOpacity: isSelected ? 0.95 : fillOpacity,
              opacity: 0.95,
              weight: isSelected ? 1.5 : 0.8,
            }}
            eventHandlers={{ click: () => onSelect(item) }}
          >
            <Popup>
              <div className="space-y-1">
                <div className="font-semibold">{item.name}</div>
                <div className="text-xs text-slate-600">{item.region} · {item.facilityType} · {item.transportMode}</div>
                <div className="text-sm">{item.note}</div>
              </div>
            </Popup>
          </CircleMarker>
        );
      })}
    </Pane>
  );
}

function HotspotEventLayer({ events, selectedEvent, onSelect }: { events: HotspotEvent[]; selectedEvent: HotspotEvent | null; onSelect: (event: HotspotEvent) => void }) {
  const map = useMap();

  useEffect(() => {
    if (!selectedEvent) return;
    map.flyTo([selectedEvent.lat, selectedEvent.lng], 5.5, { duration: 0.75, easeLinearity: 0.25 });
  }, [map, selectedEvent]);

  return (
    <Pane name="hotspot-events" style={{ zIndex: 420 }}>
      {events.map((event) => {
        const isSelected = selectedEvent?.id === event.id;
        const color = eventColor(event.level);

        return (
          <React.Fragment key={event.id}>
            <CircleMarker
              center={[event.lat, event.lng]}
              radius={isSelected ? 34 : 24}
              pathOptions={{
                color: color.stroke,
                fillColor: color.fill,
                fillOpacity: isSelected ? 0.18 : 0.1,
                opacity: 0.42,
                weight: 1.5,
              }}
              interactive={false}
            />
            <CircleMarker
              center={[event.lat, event.lng]}
              radius={isSelected ? 17 : 12}
              pathOptions={{
                color: color.soft,
                fillColor: color.fill,
                fillOpacity: 0.95,
                opacity: 1,
                weight: isSelected ? 3 : 2,
              }}
              eventHandlers={{ click: () => onSelect(event) }}
            >
              <Popup>
                <div className="w-[260px] space-y-3">
                  <div>
                    <div className="text-[10px] font-black uppercase tracking-widest text-slate-500">风险事件 · {event.level}</div>
                    <div className="mt-1 text-sm font-bold text-slate-950">{event.title}</div>
                    <div className="mt-1 text-[11px] text-slate-500">{event.region} · {event.status}</div>
                  </div>
                  <p className="text-xs leading-5 text-slate-700">{event.summary}</p>
                  <div className="grid grid-cols-3 gap-1.5 text-center text-[10px]">
                    <div className="rounded-lg bg-slate-100 px-2 py-1.5">
                      <div className="text-slate-500">概率</div>
                      <div className="font-black text-slate-900">{event.probability}%</div>
                    </div>
                    <div className="rounded-lg bg-slate-100 px-2 py-1.5">
                      <div className="text-slate-500">来源</div>
                      <div className="truncate font-black text-slate-900">{event.source || '-'}</div>
                    </div>
                    <div className="rounded-lg bg-slate-100 px-2 py-1.5">
                      <div className="text-slate-500">节点</div>
                      <div className="font-black text-slate-900">{event.affectedNodes}</div>
                    </div>
                  </div>
                  {event.sourceUrl && (
                    <a href={event.sourceUrl} target="_blank" rel="noreferrer" className="block truncate rounded-lg bg-sky-50 px-2 py-1.5 text-[11px] font-semibold text-sky-700 hover:bg-sky-100">
                      {event.sourceUrl}
                    </a>
                  )}
                  <button
                    data-view="HOTSPOT_DETAIL"
                    data-event-id={event.id}
                    data-label={event.title}
                    className="w-full rounded-lg bg-blue-600 px-3 py-2 text-[10px] font-black uppercase tracking-widest text-white hover:bg-blue-500"
                  >
                    查看事件详情
                  </button>
                </div>
              </Popup>
            </CircleMarker>
          </React.Fragment>
        );
      })}
    </Pane>
  );
}

function FilterBlock({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-[#242c3d] bg-[#0b0f19]/70 p-3">
      <div className="mb-3 flex items-center justify-between">
        <div className="text-[10px] uppercase tracking-[0.18em] text-slate-500">{title}</div>
        {icon}
      </div>
      <div className="grid gap-2">{children}</div>
    </section>
  );
}

export default function GlobalAlertMap({ compact = false, focusEventId = null }: { compact?: boolean; focusEventId?: string | null }) {
  const [selected, setSelected] = useState<Incident | null>(incidents[0]);
  const [selectedEvent, setSelectedEvent] = useState<HotspotEvent | null>(null);
  const [events, setEvents] = useState<HotspotEvent[]>([]);
  const [region, setRegion] = useState('全部区域');
  const [facilityType, setFacilityType] = useState('全部设施');
  const [transportMode, setTransportMode] = useState('全部方式');
  const [eventLevel, setEventLevel] = useState('全部等级');
  const [eventCategory, setEventCategory] = useState('全部类型');
  const [sourceType, setSourceType] = useState('全部来源');
  const [keyword, setKeyword] = useState('');
  const visibleHotspotEvents = useMemo(
    () => events.filter((event) => (
      Number.isFinite(event.lat) &&
      Number.isFinite(event.lng) &&
      (eventLevel === '全部等级' || event.level === eventLevel) &&
      (eventCategory === '全部类型' || event.category === eventCategory) &&
      (sourceType === '全部来源' || eventSourceType(event).includes(sourceType)) &&
      (!keyword.trim() || `${event.title}${event.region}${event.category}${event.summary}`.toLowerCase().includes(keyword.trim().toLowerCase()))
    )),
    [eventCategory, eventLevel, events, keyword, sourceType]
  );

  const visiblePoints = useMemo(
    () =>
      riskPoints.filter((item) => (
        (region === '全部区域' || item.region === region) &&
        (facilityType === '全部设施' || item.facilityType === facilityType) &&
        (transportMode === '全部方式' || item.transportMode === transportMode)
      )),
    [facilityType, region, transportMode]
  );

  useEffect(() => {
    let alive = true;

    fetchHotspotEvents()
      .then((nextEvents) => {
        if (alive) setEvents(nextEvents);
      })
      .catch(() => {
        if (alive) setEvents(hotspotEvents);
      });

    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    if (!visiblePoints.length) {
      setSelected(null);
      return;
    }
    if (!selected || !visiblePoints.some((item) => item.id === selected.id)) {
      setSelected(visiblePoints[0]);
    }
  }, [selected, visiblePoints]);

  useEffect(() => {
    if (selectedEvent && !visibleHotspotEvents.some((event) => event.id === selectedEvent.id)) {
      setSelectedEvent(null);
    }
  }, [selectedEvent, visibleHotspotEvents]);

  useEffect(() => {
    if (selectedEvent || focusEventId || !visibleHotspotEvents.length) return;
    setSelectedEvent(visibleHotspotEvents[0]);
    setSelected(null);
  }, [focusEventId, selectedEvent, visibleHotspotEvents]);

  useEffect(() => {
    if (!focusEventId) return;
    const focused = visibleHotspotEvents.find((event) => event.id === focusEventId);
    if (focused) {
      setSelectedEvent(focused);
      setSelected(null);
    }
  }, [focusEventId, visibleHotspotEvents]);

  const selectedLabel = useMemo(() => {
    if (!selected) return '全球设施点位';
    return `${selected.name} · ${selected.region} · ${selected.severity}`;
  }, [selected]);

  const highEventCount = visibleHotspotEvents.filter((event) => event.level === '高危').length;
  const selectedDetail = selectedEvent
    ? {
        title: selectedEvent.title,
        meta: `${selectedEvent.region} · ${selectedEvent.category}`,
        level: selectedEvent.level,
        summary: selectedEvent.summary,
        stats: [
          { label: '置信度', value: `${selectedEvent.probability}%` },
          { label: '影响节点', value: `${selectedEvent.affectedNodes}` },
          { label: '窗口', value: selectedEvent.eta },
        ],
        id: selectedEvent.id,
      }
    : selected
      ? {
          title: selected.name,
          meta: `${selected.region} · ${selected.facilityType} · ${selected.transportMode}`,
          level: selected.severity,
          summary: selected.note,
          stats: [
            { label: '类型', value: selected.facilityType },
            { label: '方式', value: selected.transportMode },
            { label: '等级', value: selected.severity },
          ],
          id: null,
        }
      : null;

  const selectClass = 'w-full rounded-xl border border-[#242c3d] bg-[#0b0f19] px-3 py-2 text-xs text-slate-200 outline-none';
  const timelineSteps = [
    { time: '09:20', label: '信号发现', note: selectedDetail?.title || '全球风险点更新', tone: 'bg-sky-400' },
    { time: '10:05', label: '事件研判', note: selectedDetail?.level ? `${selectedDetail.level} 风险复核` : '等待选择事件', tone: 'bg-amber-300' },
    { time: '10:40', label: '影响评估', note: selectedDetail?.meta || '关联航线与设施', tone: 'bg-violet-300' },
    { time: '11:15', label: '处置跟进', note: '预案同步到行动中心', tone: 'bg-emerald-300' },
  ];

  const mapSurface = (
    <div className={`relative overflow-hidden rounded-[20px] border border-[#26374f]/55 bg-[#06101f] ${compact ? 'h-full min-h-[420px]' : 'h-[560px]'}`}>
      <div className="absolute left-3 top-3 z-[500] rounded-full border border-[#2a4d77]/20 bg-[#08192d]/80 px-3 py-1.5 text-[10px] uppercase tracking-[0.22em] text-slate-300 backdrop-blur-xl">
        全球地图 · 风险点聚合
      </div>

      {compact && (
        <div className="absolute right-3 top-3 z-[500] flex flex-wrap justify-end gap-2 text-[10px] text-slate-300">
          {[regionOptions, facilityOptions, transportOptions].map((options, index) => (
            <select
              key={options[0]}
              value={index === 0 ? region : index === 1 ? facilityType : transportMode}
              onChange={(event) => {
                if (index === 0) setRegion(event.target.value);
                if (index === 1) setFacilityType(event.target.value);
                if (index === 2) setTransportMode(event.target.value);
              }}
              className="rounded-full border border-[#2a4d77]/20 bg-[#08192d]/90 px-2.5 py-1.5 text-slate-200 outline-none backdrop-blur-xl"
            >
              {options.map((option) => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          ))}
          <button data-action="地图数据已加入导出队列" className="rounded-full border border-[#2a4d77]/20 bg-[#08192d]/90 px-2.5 py-1.5 text-sky-200 backdrop-blur-xl">
            导出地图
          </button>
        </div>
      )}

      <MapContainer
        center={[22, 18]}
        zoom={3}
        minZoom={3}
        maxZoom={7}
        zoomSnap={0.5}
        zoomDelta={0.5}
        scrollWheelZoom
        worldCopyJump
        zoomControl
        className="global-alert-leaflet h-full w-full"
        style={{ height: '100%', minHeight: compact ? 420 : 560, width: '100%', background: '#06101f' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://carto.com/attributions">CARTO</a>'
          subdomains={['a', 'b', 'c', 'd']}
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        />
        <MapBoundsSync />
        <RiskLayer selected={selected} points={visiblePoints} transportMode={transportMode} onSelect={(item) => { setSelected(item); setSelectedEvent(null); }} />
        <HotspotEventLayer events={visibleHotspotEvents} selectedEvent={selectedEvent} onSelect={(event) => { setSelectedEvent(event); setSelected(null); }} />
      </MapContainer>

      <div className="pointer-events-none absolute inset-x-3 bottom-3 z-[500] flex items-end justify-between gap-3">
        <div className="pointer-events-auto flex max-h-[128px] max-w-[72%] flex-col gap-2 overflow-y-auto rounded-xl border border-[#2a4d77]/20 bg-[#08192d]/82 p-2 text-[10px] text-slate-300 backdrop-blur-xl">
          <div className="flex items-start gap-2">
            <span className="mt-1 shrink-0 text-[9px] font-black uppercase tracking-[0.18em] text-rose-100/80">事件点</span>
            <div className="flex flex-wrap gap-1.5">
              {visibleHotspotEvents.map((event) => (
                <button
                  key={event.id}
                  type="button"
                  title={event.title}
                  onClick={() => { setSelectedEvent(event); setSelected(null); }}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-1 transition-colors ${eventButtonClass(event.level, selectedEvent?.id === event.id)}`}
                >
                  <span className={`rounded-full px-1.5 py-0.5 text-[9px] font-black ${eventLevelBadgeClass(event.level)}`}>{event.level}</span>
                  <span>{shortEventLabel(event)}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-start gap-2 border-t border-[#2a4d77]/20 pt-2">
            <span className="mt-1 shrink-0 text-[9px] font-black uppercase tracking-[0.18em] text-sky-100/75">设施点</span>
            <div className="flex flex-wrap gap-1.5">
              {visiblePoints.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => { setSelected(item); setSelectedEvent(null); }}
                  className={`rounded-full border px-2 py-1 transition-colors ${selected?.id === item.id ? 'border-sky-300/60 bg-sky-400/15 text-sky-100' : 'border-[#2a4d77]/30 bg-[#06101f]/60 text-slate-300 hover:border-sky-400/45'}`}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="max-w-[32%] rounded-xl border border-[#2a4d77]/20 bg-[#08192d]/82 px-3 py-2 text-[10px] leading-5 text-slate-300 backdrop-blur-xl">
          {selectedEvent ? `${selectedEvent.title} · ${selectedEvent.region} · ${selectedEvent.level}` : visiblePoints.length ? selectedLabel : '当前筛选无匹配设施'}
        </div>
      </div>
    </div>
  );

  if (!compact) {
    return (
      <div className="grid grid-cols-1 gap-3 xl:grid-cols-[280px_minmax(0,1fr)_360px]">
        <aside className="rounded-[20px] border border-[#242c3d] bg-[#111827] p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[10px] uppercase tracking-[0.22em] text-slate-500">事件集成</div>
              <div className="mt-1 text-sm font-semibold text-white">图层与筛选</div>
            </div>
            <Layers3 className="h-4 w-4 text-sky-300" />
          </div>

          <div className="mt-4 rounded-2xl border border-[#242c3d] bg-[#0b0f19]/70 p-3">
            <label className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-slate-500">
              <Search className="h-3.5 w-3.5" />
              搜索
            </label>
            <input
              value={keyword}
              onChange={(event) => setKeyword(event.target.value)}
              placeholder="事件、区域、港口、供应商"
              className="mt-2 w-full rounded-xl border border-[#242c3d] bg-[#111827] px-3 py-2 text-xs text-slate-200 outline-none placeholder:text-slate-600"
            />
          </div>

          <div className="mt-4 grid gap-3">
            <FilterBlock title="事件筛选" icon={<Filter className="h-4 w-4 text-amber-300" />}>
              <select value={eventLevel} onChange={(event) => setEventLevel(event.target.value)} className={selectClass}>
                {eventLevelOptions.map((option) => <option key={option} value={option}>{option}</option>)}
              </select>
              <select value={eventCategory} onChange={(event) => setEventCategory(event.target.value)} className={selectClass}>
                {eventCategoryOptions.map((option) => <option key={option} value={option}>{option}</option>)}
              </select>
              <select value={sourceType} onChange={(event) => setSourceType(event.target.value)} className={selectClass}>
                {sourceOptions.map((option) => <option key={option} value={option}>{option}</option>)}
              </select>
            </FilterBlock>

            <FilterBlock title="地图图层" icon={<MapPin className="h-4 w-4 text-sky-300" />}>
              <select value={region} onChange={(event) => setRegion(event.target.value)} className={selectClass}>
                {regionOptions.map((option) => <option key={option} value={option}>{option}</option>)}
              </select>
              <select value={facilityType} onChange={(event) => setFacilityType(event.target.value)} className={selectClass}>
                {facilityOptions.map((option) => <option key={option} value={option}>{option}</option>)}
              </select>
              <select value={transportMode} onChange={(event) => setTransportMode(event.target.value)} className={selectClass}>
                {transportOptions.map((option) => <option key={option} value={option}>{option}</option>)}
              </select>
            </FilterBlock>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2">
            {[
              { label: '事件点', value: visibleHotspotEvents.length, tone: 'text-rose-300' },
              { label: '高危', value: highEventCount, tone: 'text-red-300' },
              { label: '设施点', value: visiblePoints.length, tone: 'text-sky-300' },
              { label: '航线', value: routeLines.length, tone: 'text-amber-300' },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl border border-[#242c3d] bg-[#0b0f19]/70 p-3">
                <div className="text-[10px] uppercase tracking-[0.16em] text-slate-500">{item.label}</div>
                <div className={`mt-1 text-xl font-black ${item.tone}`}>{item.value}</div>
              </div>
            ))}
          </div>
        </aside>

        <main className="grid gap-3">
          {mapSurface}

          <section className="rounded-[20px] border border-[#242c3d] bg-[#111827] p-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-[10px] uppercase tracking-[0.22em] text-slate-500">事件时间轴</div>
                <div className="mt-1 text-sm font-semibold text-white">{selectedDetail?.title || '当前地图视野'}</div>
              </div>
              <Clock3 className="h-4 w-4 text-sky-300" />
            </div>

            <div className="mt-4 grid gap-3 md:grid-cols-4">
              {timelineSteps.map((step, index) => (
                <div key={step.label} className="relative rounded-2xl border border-[#242c3d] bg-[#0b0f19]/70 p-3">
                  {index < timelineSteps.length - 1 && (
                    <div className="pointer-events-none absolute left-[calc(50%+18px)] top-6 hidden h-px w-[calc(100%-36px)] bg-[#26374f] md:block" />
                  )}
                  <div className="flex items-center gap-2">
                    <span className={`h-2.5 w-2.5 rounded-full ${step.tone}`} />
                    <span className="font-mono text-[10px] text-slate-500">{step.time}</span>
                  </div>
                  <div className="mt-3 text-xs font-bold text-slate-100">{step.label}</div>
                  <div className="mt-1 line-clamp-2 text-[10px] leading-5 text-slate-500">{step.note}</div>
                </div>
              ))}
            </div>
          </section>
        </main>

        <aside className="flex flex-col gap-3">
          <section className="rounded-[20px] border border-[#242c3d] bg-[#111827] p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[10px] uppercase tracking-[0.22em] text-slate-500">当前选中</div>
                <div className="mt-1 text-sm font-semibold text-white">风险点详情</div>
              </div>
              <Building2 className="h-4 w-4 text-emerald-300" />
            </div>

            {selectedDetail ? (
              <div className="mt-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-rose-400/25 bg-rose-500/10 px-2.5 py-1 text-[10px] font-black text-rose-100">{selectedDetail.level}</span>
                  <span className="rounded-full border border-[#242c3d] bg-[#0b0f19] px-2.5 py-1 text-[10px] text-slate-400">{selectedDetail.meta}</span>
                </div>
                <h2 className="mt-3 text-lg font-bold leading-7 text-white">{selectedDetail.title}</h2>
                <p className="mt-2 text-xs leading-6 text-slate-400">{selectedDetail.summary}</p>
                <div className="mt-4 grid grid-cols-3 gap-2">
                  {selectedDetail.stats.map((item) => (
                    <div key={item.label} className="rounded-xl border border-[#242c3d] bg-[#0b0f19]/72 p-2">
                      <div className="text-[10px] text-slate-500">{item.label}</div>
                      <div className="mt-1 truncate text-xs font-bold text-slate-100">{item.value}</div>
                    </div>
                  ))}
                </div>
                {selectedDetail.id && (
                  <button data-view="HOTSPOT_DETAIL" data-event-id={selectedDetail.id} data-label={selectedDetail.title} className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-3 py-2.5 text-xs font-black uppercase tracking-widest text-white hover:bg-blue-500">
                    查看事件详情
                    <ExternalLink className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            ) : (
              <div className="mt-4 rounded-2xl border border-[#242c3d] bg-[#0b0f19]/70 p-4 text-xs leading-6 text-slate-400">
                点击地图风险点或事件列表后，这里显示事件摘要、置信度、影响节点和详情入口。
              </div>
            )}
          </section>

          <section className="min-h-0 flex-1 rounded-[20px] border border-[#242c3d] bg-[#111827] p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[10px] uppercase tracking-[0.22em] text-slate-500">当前视野</div>
                <div className="mt-1 text-sm font-semibold text-white">事件列表</div>
              </div>
              <Clock3 className="h-4 w-4 text-amber-300" />
            </div>
            <div className="mt-4 max-h-[360px] space-y-2 overflow-y-auto pr-1 custom-scrollbar">
              {visibleHotspotEvents.map((event) => (
                <button
                  key={event.id}
                  type="button"
                  onClick={() => { setSelectedEvent(event); setSelected(null); }}
                  className={`w-full rounded-2xl border p-3 text-left transition-colors ${selectedEvent?.id === event.id ? 'border-rose-300/45 bg-rose-500/10' : 'border-[#242c3d] bg-[#0b0f19]/70 hover:border-sky-400/35'}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="truncate text-xs font-bold text-slate-100">{event.title}</div>
                      <div className="mt-1 text-[10px] text-slate-500">{event.region} · {event.category}</div>
                    </div>
                    <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-black ${eventLevelBadgeClass(event.level)}`}>{event.level}</span>
                  </div>
                  <div className="mt-3 flex items-center justify-between text-[10px] text-slate-500">
                    <span>{event.status}</span>
                    <span>{event.probability}% · {event.affectedNodes} 节点</span>
                  </div>
                </button>
              ))}
              {!visibleHotspotEvents.length && (
                <div className="rounded-2xl border border-[#242c3d] bg-[#0b0f19]/70 p-4 text-xs text-slate-400">
                  当前筛选条件下暂无事件点。
                </div>
              )}
            </div>
          </section>

          <section className="rounded-[20px] border border-[#242c3d] bg-[#111827] p-4">
            <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-slate-500">
              <Route className="h-4 w-4 text-violet-300" />
              影响对象预览
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {['供应商', '港口仓', '订单'].map((item, index) => (
                <div key={item} className="rounded-xl border border-[#242c3d] bg-[#0b0f19]/70 p-2 text-center">
                  <div className="text-[10px] text-slate-500">{item}</div>
                  <div className="mt-1 text-sm font-black text-slate-100">{[6, 9, 42][index]}</div>
                </div>
              ))}
            </div>
          </section>
        </aside>
      </div>
    );
  }

  return mapSurface;
}
