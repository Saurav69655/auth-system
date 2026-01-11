const pool = require("../config/db");

class User {
    static async findByEmail(email) {
        const [rows] = await pool.query("SELECT * FROM users WHERE email = ?", [email]);
        return rows[0];
    }
    static async findById(id) {
    const [rows] = await pool.query(
    "SELECT id, email, created_at FROM users WHERE id = ?",
    [id]
  );
  return rows[0];
}


    static async create(email, hash) {
        await pool.query("INSERT INTO users (email, password_hash) VALUES (?, ?)", [email, hash]);
    }
}

module.exports = User;
