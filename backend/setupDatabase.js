const { Pool } = require("pg");
const fs = require("fs");
const path = require("path");
require("dotenv").config();

const pool = new Pool({
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
});

const initializeDatabase = async () => {
  try {
    console.log("Starting database initialization...");

    // Read the SQL file
    const sqlPath = path.join(__dirname, "Database", "init.sql");
    const sql = fs.readFileSync(sqlPath, "utf-8");

    // Execute the SQL
    await pool.query(sql);

    console.log("✓ Database tables created successfully!");
    
    // Log the tables
    const result = await pool.query(
      `SELECT table_name FROM information_schema.tables WHERE table_schema = 'public'`
    );
    
    console.log("\nCreated tables:");
    result.rows.forEach((row) => {
      console.log(`  - ${row.table_name}`);
    });

    process.exit(0);
  } catch (err) {
    console.error("✗ Error initializing database:");
    console.error(err.message);
    process.exit(1);
  }
};

initializeDatabase();
