// src/store/authUtils.js
export const AUTH_STORAGE_KEY = "auth_event";
export function broadcastAuthEvent(type, payload = {}) {
  localStorage.setItem(
    AUTH_STORAGE_KEY,
    JSON.stringify({ type, payload, ts: Date.now() })
  );
  localStorage.removeItem(AUTH_STORAGE_KEY);
}

// CHECK VERIFIED STATUS
export function isVerified(user) {
   return user?.isVerified === true;
}
// CHECK ROLE PERMISSION
export function hasRole(user, allowedRoles = []) {
  if (!user?.role) return false;
  return allowedRoles.includes(user.role.toLowerCase());
}
