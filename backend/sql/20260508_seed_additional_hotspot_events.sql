USE biz_db;
SET NAMES utf8mb4;

ALTER TABLE event_main MODIFY COLUMN remark LONGTEXT NULL;

INSERT IGNORE INTO risk_tier1_type_dict (risk_tier1_type_code, risk_tier1_type_name, remark)
VALUES
  ('POLICY', '政策合规风险', '前台监测预警使用'),
  ('NATURAL', '自然灾害风险', '前台监测预警使用'),
  ('OPERATIONS', '运营设施风险', '前台监测预警使用');

UPDATE risk_tier1_type_dict SET risk_tier1_type_name = '政策合规风险', remark = '前台监测预警使用' WHERE risk_tier1_type_code = 'POLICY';
UPDATE risk_tier1_type_dict SET risk_tier1_type_name = '自然灾害风险', remark = '前台监测预警使用' WHERE risk_tier1_type_code = 'NATURAL';
UPDATE risk_tier1_type_dict SET risk_tier1_type_name = '运营设施风险', remark = '前台监测预警使用' WHERE risk_tier1_type_code = 'OPERATIONS';

INSERT IGNORE INTO risk_tier2_type_dict (risk_tier1_type_id, risk_tier2_type_code, risk_tier2_type_name, risk_level, remark)
VALUES
  ((SELECT id FROM risk_tier1_type_dict WHERE risk_tier1_type_code = 'LOGISTICS' LIMIT 1), 'PORT_STRIKE', '港口罢工与作业中断', 4, '地图热点事件'),
  ((SELECT id FROM risk_tier1_type_dict WHERE risk_tier1_type_code = 'NATURAL' LIMIT 1), 'EARTHQUAKE_DISRUPTION', '地震导致设施中断', 5, '地图热点事件'),
  ((SELECT id FROM risk_tier1_type_dict WHERE risk_tier1_type_code = 'POLICY' LIMIT 1), 'EXPORT_CONTROL', '出口管制与合规变更', 4, '地图热点事件'),
  ((SELECT id FROM risk_tier1_type_dict WHERE risk_tier1_type_code = 'OPERATIONS' LIMIT 1), 'WAREHOUSE_FIRE', '仓储火灾与库存损失', 5, '地图热点事件'),
  ((SELECT id FROM risk_tier1_type_dict WHERE risk_tier1_type_code = 'LOGISTICS' LIMIT 1), 'RAIL_CONGESTION', '铁路拥堵与陆运延误', 3, '地图热点事件');

UPDATE risk_tier2_type_dict SET risk_tier2_type_name = '港口罢工与作业中断', risk_level = 4, remark = '地图热点事件' WHERE risk_tier2_type_code = 'PORT_STRIKE';
UPDATE risk_tier2_type_dict SET risk_tier2_type_name = '地震导致设施中断', risk_level = 5, remark = '地图热点事件' WHERE risk_tier2_type_code = 'EARTHQUAKE_DISRUPTION';
UPDATE risk_tier2_type_dict SET risk_tier2_type_name = '出口管制与合规变更', risk_level = 4, remark = '地图热点事件' WHERE risk_tier2_type_code = 'EXPORT_CONTROL';
UPDATE risk_tier2_type_dict SET risk_tier2_type_name = '仓储火灾与库存损失', risk_level = 5, remark = '地图热点事件' WHERE risk_tier2_type_code = 'WAREHOUSE_FIRE';
UPDATE risk_tier2_type_dict SET risk_tier2_type_name = '铁路拥堵与陆运延误', risk_level = 3, remark = '地图热点事件' WHERE risk_tier2_type_code = 'RAIL_CONGESTION';

INSERT IGNORE INTO un_region_dict (region_code, region_name, remark)
VALUES
  ('019', '美洲', 'UN M49'),
  ('150', '欧洲', 'UN M49');

UPDATE un_region_dict SET region_name = '美洲', remark = 'UN M49' WHERE region_code = '019';
UPDATE un_region_dict SET region_name = '欧洲', remark = 'UN M49' WHERE region_code = '150';

INSERT IGNORE INTO un_subregion_dict (region_id, subregion_code, subregion_name, remark)
VALUES
  ((SELECT id FROM un_region_dict WHERE region_code = '019' LIMIT 1), '021', '北美', 'UN M49'),
  ((SELECT id FROM un_region_dict WHERE region_code = '150' LIMIT 1), '155', '西欧', 'UN M49'),
  ((SELECT id FROM un_region_dict WHERE region_code = '142' LIMIT 1), '030', '东亚', 'UN M49');

