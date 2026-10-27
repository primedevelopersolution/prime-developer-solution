// Lightweight sliding-window rate limiter for serverless route handlers

const rateLimitMap = new Map();

/**
 * Checks if an IP has exceeded the allowed request limit.
 * @param {string} ip - Client IP address
 * @param {number} limit - Maximum allowed requests in window (default 5)
 * @param {number} windowMs - Window duration in milliseconds (default 10 minutes)
 * @returns {{ allowed: boolean, remaining: number, resetMs: number }}
 */
export function checkRateLimit(ip, limit = 5, windowMs = 10 * 60 * 1000) {
  const now = Date.now();
  const clientData = rateLimitMap.get(ip) || { count: 0, firstRequest: now };

  // Reset if window has elapsed
  if (now - clientData.firstRequest > windowMs) {
    clientData.count = 1;
    clientData.firstRequest = now;
    rateLimitMap.set(ip, clientData);
    return { allowed: true, remaining: limit - 1, resetMs: windowMs };
  }

  // Increment
  clientData.count += 1;
  rateLimitMap.set(ip, clientData);

  if (clientData.count > limit) {
    const resetMs = windowMs - (now - clientData.firstRequest);
    return { allowed: false, remaining: 0, resetMs };
  }

  return { allowed: true, remaining: limit - clientData.count, resetMs: windowMs - (now - clientData.firstRequest) };
}
