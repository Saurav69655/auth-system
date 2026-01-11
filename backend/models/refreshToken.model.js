const db = require("../config/db");
class RefreshToken {
  static async create(userId, token, expiresAt) {
    return db.query(
      "INSERT INTO refresh_tokens (user_id, token, expires_at) VALUES (?, ?, ?)",
      [userId, token, expiresAt]
    );
  }

  static async find(token) {
    const [rows] = await db.query(
      "SELECT * FROM refresh_tokens WHERE token = ?",
      [token]
    );
    return rows[0];
  }
  static async findByUser(userId) {
  const [rows] = await db.query(
    "SELECT token, expires_at FROM refresh_tokens WHERE user_id = ?",
    [userId]
  );
  return rows;
}


  static async delete(token) {
    return db.query("DELETE FROM refresh_tokens WHERE token = ?", [token]);
  }

  static async deleteByUser(userId) {
    return db.query("DELETE FROM refresh_tokens WHERE user_id = ?", [userId]);
  }
}

module.exports = RefreshToken;
