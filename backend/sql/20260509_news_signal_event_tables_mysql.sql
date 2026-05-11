CREATE TABLE IF NOT EXISTS news_signals (
  signal_id VARCHAR(64) NOT NULL PRIMARY KEY,
  source_key VARCHAR(128) NOT NULL,
  article_run_id VARCHAR(64) DEFAULT NULL,
  analysis_run_id VARCHAR(64) NOT NULL,
  article_url VARCHAR(512) NOT NULL,
  headline VARCHAR(512) DEFAULT NULL,
  published_at DATETIME DEFAULT NULL,
  risk_type VARCHAR(64) NOT NULL,
  is_supply_chain_related TINYINT(1) NOT NULL DEFAULT 0,
  is_risk_related TINYINT(1) NOT NULL DEFAULT 0,
  countries_json JSON NOT NULL DEFAULT (JSON_ARRAY()),
  products_json JSON NOT NULL DEFAULT (JSON_ARRAY()),
  sectors_json JSON NOT NULL DEFAULT (JSON_ARRAY()),
  summary TEXT DEFAULT NULL,
  llm_payload_json JSON NOT NULL,
  normalized_payload_json JSON NOT NULL,
  dedupe_key VARCHAR(128) DEFAULT NULL,
  cluster_id VARCHAR(128) DEFAULT NULL,
  model_name VARCHAR(128) DEFAULT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uk_news_signals_analysis_article (analysis_run_id, article_url),
  KEY ix_news_signals_source_key (source_key),
  KEY ix_news_signals_analysis_run_id (analysis_run_id),
  KEY ix_news_signals_risk_type (risk_type)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS signal_reviews (
  review_id VARCHAR(64) NOT NULL PRIMARY KEY,
  signal_id VARCHAR(64) NOT NULL,
  review_run_id VARCHAR(64) NOT NULL,
  decision VARCHAR(32) NOT NULL,
  confidence DECIMAL(5,4) DEFAULT NULL,
  rationale TEXT DEFAULT NULL,
  canonical_title VARCHAR(512) DEFAULT NULL,
  canonical_summary TEXT DEFAULT NULL,
  review_source VARCHAR(32) NOT NULL DEFAULT 'ai',
  model_name VARCHAR(128) DEFAULT NULL,
  review_payload_json JSON NOT NULL DEFAULT (JSON_OBJECT()),
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  profile_key VARCHAR(64) NOT NULL DEFAULT 'default_news',
  UNIQUE KEY uk_signal_reviews_signal_run (signal_id, review_run_id),
  KEY ix_signal_reviews_signal_id (signal_id),
  KEY ix_signal_reviews_review_run_id (review_run_id),
  KEY ix_signal_reviews_decision (decision),
  KEY ix_signal_reviews_profile_key (profile_key),
  CONSTRAINT fk_signal_reviews_signal
    FOREIGN KEY (signal_id) REFERENCES news_signals(signal_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS risk_events (
  event_id VARCHAR(64) NOT NULL PRIMARY KEY,
  source_key VARCHAR(128) NOT NULL,
  signal_id VARCHAR(64) NOT NULL,
  review_id VARCHAR(64) NOT NULL,
  title VARCHAR(512) NOT NULL,
  summary TEXT DEFAULT NULL,
  risk_type VARCHAR(64) NOT NULL,
  countries_json JSON NOT NULL DEFAULT (JSON_ARRAY()),
  products_json JSON NOT NULL DEFAULT (JSON_ARRAY()),
  sectors_json JSON NOT NULL DEFAULT (JSON_ARRAY()),
  published_at DATETIME DEFAULT NULL,
  source_url VARCHAR(1024) DEFAULT NULL,
  status VARCHAR(32) NOT NULL DEFAULT 'active',
  promotion_run_id VARCHAR(64) DEFAULT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  profile_key VARCHAR(64) NOT NULL DEFAULT 'default_news',
  UNIQUE KEY uk_risk_events_signal_id (signal_id),
  KEY ix_risk_events_source_key (source_key),
  KEY ix_risk_events_risk_type (risk_type),
  KEY ix_risk_events_published_at (published_at),
  KEY ix_risk_events_profile_key (profile_key),
  CONSTRAINT fk_risk_events_signal
    FOREIGN KEY (signal_id) REFERENCES news_signals(signal_id),
  CONSTRAINT fk_risk_events_review
    FOREIGN KEY (review_id) REFERENCES signal_reviews(review_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS event_revisions (
  revision_id VARCHAR(64) NOT NULL PRIMARY KEY,
  event_id VARCHAR(64) NOT NULL,
  action_type VARCHAR(64) NOT NULL,
  before_json JSON NOT NULL,
  after_json JSON NOT NULL,
  reason TEXT DEFAULT NULL,
  actor VARCHAR(128) DEFAULT NULL,
  applied TINYINT(1) NOT NULL DEFAULT 1,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  KEY ix_event_revisions_event_id (event_id),
  CONSTRAINT fk_event_revisions_event
    FOREIGN KEY (event_id) REFERENCES risk_events(event_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS pipeline_profiles (
  profile_key VARCHAR(64) NOT NULL PRIMARY KEY,
  display_name VARCHAR(128) NOT NULL,
  model_name VARCHAR(128) NOT NULL,
  review_confidence_threshold DECIMAL(5,4) NOT NULL DEFAULT 0.8500,
  review_reject_threshold DECIMAL(5,4) NOT NULL DEFAULT 0.6000,
  review_concurrency INT NOT NULL DEFAULT 4,
  review_timeout_seconds DECIMAL(8,2) NOT NULL DEFAULT 60.00,
  review_max_retries INT NOT NULL DEFAULT 3,
  max_signals INT DEFAULT NULL,
  enabled_sources_json JSON NOT NULL DEFAULT (JSON_ARRAY()),
  prompt_variant VARCHAR(64) NOT NULL DEFAULT 'default',
  is_default TINYINT(1) NOT NULL DEFAULT 0,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  KEY ix_pipeline_profiles_default (is_default)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO pipeline_profiles (
  profile_key,
  display_name,
  model_name,
  review_confidence_threshold,
  review_reject_threshold,
  review_concurrency,
  review_timeout_seconds,
  review_max_retries,
  max_signals,
  enabled_sources_json,
  prompt_variant,
  is_default
) VALUES (
  'default_news',
  'Default News Pipeline',
  'deepseek-v3.2',
  0.8500,
  0.6000,
  4,
  60.00,
  3,
  30,
  JSON_ARRAY('dw', 'france24', 'al_jazeera_english'),
  'default',
  1
)
ON DUPLICATE KEY UPDATE
  display_name = VALUES(display_name),
  model_name = VALUES(model_name),
  review_confidence_threshold = VALUES(review_confidence_threshold),
  review_reject_threshold = VALUES(review_reject_threshold),
  review_concurrency = VALUES(review_concurrency),
  review_timeout_seconds = VALUES(review_timeout_seconds),
  review_max_retries = VALUES(review_max_retries),
  max_signals = VALUES(max_signals),
  enabled_sources_json = VALUES(enabled_sources_json),
  prompt_variant = VALUES(prompt_variant),
  is_default = VALUES(is_default),
  updated_at = CURRENT_TIMESTAMP;

INSERT IGNORE INTO schema_migrations (revision)
VALUES ('20260509_0008_0010_news_signal_event_tables_mysql');