UPDATE un_subregion_dict SET subregion_name = '北美', remark = 'UN M49' WHERE subregion_code = '021';
UPDATE un_subregion_dict SET subregion_name = '西欧', remark = 'UN M49' WHERE subregion_code = '155';
UPDATE un_subregion_dict SET subregion_name = '东亚', remark = 'UN M49' WHERE subregion_code = '030';

INSERT IGNORE INTO country_code_dict (subregion_id, iso2_code, iso3_code, m49_code, country_name)
VALUES
  ((SELECT id FROM un_subregion_dict WHERE subregion_code = '021' LIMIT 1), 'US', 'USA', 840, '美国'),
  ((SELECT id FROM un_subregion_dict WHERE subregion_code = '155' LIMIT 1), 'NL', 'NLD', 528, '荷兰'),
  ((SELECT id FROM un_subregion_dict WHERE subregion_code = '030' LIMIT 1), 'JP', 'JPN', 392, '日本'),
  ((SELECT id FROM un_subregion_dict WHERE subregion_code = '155' LIMIT 1), 'DE', 'DEU', 276, '德国');

UPDATE country_code_dict SET country_name = '美国' WHERE iso2_code = 'US';
UPDATE country_code_dict SET country_name = '荷兰' WHERE iso2_code = 'NL';
UPDATE country_code_dict SET country_name = '日本' WHERE iso2_code = 'JP';
UPDATE country_code_dict SET country_name = '德国' WHERE iso2_code = 'DE';

INSERT IGNORE INTO locode_point_dict (
  country_id, locode_country, locode_place, locode_code, longitude, latitude,
  port, rail, road, airport, postal, inland_waterway, terminal, fixed_transport
)
VALUES
  ((SELECT id FROM country_code_dict WHERE iso2_code = 'US' LIMIT 1), 'US', 'LAX', 'USLAX', -118.2711, 33.7383, 1, 1, 1, 1, 0, 0, 1, 0),
  ((SELECT id FROM country_code_dict WHERE iso2_code = 'NL' LIMIT 1), 'NL', 'RTM', 'NLRTM', 4.2867, 51.8850, 1, 1, 1, 0, 0, 1, 1, 0),
  ((SELECT id FROM country_code_dict WHERE iso2_code = 'JP' LIMIT 1), 'JP', 'TYO', 'JPTYO', 139.6917, 35.6895, 1, 1, 1, 1, 0, 0, 1, 0),
  ((SELECT id FROM country_code_dict WHERE iso2_code = 'DE' LIMIT 1), 'DE', 'HAM', 'DEHAM', 9.9937, 53.5511, 1, 1, 1, 0, 0, 1, 1, 0);

