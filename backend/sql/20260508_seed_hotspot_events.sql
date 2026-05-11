USE biz_db;
SET NAMES utf8mb4;

INSERT IGNORE INTO media_tier_code_dict (tier_code, tier_name, remark)
VALUES ('T1', '权威来源', '用于热点事件演示数据');
UPDATE media_tier_code_dict SET tier_name = '权威来源', remark = '用于热点事件演示数据' WHERE tier_code = 'T1';

INSERT IGNORE INTO media_role_code_dict (role_code, role_name, remark)
VALUES ('NEWS', '新闻媒体', '用于热点事件演示数据');
UPDATE media_role_code_dict SET role_name = '新闻媒体', remark = '用于热点事件演示数据' WHERE role_code = 'NEWS';

INSERT IGNORE INTO media_coverage_code_dict (coverage_code, coverage_name, remark)
VALUES ('GLOBAL', '全球覆盖', '用于热点事件演示数据');
UPDATE media_coverage_code_dict SET coverage_name = '全球覆盖', remark = '用于热点事件演示数据' WHERE coverage_code = 'GLOBAL';

INSERT IGNORE INTO media_channel_code_dict (channel_code, channel_name, remark)
VALUES ('WEB', '网页/API', '用于热点事件演示数据');
UPDATE media_channel_code_dict SET channel_name = '网页/API', remark = '用于热点事件演示数据' WHERE channel_code = 'WEB';

INSERT IGNORE INTO media_ownership_code_dict (ownership_code, ownership_name, remark)
VALUES ('PUBLIC', '公开来源', '用于热点事件演示数据');
UPDATE media_ownership_code_dict SET ownership_name = '公开来源', remark = '用于热点事件演示数据' WHERE ownership_code = 'PUBLIC';

INSERT IGNORE INTO media_data_source_dict (
  source_code, source_name, tier_id, role_id, coverage_id, channel_id, ownership_id, url, remark
)
VALUES (
  'OMNIRISK_SIGNAL',
  'OmniRisk 热点事件流',
  (SELECT id FROM media_tier_code_dict WHERE tier_code = 'T1' LIMIT 1),
  (SELECT id FROM media_role_code_dict WHERE role_code = 'NEWS' LIMIT 1),
  (SELECT id FROM media_coverage_code_dict WHERE coverage_code = 'GLOBAL' LIMIT 1),
  (SELECT id FROM media_channel_code_dict WHERE channel_code = 'WEB' LIMIT 1),
  (SELECT id FROM media_ownership_code_dict WHERE ownership_code = 'PUBLIC' LIMIT 1),
  'https://localhost/omnirisk/signals',
  '前台监测预警热点事件接口示例数据源'
);
UPDATE media_data_source_dict
SET source_name = 'OmniRisk 热点事件流',
    url = 'https://localhost/omnirisk/signals',
    remark = '前台监测预警热点事件接口示例数据源'
WHERE source_code = 'OMNIRISK_SIGNAL';

INSERT IGNORE INTO risk_tier1_type_dict (risk_tier1_type_code, risk_tier1_type_name, remark)
VALUES
  ('LOGISTICS', '物流运输风险', '前台监测预警使用'),
  ('SUPPLIER', '供应商交付风险', '前台监测预警使用');
UPDATE risk_tier1_type_dict SET risk_tier1_type_name = '物流运输风险', remark = '前台监测预警使用' WHERE risk_tier1_type_code = 'LOGISTICS';
UPDATE risk_tier1_type_dict SET risk_tier1_type_name = '供应商交付风险', remark = '前台监测预警使用' WHERE risk_tier1_type_code = 'SUPPLIER';

