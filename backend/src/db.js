const mysql = require("mysql2/promise");

const pool = mysql.createPool({
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || "appuser",
    password: process.env.DB_PASSWORD || "app123",
    database: process.env.DB_NAME || "studentdb",
    waitForConnections: true,
    connectionLimit: 10
});

module.exports = pool;
