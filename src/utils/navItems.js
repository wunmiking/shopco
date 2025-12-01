// src/utils/navItems.js
import {
  RiHomeLine,
  RiHeartLine,
  RiShoppingBagLine,
  RiSettings3Line,
  RiUserLine,
  RiBarChart2Line,
  RiStore2Line,
} from "@remixicon/react";

export const navItems = [
  // 🛍 Common to all users
  { name: "Overview", path: "/dashboard", icon: RiHomeLine, roles: ["admin", "customer", "vendor"] },
  { name: "Orders", path: "/dashboard/orders", icon: RiShoppingBagLine, roles: ["admin", "customer"] },
  { name: "Wishlist", path: "/dashboard/wishlist", icon: RiHeartLine, roles: ["customer"] },
  { name: "Account Settings", path: "/dashboard/account", icon: RiUserLine, roles: ["admin", "customer", "vendor"] },
  { name: "Payments", path: "/dashboard/payments", icon: RiSettings3Line, roles: ["admin", "customer"] },

  // 👑 Admin-specific links
  { name: "Analytics", path: "/dashboard/analytics", icon: RiBarChart2Line, roles: ["admin"] },
  { name: "Vendors", path: "/dashboard/vendors", icon: RiStore2Line, roles: ["admin"] },
];

export const dashboardNavItems = navItems; // For DashboardDropdownNav.jsx