INSERT IGNORE INTO risk_tier2_type_dict (risk_tier1_type_id, risk_tier2_type_code, risk_tier2_type_name, risk_level, remark)
VALUES
  ((SELECT id FROM risk_tier1_type_dict WHERE risk_tier1_type_code = 'LOGISTICS' LIMIT 1), 'PORT_CONGESTION', '港口拥堵与航线中断', 5, '地图热点事件'),
  ((SELECT id FROM risk_tier1_type_dict WHERE risk_tier1_type_code = 'LOGISTICS' LIMIT 1), 'CANAL_PRESSURE', '航道通行压力', 3, '地图热点事件'),
  ((SELECT id FROM risk_tier1_type_dict WHERE risk_tier1_type_code = 'SUPPLIER' LIMIT 1), 'SUPPLIER_DELAY', '供应商交付延迟', 2, '地图热点事件');
UPDATE risk_tier2_type_dict SET risk_tier2_type_name = '港口拥堵与航线中断', risk_level = 5, remark = '地图热点事件' WHERE risk_tier2_type_code = 'PORT_CONGESTION';
UPDATE risk_tier2_type_dict SET risk_tier2_type_name = '航道通行压力', risk_level = 3, remark = '地图热点事件' WHERE risk_tier2_type_code = 'CANAL_PRESSURE';
UPDATE risk_tier2_type_dict SET risk_tier2_type_name = '供应商交付延迟', risk_level = 2, remark = '地图热点事件' WHERE risk_tier2_type_code = 'SUPPLIER_DELAY';

INSERT IGNORE INTO un_region_dict (region_code, region_name, remark)
VALUES ('142', '亚洲', 'UN M49');
UPDATE un_region_dict SET region_name = '亚洲', remark = 'UN M49' WHERE region_code = '142';

INSERT IGNORE INTO un_subregion_dict (region_id, subregion_code, subregion_name, remark)
VALUES
  ((SELECT id FROM un_region_dict WHERE region_code = '142' LIMIT 1), '030', '东亚', 'UN M49'),
  ((SELECT id FROM un_region_dict WHERE region_code = '142' LIMIT 1), '035', '东南亚', 'UN M49'),
  ((SELECT id FROM un_region_dict WHERE region_code = '142' LIMIT 1), '015', '北非', 'UN M49');
UPDATE un_subregion_dict SET subregion_name = '东亚', remark = 'UN M49' WHERE subregion_code = '030';
UPDATE un_subregion_dict SET subregion_name = '东南亚', remark = 'UN M49' WHERE subregion_code = '035';
UPDATE un_subregion_dict SET subregion_name = '北非', remark = 'UN M49' WHERE subregion_code = '015';

INSERT IGNORE INTO country_code_dict (subregion_id, iso2_code, iso3_code, m49_code, country_name)
VALUES
  ((SELECT id FROM un_subregion_dict WHERE subregion_code = '030' LIMIT 1), 'CN', 'CHN', 156, '中国'),
  ((SELECT id FROM un_subregion_dict WHERE subregion_code = '035' LIMIT 1), 'VN', 'VNM', 704, '越南'),
  ((SELECT id FROM un_subregion_dict WHERE subregion_code = '015' LIMIT 1), 'EG', 'EGY', 818, '埃及');
UPDATE country_code_dict SET country_name = '中国' WHERE iso2_code = 'CN';
UPDATE country_code_dict SET country_name = '越南' WHERE iso2_code = 'VN';
UPDATE country_code_dict SET country_name = '埃及' WHERE iso2_code = 'EG';

INSERT IGNORE INTO locode_point_dict (
  country_id, locode_country, locode_place, locode_code, longitude, latitude,
  port, rail, road, airport, postal, inland_waterway, terminal, fixed_transport
)
VALUES
  ((SELECT id FROM country_code_dict WHERE iso2_code = 'CN' LIMIT 1), 'CN', 'SZX', 'CNSZX', 114.2000, 20.8000, 1, 0, 1, 0, 0, 0, 1, 0),
  ((SELECT id FROM country_code_dict WHERE iso2_code = 'EG' LIMIT 1), 'EG', 'SUZ', 'EGSUZ', 32.2654, 30.5852, 1, 0, 1, 0, 0, 1, 1, 0),
  ((SELECT id FROM country_code_dict WHERE iso2_code = 'VN' LIMIT 1), 'VN', 'SGN', 'VNSGN', 106.6297, 10.8231, 0, 1, 1, 1, 0, 0, 1, 0);

