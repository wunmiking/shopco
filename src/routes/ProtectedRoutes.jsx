// src/routes/ProtectedRoutes.jsx
import { Navigate, Outlet, useLocation } from "react-router";
import { useAuth } from "@/store";
import { isVerified, hasRole } from "@/store/authUtils";

/**
 * PUBLIC ROUTES
 * - Used for pages like Sign In, Sign Up, Forgot Password
 * - Prevents authenticated users from opening them
 */
export function PublicRoutes() {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (isAuthenticated) {
    // If accessing a public page while logged in → redirect back or dashboard
    return (
      <Navigate
        to={location.state?.returnTo || "/dashboard"}
        replace
      />
    );
  }

  return <Outlet />;
}

/**
 * PRIVATE ROUTES
 * - User must be logged in
 * - Works for dashboard, account, orders, checkout, etc.
 */
export function PrivateRoutes() {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return (
      <Navigate
        to="/account/signin"
        replace
        state={{ returnTo: location.pathname }}
      />
    );
  }

  return <Outlet />;
}

/**
 * VERIFIED ROUTES
 * - Useful if ShopCo adds email verification later
 */
export function VerifiedRoutes() {
  const { user } = useAuth();
  const location = useLocation();

  if (!isVerified(user)) {
    return (
      <Navigate
        to="/verify-account"
        replace
        state={{ returnTo: location.pathname }}
      />
    );
  }

  return <Outlet />;
}


/**
 * ROLE-BASED (future-proof)
 * e.g. allowedRoles={["admin", "manager", "staff"]}
 */
export function RoleBasedRoutes({ allowedRoles = [] }) {
  const { user } = useAuth();
  const location = useLocation();

  if (!hasRole(user, allowedRoles)) {
    return (
      <Navigate
        to="/unauthorized"
        replace
        state={{ from: location.pathname }}
      />
    );
  }

  return <Outlet />;
}

/**
 * ADMIN ROUTES
 * - Only admin can access
 * - For Admin Dashboard, Product management, Analytics, etc.
 */
export function AdminOnly() {
  return <RoleBasedRoutes allowedRoles={["admin"]} />;
}
