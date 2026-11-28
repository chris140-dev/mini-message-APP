const crypto = require("node:crypto");

const COOKIE_NAME = "admin_session";
const MAX_AGE_MS = 1000 * 60 * 60 * 8; // logged in for 8 hours

function sign(value) {
  const secret = process.env.SESSION_SECRET;
  if (!secret) throw new Error("SESSION_SECRET is missing in .env");
  return crypto.createHmac("sha256", secret).update(value).digest("hex");
}

function createToken() {
  const expires = String(Date.now() + MAX_AGE_MS);
  return `${expires}.${sign(expires)}`;
}

function isValidToken(token) {
  if (typeof token !== "string") return false;
  const [expires, signature] = token.split(".");
  if (!expires || !signature) return false;

  const given = Buffer.from(signature);
  const expected = Buffer.from(sign(expires));
  if (given.length !== expected.length) return false;
  if (!crypto.timingSafeEqual(given, expected)) return false;

  return Number(expires) > Date.now();
}

function readCookie(req, name) {
  const header = req.headers.cookie || "";
  for (const part of header.split(";")) {
    const i = part.indexOf("=");
    if (i < 0) continue;
    if (part.slice(0, i).trim() === name) {
      return decodeURIComponent(part.slice(i + 1).trim());
    }
  }
  return null;
}

function passwordMatches(input) {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) return false;
  const a = crypto
    .createHash("sha256")
    .update(String(input ?? ""))
    .digest();
  const b = crypto.createHash("sha256").update(expected).digest();
  return crypto.timingSafeEqual(a, b);
}

function startSession(req, res) {
  res.cookie(COOKIE_NAME, createToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: req.secure,
    maxAge: MAX_AGE_MS,
  });
}

function endSession(res) {
  res.clearCookie(COOKIE_NAME);
}

function requireAdmin(req, res, next) {
  if (isValidToken(readCookie(req, COOKIE_NAME))) return next();
  res.redirect("/admin/login");
}

const attempts = new Map();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 5;

function isLockedOut(ip) {
  const entry = attempts.get(ip);
  if (!entry) return false;
  if (Date.now() > entry.resetAt) {
    attempts.delete(ip);
    return false;
  }
  return entry.count >= MAX_ATTEMPTS;
}

function recordFailure(ip) {
  const entry = attempts.get(ip);
  if (!entry || Date.now() > entry.resetAt) {
    attempts.set(ip, { count: 1, resetAt: Date.now() + WINDOW_MS });
  } else {
    entry.count += 1;
  }
}

function clearFailures(ip) {
  attempts.delete(ip);
}

module.exports = {
  requireAdmin,
  passwordMatches,
  startSession,
  endSession,
  isLockedOut,
  recordFailure,
  clearFailures,
};
