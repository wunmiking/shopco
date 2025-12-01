# src/store/auth

This folder contains the Auth context and provider used across the app.

Files:
- index.js           -> exports AuthContext and useAuth hook
- AuthProvider.jsx   -> main provider wired to react-query and api
- authUtils.js       -> small helpers (isVerified, hasRole)

How to use:
- Wrap your app with QueryClientProvider and AuthProvider (AuthProvider depends on react-query).
- Use `import { useAuth } from "@/store"` to access auth state and actions.

Notes:
- Token refresh is handled by axios interceptor (POST /auth/refresh) in src/api/axios.js.
- This provider expects API wrappers in src/api/authApi.js (getAuthenticatedUser, refreshAccessToken, logout).
