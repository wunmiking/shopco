
import React, { useState, useEffect, useCallback, useRef } from "react";
import { getAuthenticatedUser, logoutApi, refreshAccessToken } from "@/api/authApi";
import { useQueryClient } from "@tanstack/react-query";
import { LazyLoader } from "@/components/LazyLoader";
import { getTokenExpiry, willExpireSoon } from "@/utils/jwt";
import useIdleTimer from "@/hooks/useIdleTimer";
import { broadcastAuthEvent } from "./authUtils";
import { AuthContext } from "@/store/index";

// const AuthContext = createContext(null);

// // 2️⃣ WORKING useAuth HOOK
// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (!context) throw new Error("useAuth must be used within an AuthProvider");
//   return context;
// };

export function AuthProvider({ children, idleTimeout = 30 * 60 * 1000, refreshMarginSeconds = 60 }) {
  const queryClient = useQueryClient();



  // load token and user from localStorage
  const [accessToken, setAccessToken] = useState(
    () => localStorage.getItem("accessToken") || null
  );

  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("user");
    return stored ? JSON.parse(stored) : null;
  });

  const [initializing, setInitializing] = useState(true);
  const refreshTimer = useRef(null);

    // Define handlers early so hooks can reference them
  const handleLogin = useCallback((token, userObj = null) => {
    setAccessToken(token); localStorage.setItem('accessToken', token);
    if (userObj) { setUser(userObj); localStorage.setItem('user', JSON.stringify(userObj)); }
    queryClient.invalidateQueries(); broadcastAuthEvent('login', { accessToken: token, user: userObj });
  }, [queryClient]);

  const handleLogout = useCallback(async (reason = 'manual') => {
    try { await logoutApi().catch(()=>{}); } catch { /* empty */ }
    setAccessToken(null); setUser(null); localStorage.removeItem('accessToken'); localStorage.removeItem('user');
    queryClient.clear(); broadcastAuthEvent('logout', { reason });
  }, [queryClient]);

  // idle logout
  useIdleTimer({ timeout: idleTimeout, onIdle: () => handleLogout('idle') });

  // multi-tab sync
  useEffect(() => {
    const onStorage = (e) => {
      if (!e.key) return;
      try {
        const data = JSON.parse(e.newValue);
        if (!data || !data.type) return;
        const { type, payload } = data;
        if (type === 'logout') {
          setAccessToken(null); setUser(null); queryClient.clear();
        } else if (type === 'login' || type === 'refresh') {
          if (payload.accessToken) {
            setAccessToken(payload.accessToken);
            localStorage.setItem('accessToken', payload.accessToken);
          }
          if (payload.user) { setUser(payload.user); localStorage.setItem('user', JSON.stringify(payload.user)); }
        }
      } catch {/* empty */}
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [queryClient]);

  // bootstrap: try refresh only when no token present
  useEffect(() => {
    let mounted = true;
    (async function bootstrap() {
      try {
        if (!accessToken) {
          const res = await refreshAccessToken();
          const newToken = res?.data?.data?.accessToken || res?.data?.accessToken;
          if (newToken && mounted) {
            setAccessToken(newToken); localStorage.setItem('accessToken', newToken);
            broadcastAuthEvent('refresh', { accessToken: newToken });
          }
        }
      } catch {
        setAccessToken(null); localStorage.removeItem('accessToken');
      } finally {
        if (mounted) setInitializing(false);
      }
    })();
    return () => { mounted = false; };
  }, [accessToken]); // run once

  // fetch user when token set
  useEffect(() => {
    let mounted = true;
    (async function fetchUser() {
      if (!accessToken) { setUser(null); localStorage.removeItem('user'); setInitializing(false); return; }
      try {
        const res = await getAuthenticatedUser();
        const userData = res?.data?.data || res?.data;
        if (mounted) { setUser(userData); localStorage.setItem('user', JSON.stringify(userData)); }
      } catch {
        // if fetch fails, clear auth (safe default)
        if (mounted) { setAccessToken(null); setUser(null); localStorage.removeItem('accessToken'); localStorage.removeItem('user'); queryClient.clear(); }
      } finally {
        if (mounted) setInitializing(false);
      }
    })();
    return () => { mounted = false; };
  }, [accessToken, queryClient]);


    // schedule refresh based on token expiry
  useEffect(() => {
    if (refreshTimer.current) { clearTimeout(refreshTimer.current); refreshTimer.current = null; }
    if (!accessToken) return;
    const expiry = getTokenExpiry(accessToken);
    if (!expiry) return;
    const refreshAt = expiry - refreshMarginSeconds * 1000;
    const delay = Math.max(0, refreshAt - Date.now());
    const doRefresh = async () => {
      try {
        const refresh = await refreshAccessToken();
        const newToken = refresh?.data?.data?.accessToken || refresh?.data?.accessToken; 
        if (newToken) { setAccessToken(newToken); localStorage.setItem('accessToken', newToken); broadcastAuthEvent('refresh', { accessToken: newToken }); }
      } catch { handleLogout('refreshFailed'); }
    };
    if (delay <= 0 || willExpireSoon(accessToken, refreshMarginSeconds)) {
      doRefresh();
      return;
    }
    refreshTimer.current = setTimeout(doRefresh, delay);
    return () => { if (refreshTimer.current) clearTimeout(refreshTimer.current); };
  }, [accessToken, refreshMarginSeconds, handleLogout]);

  useEffect(() => () => { if (refreshTimer.current) clearTimeout(refreshTimer.current); }, []);

   if (initializing) return <LazyLoader />;

  // below memorizes context value to avoid re-renders
  const contextValue = {
    accessToken,
    user,
    isAuthenticated: !!accessToken,
    login: handleLogin,
    logout: handleLogout,
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
}

