const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/user.model");
const RefreshToken = require("../models/refreshToken.model");
exports.register = async (req, res) => {
    const { email, password } = req.body;

    const exists = await User.findByEmail(email);
    if (exists) return res.status(409).json({ message: "User exists" });

    const hash = await bcrypt.hash(password, 10);
    await User.create(email, hash);

    res.status(201).json({ message: "Registered" });
};

exports.login = async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findByEmail(email);
    if (!user) return res.status(401).json({ message: "Invalid credentials" });

    const match = await bcrypt.compare(password, user.password_hash);
    if (!match) return res.status(401).json({ message: "Invalid credentials" });

     const accessToken = jwt.sign(
    { userId: user.id },
    process.env.JWT_SECRET,
    { expiresIn: "10m" }
  );

  const refreshToken = jwt.sign(
    { userId: user.id },
    process.env.JWT_REFRESH_SECRET,
    { expiresIn: "7d" }
  );

  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
  await RefreshToken.create(user.id, refreshToken, expiresAt);

  res.cookie("accessToken", accessToken, {
    httpOnly: true,
    sameSite: "lax",
    secure: false,
    maxAge: 10 * 60 * 1000
  });

  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    sameSite: "lax",
    secure: false,
    maxAge: 7 * 24 * 60 * 60 * 1000
  });

  return res.json({ message: "login success" });
};




exports.profile = async (req, res) => {
  const token = req.cookies.accessToken;
  if (!token) return res.status(401).json({ message: "Unauthorized" });

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);

    // fetch user info
    const user = await User.findById(payload.userId);

    // fetch active refresh tokens (sessions)
    const sessions = await RefreshToken.findByUser(payload.userId);

    res.json({
      id: user.id,
      email: user.email,
      createdAt: user.created_at,
      sessions: sessions.map(s => ({
        token: s.token,
        expiresAt: s.expires_at
      }))
    });

  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
};



exports.refresh = async (req, res) => {
  const token = req.cookies.refreshToken;
  if (!token) return res.status(401).json({ message: "Missing refresh token" });

  const stored = await RefreshToken.find(token);
  if (!stored) return res.status(401).json({ message: "Invalid refresh token" });

  try {
    const payload = jwt.verify(token, process.env.JWT_REFRESH_SECRET);

    const accessToken = jwt.sign(
      { userId: payload.userId },
      process.env.JWT_SECRET,
      { expiresIn: "10m" }
    );

    // ⬇⬇⬇ MISSING PART — THIS SETS NEW COOKIE
    res.cookie("accessToken", accessToken, {
      httpOnly: true,
      sameSite: "lax",
      secure: false,
      maxAge: 10 * 60 * 1000
    });

    return res.json({ message: "refreshed" });

  } catch (err) {
    await RefreshToken.delete(token);
    return res.status(401).json({ message: "Expired refresh token" });
  }
};

exports.logout = async (req, res) => {
  const token = req.cookies.refreshToken;
  if (token) {
    await RefreshToken.delete(token);
  }

  res.clearCookie("accessToken");
  res.clearCookie("refreshToken");

  return res.json({ message: "logged out" });
};