INSERT INTO event_main (
  event_id, text_category_id, event_title, event_description, occur_time, source_id,
  supplychain_tier2_id, domain_focus_l2_id, remark
)
VALUES
  (
    'HE-2026-0508-04',
    NULL,
    '洛杉矶港劳资谈判导致装卸效率下降',
    '美西港口劳资谈判进入关键窗口，多个码头装卸班次缩减，预计影响跨太平洋航线到港稳定性。',
    '2026-05-08 09:35:00',
    (SELECT id FROM media_data_source_dict WHERE source_code = 'OMNIRISK_SIGNAL' LIMIT 1),
    NULL,
    NULL,
    '{"region":"北美 / 美西港口群","level":"中危","status":"观察升级","impact":"11 条航线 / 28 个订单","owner":"北美物流响应组","probability":72,"affectedNodes":16,"eta":"48 小时","image":"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=82","signals":["装卸效率 -23%","泊位等待时间上升","跨太平洋船期波动","高价值货柜 18 个"],"timeline":[{"time":"08:10","title":"码头作业班次缩减","desc":"两个核心码头班次临时调整。"},{"time":"08:55","title":"船期稳定性下降","desc":"跨太平洋航线延误概率升高。"},{"time":"09:35","title":"进入热点事件","desc":"系统建议锁定替代港口和铁路转运能力。"}],"recommendations":[{"title":"美西港口分流","desc":"将部分货柜切换到长滩及西雅图备选港口。","cost":"+$52K","speed":"36 小时"},{"title":"铁路转运预留","desc":"提前预留内陆铁路转运窗口。","cost":"+$18K","speed":"24 小时"}]}'
  ),
  (
    'HE-2026-0508-05',
    NULL,
    '日本关东地震影响电子零部件仓储',
    '日本关东地区发生强震后，多处电子零部件仓储和道路节点进入安全检查，预计短期影响高精密零部件出货。',
    '2026-05-08 07:50:00',
    (SELECT id FROM media_data_source_dict WHERE source_code = 'OMNIRISK_SIGNAL' LIMIT 1),
    NULL,
    NULL,
    '{"region":"东亚 / 日本关东","level":"高危","status":"联动处置中","impact":"8 家供应商 / 31 个订单","owner":"亚太应急响应组","probability":81,"affectedNodes":19,"eta":"72 小时","image":"https://images.unsplash.com/photo-1465447142348-e9952c393450?auto=format&fit=crop&w=1600&q=82","signals":["仓储安全检查启动","道路通行效率下降","供应商出货承诺延后","电子料库存覆盖 2.5 天"],"timeline":[{"time":"06:45","title":"地震事件确认","desc":"关东地区震感明显，多地启动设施巡检。"},{"time":"07:20","title":"仓储节点异常","desc":"两个电子零部件仓储暂停出货。"},{"time":"07:50","title":"风险等级上调","desc":"系统建议启动替代库存和供应商确认流程。"}],"recommendations":[{"title":"替代库存调用","desc":"调用韩国及华东仓电子料安全库存。","cost":"+$64K","speed":"18 小时"},{"title":"供应商出货复核","desc":"要求关键供应商每 6 小时更新出货状态。","cost":"$0","speed":"6 小时"}]}'
  ),
  (
    'HE-2026-0508-06',
    NULL,
    '欧盟新增电池材料出口合规审查',
    '欧盟针对部分电池关键材料新增出口合规审查要求，可能延长欧洲供应商通关与出货周期。',
    '2026-05-08 06:20:00',
    (SELECT id FROM media_data_source_dict WHERE source_code = 'OMNIRISK_SIGNAL' LIMIT 1),
    NULL,
    NULL,
    '{"region":"欧洲 / 西欧","level":"中危","status":"政策评估中","impact":"5 家供应商 / 14 个订单","owner":"合规与采购协同组","probability":63,"affectedNodes":11,"eta":"5 天","image":"https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1600&q=82","signals":["合规审查新增","通关文件要求变更","供应商报价有效期缩短","电池材料订单 14 个"],"timeline":[{"time":"05:40","title":"政策信号捕获","desc":"欧盟发布材料出口审查更新。"},{"time":"06:05","title":"供应商清单命中","desc":"5 家西欧供应商涉及相关材料。"},{"time":"06:20","title":"进入合规评估","desc":"系统建议启动文件补齐和替代来源评估。"}],"recommendations":[{"title":"合规文件补齐","desc":"批量检查出口文件和材料声明。","cost":"+$6K","speed":"12 小时"},{"title":"替代供应询价","desc":"同步发起亚洲替代供应商询价。","cost":"$0","speed":"24 小时"}]}'
  ),
  (
    'HE-2026-0508-07',
    NULL,
    '鹿特丹仓储火灾影响欧洲分拨库存',
    '鹿特丹港周边仓储发生火灾，部分欧洲分拨库存进入隔离盘点，短期影响西欧客户补货节奏。',
    '2026-05-08 05:45:00',
    (SELECT id FROM media_data_source_dict WHERE source_code = 'OMNIRISK_SIGNAL' LIMIT 1),
    NULL,
    NULL,
    '{"region":"欧洲 / 鹿特丹","level":"高危","status":"应急处置中","impact":"1 个仓储节点 / 22 个订单","owner":"欧洲仓配响应组","probability":79,"affectedNodes":14,"eta":"96 小时","image":"https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1600&q=82","signals":["仓储节点暂停作业","库存隔离盘点","西欧补货窗口收窄","客户订单 22 个"],"timeline":[{"time":"04:55","title":"火灾事件上报","desc":"鹿特丹港周边仓储触发安全事件。"},{"time":"05:20","title":"库存冻结","desc":"受影响库区进入隔离盘点。"},{"time":"05:45","title":"触发高危告警","desc":"系统建议切换德国备用仓和客户分级通知。"}],"recommendations":[{"title":"德国备用仓切换","desc":"从汉堡备用仓调拨关键库存。","cost":"+$38K","speed":"24 小时"},{"title":"客户分级通知","desc":"按 SLA 影响等级通知重点客户。","cost":"$0","speed":"4 小时"}]}'
  ),
  (
    'HE-2026-0508-08',
    NULL,
    '德国北部铁路拥堵影响内陆转运',
    '德国北部铁路检修叠加货运排队，导致汉堡至西欧内陆段转运时效下降。',
    '2026-05-08 04:30:00',
    (SELECT id FROM media_data_source_dict WHERE source_code = 'OMNIRISK_SIGNAL' LIMIT 1),
    NULL,
    NULL,
    '{"region":"欧洲 / 德国北部","level":"关注","status":"待确认","impact":"6 条陆运线路 / 12 个订单","owner":"欧洲陆运协调组","probability":57,"affectedNodes":8,"eta":"36 小时","image":"https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1600&q=82","signals":["铁路检修窗口延长","内陆转运 ETA 上升","卡车替代报价上升","订单 12 个"],"timeline":[{"time":"03:40","title":"铁路检修信号","desc":"北部铁路检修窗口延长。"},{"time":"04:05","title":"ETA 波动","desc":"汉堡至西欧内陆转运时效下降。"},{"time":"04:30","title":"进入关注列表","desc":"系统建议评估公路替代方案。"}],"recommendations":[{"title":"公路替代评估","desc":"对高优先级订单评估短驳公路替代。","cost":"+$12K","speed":"18 小时"},{"title":"客户 ETA 更新","desc":"向受影响客户同步预计到达时间。","cost":"$0","speed":"2 小时"}]}'
  )
