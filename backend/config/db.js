const mysql = require("mysql2/promise");

const pool = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "Vaishnavi@27",
    database: "auth_db"
});

module.exports = pool;