ALTER TABLE event_main MODIFY COLUMN remark LONGTEXT NULL;

INSERT INTO event_main (
  event_id, text_category_id, event_title, event_description, occur_time, source_id,
  supplychain_tier2_id, domain_focus_l2_id, remark
)
VALUES
  (
    'HE-2026-0508-01',
    NULL,
    '南海航线台风与港口拥堵叠加',
    '台风路径与核心港口排队时长同时上升，预计影响华南出海、东南亚中转和欧洲到港窗口，需要尽快切换部分高优先级货运方案。',
    '2026-05-08 16:40:00',
    (SELECT id FROM media_data_source_dict WHERE source_code = 'OMNIRISK_SIGNAL' LIMIT 1),
    NULL,
    NULL,
    '{"region":"东亚 / 东南亚","level":"高危","status":"联动处置中","impact":"18 条航线 / 42 个订单","owner":"全球物流响应组","probability":86,"affectedNodes":24,"eta":"72 小时","image":"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=82","signals":["港口等待时长 +42%","保险费率上调","船期延误 18-36 小时","高优先级订单 42 个"],"timeline":[{"time":"15:20","title":"气象模型更新","desc":"台风路径北偏，覆盖华南主要出海口。"},{"time":"15:48","title":"港口拥堵突破阈值","desc":"宁波、深圳及周边码头等待时长同步抬升。"},{"time":"16:10","title":"风险评分上调","desc":"运输中断指数从 6.1 上调至 8.4。"},{"time":"16:40","title":"触发热点事件","desc":"系统建议启动替代航线与空运分流预案。"}],"recommendations":[{"title":"高优订单空运分流","desc":"对 12 个关键订单启用空运补位，保障核心客户交付。","cost":"+$180K","speed":"12 小时"},{"title":"新加坡港中转改线","desc":"将部分欧洲方向货柜转入新加坡中转，降低主航线等待风险。","cost":"+$45K","speed":"36 小时"},{"title":"区域库存前置","desc":"调拨华东仓安全库存覆盖 72 小时窗口。","cost":"+$28K","speed":"24 小时"}]}'
  ),
  (
    'HE-2026-0508-02',
    NULL,
    '红海-苏伊士通行压力升高',
    '红海通行效率下降，苏伊士北向船队排队增加。当前未形成全面中断，但欧洲到港时间存在明显波动。',
    '2026-05-08 14:25:00',
    (SELECT id FROM media_data_source_dict WHERE source_code = 'OMNIRISK_SIGNAL' LIMIT 1),
    NULL,
    NULL,
    '{"region":"中东 / 欧非中东","level":"中危","status":"观察升级","impact":"9 条航线 / 17 个订单","owner":"欧非中东运营组","probability":68,"affectedNodes":13,"eta":"48 小时","image":"https://images.unsplash.com/photo-1544411047-c49158422e3b?auto=format&fit=crop&w=1600&q=82","signals":["通行效率 -18%","船队排队增长","中转保险报价波动","欧洲仓补货窗口收窄"],"timeline":[{"time":"12:05","title":"航道数据异常","desc":"船队平均等待时长超过 24 小时均值。"},{"time":"13:30","title":"保险报价更新","desc":"部分承运商上调附加费。"},{"time":"14:25","title":"事件进入观察升级","desc":"系统建议锁定备用舱位。"}],"recommendations":[{"title":"锁定备用舱位","desc":"提前锁定地中海备选港口舱位，避免二次排队。","cost":"+$32K","speed":"24 小时"},{"title":"客户到港窗口重排","desc":"对欧洲客户承诺时间进行分级调整。","cost":"$0","speed":"6 小时"}]}'
  ),
  (
    'HE-2026-0508-03',
    NULL,
    '越南制造集群关键部件延迟',
    '关键零部件交付延迟开始影响排产节奏，目前风险可控，但需要供应商更新到货承诺并准备替代料清单。',
    '2026-05-08 10:12:00',
    (SELECT id FROM media_data_source_dict WHERE source_code = 'OMNIRISK_SIGNAL' LIMIT 1),
    NULL,
    NULL,
    '{"region":"东南亚","level":"关注","status":"待确认","impact":"6 家供应商 / 21 个订单","owner":"供应商协同组","probability":54,"affectedNodes":9,"eta":"36 小时","image":"https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1600&q=82","signals":["到货晚点 12 小时","替代料认证未完成","排产缓冲剩余 2 天","供应商响应延迟"],"timeline":[{"time":"09:10","title":"供应商回执延迟","desc":"两家供应商未在 SLA 内确认交期。"},{"time":"09:42","title":"排产缓冲下降","desc":"关键产线库存覆盖天数降至 2 天。"},{"time":"10:12","title":"进入关注列表","desc":"系统建议发起供应商协同确认。"}],"recommendations":[{"title":"供应商协同确认","desc":"要求供应商在 4 小时内更新交付承诺。","cost":"$0","speed":"4 小时"},{"title":"替代料预审","desc":"提前启动替代料质量与合规校验。","cost":"+$8K","speed":"18 小时"}]}'
  )
