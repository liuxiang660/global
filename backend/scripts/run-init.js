import fs from 'fs/promises';
import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config({ path: new URL('../../.env', import.meta.url).pathname });

async function run() {
  const initSql = await fs.readFile(new URL('../sql/init.sql', import.meta.url), 'utf8');
  const optionalSqlFiles = [
    '../sql/20260508_database_document_tables.sql',
    '../sql/20260508_seed_hotspot_events.sql',
    '../sql/20260508_seed_additional_hotspot_events.sql',
  ];
  const conn = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '123456',
    multipleStatements: true
  });
  try {
    await conn.query(initSql);
    await conn.query(`USE ${process.env.DB_NAME || 'biz_db'}`);

    const [rows] = await conn.query(
      `SELECT COLUMN_NAME
       FROM INFORMATION_SCHEMA.COLUMNS
       WHERE TABLE_SCHEMA = ? AND TABLE_NAME = 'users'`,
      [process.env.DB_NAME || 'biz_db']
    );
    const existingColumns = new Set(rows.map((row) => row.COLUMN_NAME));
    const alterStatements = [];

    if (!existingColumns.has('phone')) {
      alterStatements.push('ADD COLUMN phone VARCHAR(20) DEFAULT NULL');
    }
    if (!existingColumns.has('role')) {
      alterStatements.push("ADD COLUMN role ENUM('admin', 'operator', 'auditor', 'user') NOT NULL DEFAULT 'user'");
    }
    if (!existingColumns.has('status')) {
      alterStatements.push("ADD COLUMN status ENUM('active', 'disabled', 'pending') NOT NULL DEFAULT 'active'");
    }
    if (!existingColumns.has('last_login_at')) {
      alterStatements.push('ADD COLUMN last_login_at TIMESTAMP NULL DEFAULT NULL');
    }
    if (!existingColumns.has('last_login_ip')) {
      alterStatements.push('ADD COLUMN last_login_ip VARCHAR(45) DEFAULT NULL');
    }
    if (!existingColumns.has('updated_at')) {
      alterStatements.push('ADD COLUMN updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP');
    }

    if (alterStatements.length) {
      await conn.query(`ALTER TABLE users ${alterStatements.join(', ')}`);
    }

    await conn.query(`
      CREATE TABLE IF NOT EXISTS user_watch_preferences (
        user_id BIGINT UNSIGNED NOT NULL PRIMARY KEY,
        focus_domains TEXT DEFAULT NULL,
        focus_products TEXT DEFAULT NULL,
        focus_companies TEXT DEFAULT NULL,
        focus_regions TEXT DEFAULT NULL,
        focus_keywords TEXT DEFAULT NULL,
        updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    `);

    for (const sqlFile of optionalSqlFiles) {
      try {
        const sql = await fs.readFile(new URL(sqlFile, import.meta.url), 'utf8');
        await conn.query(sql);
      } catch (err) {
        if (err.code === 'ENOENT') {
          continue;
        }
        throw err;
      }
    }

    console.log('Database initialized successfully');
  } catch (err) {
    console.error('Failed to run init.sql:', err.message);
    process.exit(1);
  } finally {
    await conn.end();
  }
}

run();
