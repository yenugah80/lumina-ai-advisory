// Simple in-memory rate limiter
// For production, use Redis or a dedicated service

const rateLimit = new Map();

export function rateLimiter(identifier, limit = 5, windowMs = 60000) {
  const now = Date.now();
  const windowStart = now - windowMs;

  // Get existing requests for this identifier
  const requests = rateLimit.get(identifier) || [];

  // Filter to only requests within the window
  const recentRequests = requests.filter((time) => time > windowStart);

  // Check if limit exceeded
  if (recentRequests.length >= limit) {
    return {
      success: false,
      remaining: 0,
      resetIn: Math.ceil((recentRequests[0] + windowMs - now) / 1000),
    };
  }

  // Add current request
  recentRequests.push(now);
  rateLimit.set(identifier, recentRequests);

  // Clean up old entries periodically
  if (rateLimit.size > 10000) {
    for (const [key, value] of rateLimit.entries()) {
      const filtered = value.filter((time) => time > windowStart);
      if (filtered.length === 0) {
        rateLimit.delete(key);
      } else {
        rateLimit.set(key, filtered);
      }
    }
  }

  return {
    success: true,
    remaining: limit - recentRequests.length,
    resetIn: Math.ceil(windowMs / 1000),
  };
}
