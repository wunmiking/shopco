// src/config/sidebarConfig.js
import {
  RiDashboardLine,
  RiShirtLine,
  RiStore2Line,
  RiShoppingBag3Line,
  RiUserLine,
  RiGroupLine,
  RiSettingsLine,
  RiBarChart2Line,
} from "@remixicon/react";

export const adminSidebar = [
  {
    id: "dashboard",
    name: "Dashboard",
    href: "/admin",
    Icon: RiDashboardLine,
  },
  {
    id: "products",
    name: "Products",
    href: "/admin/products",
    Icon: RiShirtLine,
  },
  {
    id: "orders",
    name: "Orders",
    href: "/admin/orders",
    Icon: RiShoppingBag3Line,
  },
  {
    id: "inventory",
    name: "Inventory",
    href: "/admin/inventory",
    Icon: RiStore2Line,
  },
  {
    id: "users",
    name: "Customers",
    href: "/admin/customers",
    Icon: RiUserLine,
  },
  {
    id: "vendors",
    name: "Vendors",
    href: "/admin/vendors",
    Icon: RiGroupLine,
  },
  {
    id: "analytics",
    name: "Sales Analytics",
    href: "/admin/analytics",
    Icon: RiBarChart2Line,
  },
  {
    id: "settings",
    name: "Settings",
    href: "/admin/settings",
    Icon: RiSettingsLine,
  },
];
