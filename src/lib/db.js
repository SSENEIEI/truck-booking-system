import mysql from 'mysql2/promise';

// Reusable pool (important for serverless on Vercel to avoid exhausting TiDB connections)
// TiDB Cloud connection string example (put in .env / Vercel env):
// DATABASE_URL="mysql://<user>:<password>@<host>:4000/truck_booking_system?ssl={\"rejectUnauthorized\":true}"
// You can append &timezone=Z to force UTC if needed.

let pool; // cached across hot reloads (Next.js dev) and lambda invocations

export function getPool() {
  if (!pool) {
    if (process.env.DATABASE_URL) {
      // If you want to tweak pool size via env, set DB_POOL_SIZE
      const connectionLimit = Number(process.env.DB_POOL_SIZE || 5); // keep small for TiDB serverless tier
      pool = mysql.createPool({
        uri: process.env.DATABASE_URL,
        waitForConnections: true,
        connectionLimit,
        queueLimit: 0
      });
    } else if (process.env.DB_HOST && process.env.DB_USERNAME) {
      const connectionLimit = Number(process.env.DB_POOL_SIZE || 5);
      pool = mysql.createPool({
        host: process.env.DB_HOST,
        port: Number(process.env.DB_PORT || 4000),
        user: process.env.DB_USERNAME,
        password: process.env.DB_PASSWORD || '',
        database: process.env.DB_DATABASE || 'truck_booking_system',
        ssl: { rejectUnauthorized: true }, // TiDB requires TLS
        timezone: 'Z',
        waitForConnections: true,
        connectionLimit,
        queueLimit: 0
      });
    } else {
      pool = mysql.createPool({
        host: 'localhost',
        user: 'root',
        password: '', // default password : 'admin1234'
        database: 'truck_booking_system',
        waitForConnections: true,
        connectionLimit: 10,
        queueLimit: 0
      });
    }
  }
  return pool;
}

// Simple query helper
export async function query(sql, params = []) {
  const [rows] = await getPool().execute(sql, params);
  return rows;
}

// Health check (can be used in an /api/health route)
export async function testConnection() {
  const conn = await getPool().getConnection();
  try {
    await conn.ping();
    return true;
  } finally {
    conn.release();
  }
}

// Backwards compatibility (if existing code expects getConnection())
// export async function getConnection() {
//   // For Vercel/TiDB deployment, it will use the DATABASE_URL environment variable.
//   // For local development, it will use the local MySQL connection details.
//   const connection = await mysql.createConnection(process.env.DATABASE_URL || {
//     host: 'localhost',
//     user: 'root',
//     password: '',
//     database: 'truck_booking_system'
//     //default password : 'admin1234'
//   });
//   return connection;
// }

