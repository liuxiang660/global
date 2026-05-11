-- Generated from database document on 2026-05-08
USE biz_db;
SET NAMES utf8mb4;

-- Table 2: product_tier1_code_dict
CREATE TABLE IF NOT EXISTS `product_tier1_code_dict` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `tier1_code` VARCHAR(32) NOT NULL,
  `tier1_name` VARCHAR(100) NOT NULL,
  `remark` VARCHAR(255),
  `create_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `update_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_product_tier1_code_dict_tier1_code` (`tier1_code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table 3: product_tier2_code_dict
CREATE TABLE IF NOT EXISTS `product_tier2_code_dict` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `tier2_code` VARCHAR(32) NOT NULL,
  `tier2_name` VARCHAR(100) NOT NULL,
  `tier1_id` INT NOT NULL,
  `create_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `update_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_product_tier2_code_dict_tier2_code` (`tier2_code`),
  KEY `idx_product_tier2_code_dict_tier1_id` (`tier1_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table 4: product_tier3_code_dict
CREATE TABLE IF NOT EXISTS `product_tier3_code_dict` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `tier3_code` VARCHAR(32) NOT NULL,
  `tier3_name` VARCHAR(100) NOT NULL,
  `tier2_id` INT NOT NULL,
  `remark` VARCHAR(255),
  `create_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `update_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_product_tier3_code_dict_tier3_code` (`tier3_code`),
  KEY `idx_product_tier3_code_dict_tier2_id` (`tier2_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table 5: industry_chain_node_dict
CREATE TABLE IF NOT EXISTS `industry_chain_node_dict` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `node_code` VARCHAR(32) NOT NULL,
  `node_name` VARCHAR(100) NOT NULL,
  `tier3_id` INT NOT NULL,
  `remark` VARCHAR(255),
  `create_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `update_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_industry_chain_node_dict_node_code` (`node_code`),
  KEY `idx_industry_chain_node_dict_tier3_id` (`tier3_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table 6: industry_chain_node_relation
CREATE TABLE IF NOT EXISTS `industry_chain_node_relation` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `upstream_node_id` INT NOT NULL,
  `downstream_node_id` INT NOT NULL,
  `relation_type` VARCHAR(32),
  `remark` VARCHAR(255),
  `create_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `update_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_industry_chain_node_relation_upstream_node_id` (`upstream_node_id`),
  KEY `idx_industry_chain_node_relation_downstream_node_id` (`downstream_node_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table 7: attribute_dict
CREATE TABLE IF NOT EXISTS `attribute_dict` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `attribute_name` VARCHAR(100) NOT NULL,
  `attribute_source` VARCHAR(32) NOT NULL,
  `remark` VARCHAR(255),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table 8: attribute_value_dict