ON DUPLICATE KEY UPDATE
  event_title = VALUES(event_title),
  event_description = VALUES(event_description),
  occur_time = VALUES(occur_time),
  source_id = VALUES(source_id),
  remark = VALUES(remark);

DELETE FROM event_geo_relation
WHERE event_main_id IN (
  SELECT id FROM event_main WHERE event_id IN (
    'HE-2026-0508-04',
    'HE-2026-0508-05',
    'HE-2026-0508-06',
    'HE-2026-0508-07',
    'HE-2026-0508-08'
  )
);

INSERT INTO event_geo_relation (event_main_id, locode_point_id, relation_type_code, remark)
VALUES
  ((SELECT id FROM event_main WHERE event_id = 'HE-2026-0508-04' LIMIT 1), (SELECT id FROM locode_point_dict WHERE locode_code = 'USLAX' LIMIT 1), '发生地', '洛杉矶港'),
  ((SELECT id FROM event_main WHERE event_id = 'HE-2026-0508-05' LIMIT 1), (SELECT id FROM locode_point_dict WHERE locode_code = 'JPTYO' LIMIT 1), '发生地', '日本关东电子零部件仓储'),
  ((SELECT id FROM event_main WHERE event_id = 'HE-2026-0508-06' LIMIT 1), (SELECT id FROM locode_point_dict WHERE locode_code = 'NLRTM' LIMIT 1), '影响地', '西欧电池材料出口链路'),
  ((SELECT id FROM event_main WHERE event_id = 'HE-2026-0508-07' LIMIT 1), (SELECT id FROM locode_point_dict WHERE locode_code = 'NLRTM' LIMIT 1), '发生地', '鹿特丹仓储节点'),
  ((SELECT id FROM event_main WHERE event_id = 'HE-2026-0508-08' LIMIT 1), (SELECT id FROM locode_point_dict WHERE locode_code = 'DEHAM' LIMIT 1), '发生地', '德国北部铁路转运');

DELETE FROM event_risk_relation
WHERE event_main_id IN (
  SELECT id FROM event_main WHERE event_id IN (
    'HE-2026-0508-04',
    'HE-2026-0508-05',
    'HE-2026-0508-06',
    'HE-2026-0508-07',
    'HE-2026-0508-08'
  )
);

INSERT INTO event_risk_relation (event_main_id, tier2_risk_type_id, remark)
VALUES
  ((SELECT id FROM event_main WHERE event_id = 'HE-2026-0508-04' LIMIT 1), (SELECT id FROM risk_tier2_type_dict WHERE risk_tier2_type_code = 'PORT_STRIKE' LIMIT 1), '新增热点事件'),
  ((SELECT id FROM event_main WHERE event_id = 'HE-2026-0508-05' LIMIT 1), (SELECT id FROM risk_tier2_type_dict WHERE risk_tier2_type_code = 'EARTHQUAKE_DISRUPTION' LIMIT 1), '新增热点事件'),
  ((SELECT id FROM event_main WHERE event_id = 'HE-2026-0508-06' LIMIT 1), (SELECT id FROM risk_tier2_type_dict WHERE risk_tier2_type_code = 'EXPORT_CONTROL' LIMIT 1), '新增热点事件'),
  ((SELECT id FROM event_main WHERE event_id = 'HE-2026-0508-07' LIMIT 1), (SELECT id FROM risk_tier2_type_dict WHERE risk_tier2_type_code = 'WAREHOUSE_FIRE' LIMIT 1), '新增热点事件'),
  ((SELECT id FROM event_main WHERE event_id = 'HE-2026-0508-08' LIMIT 1), (SELECT id FROM risk_tier2_type_dict WHERE risk_tier2_type_code = 'RAIL_CONGESTION' LIMIT 1), '新增热点事件');

INSERT IGNORE INTO schema_migrations (revision)
VALUES ('20260508_0003_seed_additional_hotspot_events');