// Initialize schema in TiDB / MySQL if it does not exist yet.
// Safe to call multiple times; uses IF NOT EXISTS / defensive checks.
export async function initDatabase(options = {}) {
  const { seed = false } = options; // seed inserts sample data (optional)
  const pool = getPool();

  // TiDB notes:
  // - ENGINE / ROW_FORMAT clauses are ignored, so we omit them.
  // - Collation defaults can be left; we choose utf8mb4.
  // - Foreign keys supported in recent TiDB; if cluster disallows, catch & continue.

  const statements = [
    `CREATE TABLE IF NOT EXISTS products (
       id INT PRIMARY KEY AUTO_INCREMENT,
       name VARCHAR(150) NOT NULL,
       vendor VARCHAR(150) NOT NULL,
       price DECIMAL(10,2) NOT NULL DEFAULT 0,
       grade VARCHAR(50) NOT NULL DEFAULT '',
       created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
       UNIQUE KEY unique_product_vendor (name, vendor)
     ) CHARSET=utf8mb4`,
    // locations (for dynamic location management)
    `CREATE TABLE IF NOT EXISTS locations (
       id INT PRIMARY KEY AUTO_INCREMENT,
       name VARCHAR(100) NOT NULL UNIQUE,
       created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
     ) CHARSET=utf8mb4`,
    // users
    `CREATE TABLE IF NOT EXISTS users (
       id INT PRIMARY KEY AUTO_INCREMENT,
       username VARCHAR(100) NOT NULL,
       password VARCHAR(255) NOT NULL,
       department VARCHAR(100) NOT NULL,
       created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
       UNIQUE KEY username (username)
     ) CHARSET=utf8mb4`,
    // bookings
    `CREATE TABLE IF NOT EXISTS bookings (
       id INT PRIMARY KEY AUTO_INCREMENT,
       user_id INT NOT NULL,
       product_id INT NOT NULL,
       truck_number INT NOT NULL,
       department VARCHAR(100) NOT NULL,
       percentage INT NOT NULL,
       booking_date DATE NOT NULL,
       created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
       KEY idx_booking_lookup (booking_date, product_id, truck_number),
       KEY user_id (user_id),
       KEY product_id (product_id)
     ) CHARSET=utf8mb4`,
    // Around_thetruck
    `CREATE TABLE IF NOT EXISTS Around_thetruck (
       id INT PRIMARY KEY AUTO_INCREMENT,
       product_id INT NOT NULL,
       day_of_week VARCHAR(50) NOT NULL,
       time_period VARCHAR(50) NOT NULL,
       truck_count INT NOT NULL DEFAULT 0,
       booking_date DATE NOT NULL,
       created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
       updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
       UNIQUE KEY uniq_plan (product_id, day_of_week, time_period, booking_date)
     ) CHARSET=utf8mb4`
  ];

  for (const sql of statements) {
    try {
      await pool.query(sql);
    } catch (err) {
      console.error('Schema statement failed:', sql, err.message);
      throw err; // Fail fast; remove throw to ignore
    }
  }

  // Add foreign keys separately to allow table creation even if FKs temporarily fail.
  const fkStatements = [
    `ALTER TABLE bookings ADD CONSTRAINT bookings_user_fk FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE`,
    `ALTER TABLE bookings ADD CONSTRAINT bookings_product_fk FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE`,
    `ALTER TABLE Around_thetruck ADD CONSTRAINT around_product_fk FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE`
  ];

  for (const fk of fkStatements) {
    try {
      await pool.query(fk);
    } catch (err) {
      // Ignore duplicate / existing FK errors
      if (!/Duplicate|exists|already/i.test(err.message)) {
        console.warn('FK add issue:', fk, err.message);
      }
    }
  }

  if (seed) {
    // Seed sample data only if tables empty
    await pool.query(`INSERT INTO products (id, name, vendor, price, grade) VALUES 
      (3,'ตัวอย่างสินค้า1','TEST1', 100, 'A'),
      (4,'ตัวอย่างสินค้า2','TEST2', 200, 'B'),
      (5,'ตัวอย่างสินค้า3','TEST3', 300, 'C'),
      (6,'ตัวอย่างสินค้า4','TEST4', 400, 'A'),
      (8,'ตัวอย่างสินค้า5','TEST5', 500, 'A')
      ON DUPLICATE KEY UPDATE name=VALUES(name), vendor=VALUES(vendor), price=VALUES(price), grade=VALUES(grade)`);
    // Seed locations
    await pool.query(`INSERT INTO locations (name) VALUES ('AC'),('RF'),('EMR'),('treasuryOUT')
      ON DUPLICATE KEY UPDATE name=VALUES(name)`);
    await pool.query(`INSERT INTO users (id, username, password, department) VALUES
      (2,'adminscrap','$2b$10$WO9VKbGtwvgADj9QLzTviulgjuPW8LmXaz6WoO3JGvQGNlbjpMxX6','AC')
      ON DUPLICATE KEY UPDATE department=VALUES(department)`);
    // bookings sample (subset; adjust if needed)
    await pool.query(`INSERT INTO bookings (id,user_id,product_id,truck_number,department,percentage,booking_date) VALUES
      (33,2,3,1,'AC',100,'2025-08-28'),
      (34,2,3,2,'AC',50,'2025-08-28')
      ON DUPLICATE KEY UPDATE percentage=VALUES(percentage)`);
  }

  return { ok: true };
}

// Compatibility: existing routes import getConnection; provide pooled connection.
export async function getConnection() {
  return getPool().getConnection();
}