CREATE TABLE IF NOT EXISTS `attribute_value_dict` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `attribute_id` INT,
  `value_name` VARCHAR(100) NOT NULL,
  `remark` VARCHAR(255),
  PRIMARY KEY (`id`),
  KEY `idx_attribute_value_dict_attribute_id` (`attribute_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table 9: industry_chain_node_attribute_relation_dict
CREATE TABLE IF NOT EXISTS `industry_chain_node_attribute_relation_dict` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `node_id` INT NOT NULL,
  `attribute_id` INT NOT NULL,
  `value_id` INT NOT NULL,
  `remark` VARCHAR(255),
  PRIMARY KEY (`id`),
  KEY `idx_industry_chain_node_attribute_relation_dict_node_id` (`node_id`),
  KEY `idx_industry_chain_node_attribute_relation_dict_attribute_id` (`attribute_id`),
  KEY `idx_industry_chain_node_attribute_relation_dict_value_id` (`value_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table 10: enterprise_dict
CREATE TABLE IF NOT EXISTS `enterprise_dict` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `enterprise_code` VARCHAR(20),
  `code_type` TINYINT NOT NULL,
  `enterprise_name` VARCHAR(200) NOT NULL,
  `scale_code` VARCHAR(2),
  `control_type_code` VARCHAR(2),
  `register_date` DATE NOT NULL,
  `register_capital` DECIMAL(18,2) NOT NULL,
  `legal_representative` VARCHAR(100),
  `top_honor_level_code` VARCHAR(100),
  `top_honor_code` VARCHAR(225),
  `geo_code` VARCHAR(12),
  `is_listed` TINYINT(1) NOT NULL DEFAULT 0,
  `stock_exchange` VARCHAR(50),
  `stock_name` VARCHAR(100),
  `stock_code` VARCHAR(20),
  `tier1_id` INT,
  `tier2_id` INT,
  `tier3_id` INT,
  `tier4_id` INT,
  `created_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `update_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `remark` VARCHAR(225),
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_enterprise_dict_enterprise_code` (`enterprise_code`),
  KEY `idx_enterprise_dict_tier1_id` (`tier1_id`),
  KEY `idx_enterprise_dict_tier2_id` (`tier2_id`),
  KEY `idx_enterprise_dict_tier3_id` (`tier3_id`),
  KEY `idx_enterprise_dict_tier4_id` (`tier4_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table 11: enterprise_industry_tier1_dict
CREATE TABLE IF NOT EXISTS `enterprise_industry_tier1_dict` (
  `id` BIGINT NOT NULL AUTO_INCREMENT,
  `tier1_code` VARCHAR(1),
  `tier1_name` VARCHAR(80) NOT NULL,
  `is_active` CHAR(1) NOT NULL DEFAULT 1,
  `created_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `update_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `remark` VARCHAR(225),
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_enterprise_industry_tier1_dict_tier1_code` (`tier1_code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table 12: enterprise_industry_tier2_dict
CREATE TABLE IF NOT EXISTS `enterprise_industry_tier2_dict` (
  `id` BIGINT NOT NULL AUTO_INCREMENT,
  `tier2_code` VARCHAR(2),
  `tier2_name` VARCHAR(150) NOT NULL,
  `tier1_id` VARCHAR(1),
  `is_active` CHAR(1) NOT NULL DEFAULT 1,
  `created_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `update_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `remark` VARCHAR(225),
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_enterprise_industry_tier2_dict_tier2_code` (`tier2_code`),
  KEY `idx_enterprise_industry_tier2_dict_tier1_id` (`tier1_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table 13: enterprise_industry_tier3_dict
CREATE TABLE IF NOT EXISTS `enterprise_industry_tier3_dict` (
  `id` BIGINT NOT NULL AUTO_INCREMENT,
  `tier3_code` VARCHAR(3),
  `tier3_name` VARCHAR(150) NOT NULL,
  `tier2_id` VARCHAR(2),
  `is_active` CHAR(1) NOT NULL DEFAULT 1,
  `created_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `update_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `remark` VARCHAR(225),
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_enterprise_industry_tier3_dict_tier3_code` (`tier3_code`),
  KEY `idx_enterprise_industry_tier3_dict_tier2_id` (`tier2_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table 14: enterprise_industry_tier4_dict
CREATE TABLE IF NOT EXISTS `enterprise_industry_tier4_dict` (
  `id` BIGINT NOT NULL AUTO_INCREMENT,
  `tier4_code` VARCHAR(4),
  `tier4_name` VARCHAR(200) NOT NULL,
  `tier3_id` VARCHAR(3),
  `is_active` CHAR(1) NOT NULL DEFAULT 1,
  `created_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `update_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `remark` VARCHAR(225),
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_enterprise_industry_tier4_dict_tier4_code` (`tier4_code`),
  KEY `idx_enterprise_industry_tier4_dict_tier3_id` (`tier3_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table 15: supplychain_tier1_dict
CREATE TABLE IF NOT EXISTS `supplychain_tier1_dict` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `tier1_code` VARCHAR(20) NOT NULL,
  `tier1_name` VARCHAR(50) NOT NULL,
  `tier1_name_en` VARCHAR(50) NOT NULL,
  `sequence_no` INT NOT NULL,
  `standard_input` VARCHAR(500),
  `standard_output` VARCHAR(500),
  `status` TINYINT(1) DEFAULT 1,
  `create_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `update_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `remark` VARCHAR(225),
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_supplychain_tier1_dict_sequence_no` (`sequence_no`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table 16: supplychain_tier2_dict
CREATE TABLE IF NOT EXISTS `supplychain_tier2_dict` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `tier2_code` VARCHAR(30),
  `tier1_id` VARCHAR(20),
  `tier2_name` VARCHAR(100) NOT NULL,
  `tier2_name_en` VARCHAR(100),
  `sequence_no` INT NOT NULL,
  `input_spec` VARCHAR(500),
  `output_spec` VARCHAR(500),
  `key_activities` VARCHAR(500),
  `trigger_condition` VARCHAR(200),
  `status` TINYINT(1) DEFAULT 1,
  `create_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `update_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `remark` VARCHAR(225),
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_supplychain_tier2_dict_sequence_no` (`sequence_no`),
  KEY `idx_supplychain_tier2_dict_tier1_id` (`tier1_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table 17: media_data_source_dict
CREATE TABLE IF NOT EXISTS `media_data_source_dict` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `source_code` VARCHAR(32) NOT NULL,
  `source_name` VARCHAR(100) NOT NULL,
  `tier_id` INT NOT NULL,
  `role_id` INT NOT NULL,
  `coverage_id` INT NOT NULL,
  `channel_id` INT NOT NULL,
  `ownership_id` INT NOT NULL,
  `url` VARCHAR(255),
  `remark` VARCHAR(255),
  `create_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `update_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_media_data_source_dict_source_code` (`source_code`),
  KEY `idx_media_data_source_dict_tier_id` (`tier_id`),
  KEY `idx_media_data_source_dict_role_id` (`role_id`),
  KEY `idx_media_data_source_dict_coverage_id` (`coverage_id`),
  KEY `idx_media_data_source_dict_channel_id` (`channel_id`),
  KEY `idx_media_data_source_dict_ownership_id` (`ownership_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table 18: media_tier_code_dict
CREATE TABLE IF NOT EXISTS `media_tier_code_dict` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `tier_code` VARCHAR(32) NOT NULL,
  `tier_name` VARCHAR(100) NOT NULL,
  `remark` VARCHAR(255),
  `create_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `update_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_media_tier_code_dict_tier_code` (`tier_code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table 19: media_role_code_dict
CREATE TABLE IF NOT EXISTS `media_role_code_dict` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `role_code` VARCHAR(32) NOT NULL,
  `role_name` VARCHAR(100) NOT NULL,
  `remark` VARCHAR(255),
  `create_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `update_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_media_role_code_dict_role_code` (`role_code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table 20: media_coverage_code_dict
CREATE TABLE IF NOT EXISTS `media_coverage_code_dict` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `coverage_code` VARCHAR(32) NOT NULL,
  `coverage_name` VARCHAR(100) NOT NULL,
  `remark` VARCHAR(255),
  `create_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `update_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_media_coverage_code_dict_coverage_code` (`coverage_code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table 21: media_channel_code_dict
CREATE TABLE IF NOT EXISTS `media_channel_code_dict` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `channel_code` VARCHAR(32) NOT NULL,
  `channel_name` VARCHAR(100) NOT NULL,
  `remark` VARCHAR(255),
  `create_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `update_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_media_channel_code_dict_channel_code` (`channel_code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table 22: media_ownership_code_dict
CREATE TABLE IF NOT EXISTS `media_ownership_code_dict` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `ownership_code` VARCHAR(32) NOT NULL,
  `ownership_name` VARCHAR(100) NOT NULL,
  `remark` VARCHAR(255),
  `create_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `update_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_media_ownership_code_dict_ownership_code` (`ownership_code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table 23: media_data_source_access
CREATE TABLE IF NOT EXISTS `media_data_source_access` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `source_id` INT NOT NULL,
  `access_l2_id` INT NOT NULL,
  `auth_status` VARCHAR(32) NOT NULL,
  `is_purchased` TINYINT NOT NULL,
  `auth_start_time` DATETIME,
  `auth_end_time` DATETIME,
  `access_account` VARCHAR(100),
  `access_password` VARCHAR(255),
  `remark` VARCHAR(255),
  `create_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `update_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_media_data_source_access_source_id` (`source_id`),
  KEY `idx_media_data_source_access_access_l2_id` (`access_l2_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table 24: media_access_11_code_dict
CREATE TABLE IF NOT EXISTS `media_access_11_code_dict` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `access_l1_code` VARCHAR(32) NOT NULL,
  `access_l1_name` VARCHAR(100) NOT NULL,
  `remark` VARCHAR(255),
  `create_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `update_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_media_access_11_code_dict_access_l1_code` (`access_l1_code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table 25: media_access_12_code_dict
CREATE TABLE IF NOT EXISTS `media_access_12_code_dict` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `access_l1_id` INT NOT NULL,
  `access_l2_code` VARCHAR(32) NOT NULL,
  `access_l2_name` VARCHAR(100) NOT NULL,
  `remark` VARCHAR(255),
  `create_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `update_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_media_access_12_code_dict_access_l2_code` (`access_l2_code`),
  KEY `idx_media_access_12_code_dict_access_l1_id` (`access_l1_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table 26: media_text_category_dict
CREATE TABLE IF NOT EXISTS `media_text_category_dict` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `category_code` VARCHAR(32) NOT NULL,
  `category_name` VARCHAR(50) NOT NULL,
  `domain_focus_l2_id` INT NOT NULL,
  `content_type_id` INT NOT NULL,
  `factuality_id` INT NOT NULL,
  `polarity_id` INT NOT NULL,
  `emotion_id` INT NOT NULL,
  `remark` VARCHAR(255),
  `create_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `update_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_media_text_category_dict_category_code` (`category_code`),
  KEY `idx_media_text_category_dict_domain_focus_l2_id` (`domain_focus_l2_id`),
  KEY `idx_media_text_category_dict_content_type_id` (`content_type_id`),
  KEY `idx_media_text_category_dict_factuality_id` (`factuality_id`),
  KEY `idx_media_text_category_dict_polarity_id` (`polarity_id`),
  KEY `idx_media_text_category_dict_emotion_id` (`emotion_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table 27: media_domain_focus_11_code_dict
CREATE TABLE IF NOT EXISTS `media_domain_focus_11_code_dict` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `domain_focus_l1_code` VARCHAR(32) NOT NULL,
  `domain_focus_l1_name` VARCHAR(50) NOT NULL,
  `remark` VARCHAR(255),
  `create_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `update_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_media_domain_focus_11_code_dict_domain_focus_l1_code` (`domain_focus_l1_code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table 28: media_domain_focus_12_code_dict
CREATE TABLE IF NOT EXISTS `media_domain_focus_12_code_dict` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `domain_focus_l1_id` INT NOT NULL,
  `domain_focus_l2_code` VARCHAR(32) NOT NULL,
  `domain_focus_l2_name` VARCHAR(50) NOT NULL,
  `domain_focus_l2_desc` VARCHAR(255),
  `keywords_example` VARCHAR(255),
  `remark` VARCHAR(255),
  `create_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `update_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_media_domain_focus_12_code_dict_domain_focus_l2_code` (`domain_focus_l2_code`),
  KEY `idx_media_domain_focus_12_code_dict_domain_focus_l1_id` (`domain_focus_l1_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table 29: media_text_content_type_code_dict
CREATE TABLE IF NOT EXISTS `media_text_content_type_code_dict` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `content_type_code` VARCHAR(32) NOT NULL,
  `content_type_name` VARCHAR(100) NOT NULL,
  `definition` VARCHAR(255),
  `include_rule` VARCHAR(255),
  `exclude_rule` VARCHAR(255),
  `decision_method` VARCHAR(255),
  `priority_rule` VARCHAR(255),
  `remark` VARCHAR(255),
  `create_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `update_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_media_text_content_type_code_dict_content_type_code` (`content_type_code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table 30: media_factuality_code_dict
CREATE TABLE IF NOT EXISTS `media_factuality_code_dict` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `factuality_code` VARCHAR(32) NOT NULL,
  `factuality_name` VARCHAR(50) NOT NULL,
  `definition` VARCHAR(255),
  `typical_clues` VARCHAR(255),
  `usage_suggestion` VARCHAR(255),
  `remark` VARCHAR(255),
  `create_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `update_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_media_factuality_code_dict_factuality_code` (`factuality_code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table 31: media_polarity_code_dict
CREATE TABLE IF NOT EXISTS `media_polarity_code_dict` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `polarity_code` VARCHAR(32) NOT NULL,
  `polarity_name` VARCHAR(50) NOT NULL,
  `definition` VARCHAR(255),
  `decision_rule` VARCHAR(255),
  `remark` VARCHAR(255),
  `create_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `update_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_media_polarity_code_dict_polarity_code` (`polarity_code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table 32: media_emotion_code_dict
CREATE TABLE IF NOT EXISTS `media_emotion_code_dict` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `emotion_code` VARCHAR(32) NOT NULL,
  `emotion_name` VARCHAR(50) NOT NULL,
  `definition` VARCHAR(255),
  `common_triggers` VARCHAR(255),
  `remark` VARCHAR(255),
  `create_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `update_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_media_emotion_code_dict_emotion_code` (`emotion_code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table 33: un_region_dict
CREATE TABLE IF NOT EXISTS `un_region_dict` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `region_code` VARCHAR(16) NOT NULL,
  `region_name` VARCHAR(100) NOT NULL,
  `remark` VARCHAR(255),
  `create_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `update_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_un_region_dict_region_code` (`region_code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table 34: un_subregion_dict
CREATE TABLE IF NOT EXISTS `un_subregion_dict` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `region_id` INT NOT NULL,
  `subregion_code` VARCHAR(16) NOT NULL,
  `subregion_name` VARCHAR(100) NOT NULL,
  `remark` VARCHAR(255),
  `create_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `update_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_un_subregion_dict_subregion_code` (`subregion_code`),
  KEY `idx_un_subregion_dict_region_id` (`region_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table 35: country_code_dict
CREATE TABLE IF NOT EXISTS `country_code_dict` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `subregion_id` INT NOT NULL,
  `iso2_code` VARCHAR(8) NOT NULL,
  `iso3_code` VARCHAR(8) NOT NULL,
  `m49_code` INT NOT NULL,
  `country_name` VARCHAR(64) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_country_code_dict_iso2_code` (`iso2_code`),
  UNIQUE KEY `uk_country_code_dict_iso3_code` (`iso3_code`),
  UNIQUE KEY `uk_country_code_dict_m49_code` (`m49_code`),
  KEY `idx_country_code_dict_subregion_id` (`subregion_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table 36: locode_point_dict
CREATE TABLE IF NOT EXISTS `locode_point_dict` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `country_id` INT NOT NULL,
  `locode_country` VARCHAR(8) NOT NULL,
  `locode_place` VARCHAR(8) NOT NULL,
  `locode_code` VARCHAR(16) NOT NULL,
  `longitude` FLOAT,
  `latitude` FLOAT,
  `port` TINYINT(1),
  `rail` TINYINT(1),
  `road` TINYINT(1),
  `airport` TINYINT(1),
  `postal` TINYINT(1),
  `inland_waterway` TINYINT(1),
  `terminal` TINYINT(1),
  `fixed_transport` TINYINT(1),
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_locode_point_dict_locode_code` (`locode_code`),
  KEY `idx_locode_point_dict_country_id` (`country_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table 37: transport_route_dict
CREATE TABLE IF NOT EXISTS `transport_route_dict` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `route_code` VARCHAR(32) NOT NULL,
  `route_name` VARCHAR(100) NOT NULL,
  `start_point_id` INT NOT NULL,
  `end_point_id` INT NOT NULL,
  `transport_type_id` INT NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_transport_route_dict_route_code` (`route_code`),
  KEY `idx_transport_route_dict_start_point_id` (`start_point_id`),
  KEY `idx_transport_route_dict_end_point_id` (`end_point_id`),
  KEY `idx_transport_route_dict_transport_type_id` (`transport_type_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table 38: transport_type_dict
CREATE TABLE IF NOT EXISTS `transport_type_dict` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `transport_type_code` VARCHAR(8) NOT NULL,
  `transport_type_name` VARCHAR(32) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_transport_type_dict_transport_type_code` (`transport_type_code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table 39: country_transport_route_dict
CREATE TABLE IF NOT EXISTS `country_transport_route_dict` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `route_code` VARCHAR(32) NOT NULL,
  `start_country_id` INT NOT NULL,
  `end_country_id` INT NOT NULL,
  `transport_type_id` INT NOT NULL,
  `edge_count` INT NOT NULL,
  `weight` DECIMAL(12,4),
  `e_is_directed` TINYINT(1) NOT NULL,
  `e_is_active` TINYINT(1) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_country_transport_route_dict_route_code` (`route_code`),
  KEY `idx_country_transport_route_dict_start_country_id` (`start_country_id`),
  KEY `idx_country_transport_route_dict_end_country_id` (`end_country_id`),
  KEY `idx_country_transport_route_dict_transport_type_id` (`transport_type_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table 40: risk_tier1_type_dict
CREATE TABLE IF NOT EXISTS `risk_tier1_type_dict` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `risk_tier1_type_code` VARCHAR(16) NOT NULL,
  `risk_tier1_type_name` VARCHAR(50) NOT NULL,
  `remark` VARCHAR(255),
  `create_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `update_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_risk_tier1_type_dict_risk_tier1_type_code` (`risk_tier1_type_code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table 41: risk_tier2_type_dict
CREATE TABLE IF NOT EXISTS `risk_tier2_type_dict` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `risk_tier1_type_id` INT NOT NULL,
  `risk_tier2_type_code` VARCHAR(32) NOT NULL,
  `risk_tier2_type_name` VARCHAR(100) NOT NULL,
  `risk_level` TINYINT DEFAULT 3,
  `remark` VARCHAR(255),
  `create_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `update_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_risk_tier2_type_dict_risk_tier2_type_code` (`risk_tier2_type_code`),
  KEY `idx_risk_tier2_type_dict_risk_tier1_type_id` (`risk_tier1_type_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table 42: natural_disaster_tier1_dict
CREATE TABLE IF NOT EXISTS `natural_disaster_tier1_dict` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `tier1_code` VARCHAR(32) NOT NULL,
  `tier1_name` VARCHAR(100) NOT NULL,
  `remark` VARCHAR(255),
  `create_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `update_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_natural_disaster_tier1_dict_tier1_code` (`tier1_code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table 43: natural_disaster_tier2_dict
CREATE TABLE IF NOT EXISTS `natural_disaster_tier2_dict` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `tier2_code` VARCHAR(32) NOT NULL,
  `tier2_name` VARCHAR(100) NOT NULL,
  `tier1_id` INT NOT NULL,
  `remark` VARCHAR(255),
  `create_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `update_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_natural_disaster_tier2_dict_tier2_code` (`tier2_code`),
  KEY `idx_natural_disaster_tier2_dict_tier1_id` (`tier1_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table 44: event_main
CREATE TABLE IF NOT EXISTS `event_main` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `event_id` VARCHAR(36) NOT NULL,
  `text_category_id` INT,
  `event_title` VARCHAR(255) NOT NULL,
  `event_description` TEXT,
  `occur_time` DATETIME,
  `source_id` INT NOT NULL,
  `supplychain_tier2_id` INT,
  `domain_focus_l2_id` INT,
  `remark` VARCHAR(255),
  `create_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `update_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_event_main_event_id` (`event_id`),
  KEY `idx_event_main_event_id` (`event_id`),
  KEY `idx_event_main_text_category_id` (`text_category_id`),
  KEY `idx_event_main_source_id` (`source_id`),
  KEY `idx_event_main_supplychain_tier2_id` (`supplychain_tier2_id`),
  KEY `idx_event_main_domain_focus_l2_id` (`domain_focus_l2_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table 45: event_risk_relation
CREATE TABLE IF NOT EXISTS `event_risk_relation` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `event_main_id` INT NOT NULL,
  `tier2_risk_type_id` INT NOT NULL,
  `remark` VARCHAR(255),
  `create_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `update_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_event_risk_relation_event_main_id` (`event_main_id`),
  KEY `idx_event_risk_relation_tier2_risk_type_id` (`tier2_risk_type_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table 46: event_product_relation
CREATE TABLE IF NOT EXISTS `event_product_relation` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `event_main_id` INT NOT NULL,
  `product_tier3_id` INT NOT NULL,
  `relation_type_code` VARCHAR(16),
  `remark` VARCHAR(255),
  `create_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `update_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_event_product_relation_event_main_id` (`event_main_id`),
  KEY `idx_event_product_relation_product_tier3_id` (`product_tier3_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table 47: event_enterprise_relation
CREATE TABLE IF NOT EXISTS `event_enterprise_relation` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `event_main_id` INT NOT NULL,
  `enterprise_id` INT NOT NULL,
  `relation_type_code` VARCHAR(16),
  `remark` VARCHAR(255),
  `create_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `update_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_event_enterprise_relation_event_main_id` (`event_main_id`),
  KEY `idx_event_enterprise_relation_enterprise_id` (`enterprise_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table 48: event_geo_relation
CREATE TABLE IF NOT EXISTS `event_geo_relation` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `event_main_id` INT NOT NULL,
  `locode_point_id` INT,
  `relation_type_code` VARCHAR(16),
  `remark` VARCHAR(255),
  `create_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `update_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_event_geo_relation_event_main_id` (`event_main_id`),
  KEY `idx_event_geo_relation_locode_point_id` (`locode_point_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO schema_migrations (revision) VALUES ('20260508_0001_create_document_business_tables');
