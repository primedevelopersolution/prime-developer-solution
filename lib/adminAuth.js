import crypto from "crypto";
import fs from "fs";
import path from "path";

const CONFIG_PATH = path.join(process.cwd(), "data", "adminConfig.json");
const COOKIE_NAME = "pds_admin_session";
const SESSION_SECRET = process.env.ADMIN_SESSION_SECRET || "pds_super_secret_blog_admin_jwt_salt_2026";
const SESSION_DURATION_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

/**
 * Hash a password using SHA-256 with a salt.
 */
export function hashPassword(password, salt = "pds_salt_key_9322577858") {
  return crypto.createHmac("sha256", salt).update(password).digest("hex");
}

/**
 * Ensure adminConfig.json exists.
 */
function ensureConfigExists() {
  try {
    const dir = path.dirname(CONFIG_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    if (!fs.existsSync(CONFIG_PATH)) {
      const defaultConfig = {
        username: process.env.ADMIN_USERNAME || "admin",
        passwordHash: hashPassword(process.env.ADMIN_PASSWORD || "admin123"),
        displayName: "Administrator",
        email: "primedevelopersolution@gmail.com",
        updatedAt: new Date().toISOString(),
      };
      fs.writeFileSync(CONFIG_PATH, JSON.stringify(defaultConfig, null, 2), "utf8");
      return defaultConfig;
    }
  } catch {
    // Read-only filesystem in serverless environments (e.g. Vercel)
  }
}

/**
 * Get current admin configuration.
 */
export function getAdminConfig() {
  ensureConfigExists();
  // Check if a modified version exists in /tmp
  const tmpConfig = path.join("/tmp", "adminConfig.json");
  try {
    if (fs.existsSync(tmpConfig)) {
      const tmpData = fs.readFileSync(tmpConfig, "utf8");
      return JSON.parse(tmpData);
    }
  } catch {}

  try {
    const data = fs.readFileSync(CONFIG_PATH, "utf8");
    return JSON.parse(data);
  } catch {
    return {
      username: process.env.ADMIN_USERNAME || "admin",
      passwordHash: hashPassword(process.env.ADMIN_PASSWORD || "admin123"),
      displayName: "Administrator",
      email: "primedevelopersolution@gmail.com",
    };
  }
}

/**
 * Update admin configuration (e.g. change username/password).
 */
export function updateAdminConfig(updates) {
  const current = getAdminConfig();
  const nextConfig = {
    ...current,
    ...updates,
    updatedAt: new Date().toISOString(),
  };

  try {
    fs.writeFileSync(CONFIG_PATH, JSON.stringify(nextConfig, null, 2), "utf8");
  } catch {
    // Fallback for Vercel /tmp
    try {
      const tmpConfig = path.join("/tmp", "adminConfig.json");
      fs.writeFileSync(tmpConfig, JSON.stringify(nextConfig, null, 2), "utf8");
    } catch {}
  }
  return nextConfig;
}

/**
 * Verify credentials against stored admin config or environment variables.
 */
export function verifyCredentials(username, password) {
  const config = getAdminConfig();
  if (username !== config.username) {
    return false;
  }
  const computedHash = hashPassword(password);
  return computedHash === config.passwordHash;
}

/**
 * Create a signed session token.
 */
export function createSessionToken(username) {
  const payload = {
    username,
    iat: Date.now(),
    exp: Date.now() + SESSION_DURATION_MS,
  };

  const payloadBase64 = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = crypto
    .createHmac("sha256", SESSION_SECRET)
    .update(payloadBase64)
    .digest("base64url");

  return `${payloadBase64}.${signature}`;
}

/**
 * Verify a signed session token.
 */
export function verifySessionToken(token) {
  if (!token || typeof token !== "string") return null;

  const parts = token.split(".");
  if (parts.length !== 2) return null;

  const [payloadBase64, signature] = parts;
  const expectedSignature = crypto
    .createHmac("sha256", SESSION_SECRET)
    .update(payloadBase64)
    .digest("base64url");

  if (signature !== expectedSignature) return null;

  try {
    const payload = JSON.parse(Buffer.from(payloadBase64, "base64url").toString("utf8"));
    if (Date.now() > payload.exp) return null;
    return payload;
  } catch {
    return null;
  }
}

/**
 * Check if the request / cookies have a valid admin session.
 * Works both with request headers or Next.js cookies().
 */
export async function getAdminSession(request = null) {
  let token = null;

  if (request) {
    // 1. Check Authorization Bearer header
    const authHeader = request.headers.get("authorization");
    if (authHeader && authHeader.startsWith("Bearer ")) {
      token = authHeader.substring(7);
    }
    // 2. Check Cookie header
    if (!token) {
      const cookieHeader = request.headers.get("cookie");
      if (cookieHeader) {
        const match = cookieHeader.match(new RegExp(`(?:^|; )${COOKIE_NAME}=([^;]*)`));
        if (match) {
          token = decodeURIComponent(match[1]);
        }
      }
    }
  }

  // 3. Fallback to Next.js cookies()
  if (!token) {
    try {
      const { cookies } = await import("next/headers");
      const cookieStore = await cookies();
      const sessionCookie = cookieStore.get(COOKIE_NAME);
      if (sessionCookie) {
        token = sessionCookie.value;
      }
    } catch {
      // In non-server-action or CLI context, cookies() might not be available
    }
  }

  return verifySessionToken(token);
}

export { COOKIE_NAME, SESSION_DURATION_MS };