ON DUPLICATE KEY UPDATE
  event_title = VALUES(event_title),
  event_description = VALUES(event_description),
  occur_time = VALUES(occur_time),
  source_id = VALUES(source_id),
  remark = VALUES(remark);

DELETE FROM event_geo_relation
WHERE event_main_id IN (
  SELECT id FROM event_main WHERE event_id IN ('HE-2026-0508-01', 'HE-2026-0508-02', 'HE-2026-0508-03')
);

INSERT IGNORE INTO event_geo_relation (event_main_id, locode_point_id, relation_type_code, remark)
VALUES
  ((SELECT id FROM event_main WHERE event_id = 'HE-2026-0508-01' LIMIT 1), (SELECT id FROM locode_point_dict WHERE locode_code = 'CNSZX' LIMIT 1), '发生地', '南海及华南出海口'),
  ((SELECT id FROM event_main WHERE event_id = 'HE-2026-0508-02' LIMIT 1), (SELECT id FROM locode_point_dict WHERE locode_code = 'EGSUZ' LIMIT 1), '发生地', '苏伊士通行压力'),
  ((SELECT id FROM event_main WHERE event_id = 'HE-2026-0508-03' LIMIT 1), (SELECT id FROM locode_point_dict WHERE locode_code = 'VNSGN' LIMIT 1), '发生地', '越南制造集群');

DELETE FROM event_risk_relation
WHERE event_main_id IN (
  SELECT id FROM event_main WHERE event_id IN ('HE-2026-0508-01', 'HE-2026-0508-02', 'HE-2026-0508-03')
);

INSERT IGNORE INTO event_risk_relation (event_main_id, tier2_risk_type_id, remark)
VALUES
  ((SELECT id FROM event_main WHERE event_id = 'HE-2026-0508-01' LIMIT 1), (SELECT id FROM risk_tier2_type_dict WHERE risk_tier2_type_code = 'PORT_CONGESTION' LIMIT 1), '高危热点事件'),
  ((SELECT id FROM event_main WHERE event_id = 'HE-2026-0508-02' LIMIT 1), (SELECT id FROM risk_tier2_type_dict WHERE risk_tier2_type_code = 'CANAL_PRESSURE' LIMIT 1), '中危热点事件'),
  ((SELECT id FROM event_main WHERE event_id = 'HE-2026-0508-03' LIMIT 1), (SELECT id FROM risk_tier2_type_dict WHERE risk_tier2_type_code = 'SUPPLIER_DELAY' LIMIT 1), '关注热点事件');

INSERT IGNORE INTO schema_migrations (revision)
VALUES ('20260508_0002_seed_hotspot_events');
