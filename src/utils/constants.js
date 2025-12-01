// ICONS (Fashion-friendly choices)
import {
  RiUserLine,
  RiShoppingBag3Line,
  RiStore2Line,
  RiHeartLine,
  RiVipCrownLine,
  RiTruckLine,
  RiExchangeDollarLine,
  RiShoppingCartLine,
  RiCoupon3Line,
  RiSettingsLine,
  RiDashboardLine,
} from "@remixicon/react";

import dayjs from "dayjs";

/* -----------------------------------------------------------
   ✔ SHOPCO PORTAL LOGIN OPTIONS (Fashion Store)
----------------------------------------------------------- */
export const portalLogin = [
  {
    id: 1,
    title: "Admin Portal",
    info: "Manage products, orders, customers and fashion collections.",
    href: "admin",
    Icon: RiVipCrownLine,
    color: "bg-purple-100 text-purple-500",
  },
  {
    id: 2,
    title: "Vendor Portal",
    info: "Upload clothing items, manage inventory, track sales.",
    href: "vendor",
    Icon: RiStore2Line,
    color: "bg-blue-100 text-blue-500",
  },
  {
    id: 3,
    title: "Customer Portal",
    info: "Track your orders, manage your wishlist and profile.",
    href: "customer",
    Icon: RiHeartLine,
    color: "bg-rose-100 text-rose-500",
  },
];

/* -----------------------------------------------------------
   ✔ SHOPCO FASHION FEATURES
----------------------------------------------------------- */
export const shopcoFeatures = [
  {
    id: 1,
    title: "Fast Delivery",
    info: "We deliver your outfits within 24–48 hours.",
    Icon: RiTruckLine,
  },
  {
    id: 2,
    title: "Secure Shopping",
    info: "Your payments are encrypted & safe.",
    Icon: RiExchangeDollarLine,
  },
  {
    id: 3,
    title: "Quality Guarantee",
    info: "Only top-quality outfits from verified stores.",
    Icon: RiShoppingBag3Line,
  },
];

/* -----------------------------------------------------------
   ✔ SHOPCO STORE STATS FOR FASHION
----------------------------------------------------------- */
export const shopcoStats = [
  { id: 1, title: "5k+", subtitle: "Fashion Brands" },
  { id: 2, title: "30k+", subtitle: "Products" },
  { id: 3, title: "120k+", subtitle: "Customers" },
  { id: 4, title: "500k+", subtitle: "Orders Completed" },
];

/* -----------------------------------------------------------
   ✔ FASHION BRANDS
----------------------------------------------------------- */
export const brands = [
  "Nike",
  "Adidas",
  "Zara",
  "H&M",
  "Pull&Bear",
  "Boohoo",
  "Urban Classics",
  "New Balance",
  "Louis Vuitton",
  "Gucci",
  "Prada",
];

/* -----------------------------------------------------------
   ✔ FASHION CATEGORIES
----------------------------------------------------------- */
export const fashionCategories = [
  "Dresses",
  "Tops",
  "Bottoms",
  "Shoes",
  "Jewelry",
  "Bags",
  "Hoodies & Sweatshirts",
  "Menswear",
  "Womenswear",
  "Kids Fashion",
  "Accessories",
];

/* -----------------------------------------------------------
   ✔ SIDEBAR LINKS (Admin / Vendor / Customer)
----------------------------------------------------------- */
export const dashboardLinks = {
  admin: [
    {
      id: "main",
      title: "Overview",
      children: [
        { id: "dashboard", name: "Dashboard", href: "/dashboard", Icon: RiDashboardLine },
        { id: "products", name: "Products", href: "/dashboard/products", Icon: RiShoppingBag3Line },
        { id: "orders", name: "Orders", href: "/dashboard/orders", Icon: RiShoppingCartLine },
        { id: "customers", name: "Customers", href: "/dashboard/customers", Icon: RiUserLine },
        { id: "coupons", name: "Coupons", href: "/dashboard/coupons", Icon: RiCoupon3Line },
      ],
    },
    {
      id: "settings",
      title: "Settings",
      children: [
        { id: "settings", name: "Settings", href: "/dashboard/settings", Icon: RiSettingsLine },
      ],
    },
  ],

  vendor: [
    {
      id: "store",
      title: "My Store",
      children: [
        { id: "products", name: "My Products", href: "/vendor/products", Icon: RiStore2Line },
        { id: "orders", name: "Store Orders", href: "/vendor/orders", Icon: RiShoppingCartLine },
        { id: "earnings", name: "Earnings", href: "/vendor/earnings", Icon: RiExchangeDollarLine },
      ],
    },
  ],

  customer: [
    {
      id: "account",
      title: "My Account",
      children: [
        { id: "orders", name: "My Orders", href: "/customer/orders", Icon: RiShoppingCartLine },
        { id: "wishlist", name: "Wishlist", href: "/customer/wishlist", Icon: RiHeartLine },
        { id: "settings", name: "Settings", href: "/customer/settings", Icon: RiSettingsLine },
      ],
    },
  ],
};

/* -----------------------------------------------------------
   ✔ ROLE BADGE COLORS (Fashion-styled)
----------------------------------------------------------- */
export const roleColors = {
  admin: "bg-purple-200 text-purple-700",
  vendor: "bg-blue-200 text-blue-700",
  customer: "bg-rose-200 text-rose-700",
};

/* -----------------------------------------------------------
   ✔ ROLE PERMISSIONS (Fashion Admin Panels)
----------------------------------------------------------- */
export const rolePermissions = {
  admin: [
    "/dashboard",
    "/dashboard/products",
    "/dashboard/orders",
    "/dashboard/customers",
    "/dashboard/coupons",
    "/dashboard/settings",
  ],
  vendor: [
    "/vendor/products",
    "/vendor/orders",
    "/vendor/earnings",
  ],
  customer: [
    "/customer/orders",
    "/customer/wishlist",
    "/customer/settings",
  ],
};

/* -----------------------------------------------------------
   ✔ TABLE COLUMNS
----------------------------------------------------------- */

export const productTableColumns = [
  { name: "PRODUCT", uid: "name" },
  { name: "PRICE", uid: "price" },
  { name: "CATEGORY", uid: "category" },
  { name: "STOCK", uid: "stock" },
  { name: "ACTION", uid: "action" },
];

export const orderTableColumns = [
  { name: "ORDER ID", uid: "orderId" },
  { name: "CUSTOMER", uid: "customer" },
  { name: "AMOUNT", uid: "amount" },
  { name: "STATUS", uid: "status" },
  { name: "ACTION", uid: "action" },
];

/* -----------------------------------------------------------
   ✔ UTILITY HELPERS
----------------------------------------------------------- */

export const headers = (accessToken) => ({
  headers: { Authorization: `Bearer ${accessToken}` },
});

export const getTimeBasedGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
};

export const formatDate = (date, format = "DD/MM/YYYY") =>
  dayjs(date).format(format);

export const formatCurrency = (amount, currency = "NGN") =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency,
  }).format(amount);
