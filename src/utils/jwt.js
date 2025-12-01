// src/utils/jwt.js
export function parseJwt(token) {
  if (!token) return null;
  try {
    const base64 = token.split(".")[1];
    const json = atob(base64);
    return JSON.parse(json);
  } catch {
    return null;
  }
}

export function getTokenExpiry(token) {
  const payload = parseJwt(token);
  if (!payload || !payload.exp) return null;
  return payload.exp * 1000;
}

export function willExpireSoon(token, offsetSeconds = 60) {
  const exp = getTokenExpiry(token);
  if (!exp) return true;
  return exp - Date.now() <= offsetSeconds * 1000;
}
