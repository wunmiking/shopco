// src/routes/AppRoutes.jsx
import { createBrowserRouter, RouterProvider } from "react-router";
import { lazy, Suspense } from "react";
import { LazyLoader } from "@/components/LazyLoader";

import ErrorBoundary from "@/components/ErrorBoundary";
import {
  PublicRoutes,
  PrivateRoutes,
  AdminOnly,
  VerifiedRoutes,
  RoleBasedRoutes,
} from "./ProtectedRoutes";

// Layouts
const RootLayout = lazy(() => import("@/layouts/RootLayout"));
const AuthLayout = lazy(() => import("@/layouts/AuthLayout"));
const DashboardLayout = lazy(() => import("@/layouts/DashboardLayout"));
const AdminLayout = lazy(() => import("@/layouts/AdminLayout")); // new

// Public pages
const Home = lazy(() => import("@/pages/home/Home"));
const About = lazy(() => import("@/pages/company/About"));
const Features = lazy(() => import("@/pages/company/Features"));
const Works = lazy(() => import("@/pages/company/Works"));
const Career = lazy(() => import("@/pages/company/Career"));
const CustomerSupport = lazy(() => import("@/pages/help/CustomerSupport"));
const DeliveryDetails = lazy(() => import("@/pages/help/DeliveryDetails"));
const TermsAndConditions = lazy(() =>
  import("@/pages/help/TermsAndConditions")
);
const PrivacyPolicy = lazy(() => import("@/pages/help/PrivacyPolicy"));
const AccountFAQ = lazy(() => import("@/pages/faq/Account"));
const ManageDeliveries = lazy(() => import("@/pages/faq/ManageDeliveries"));
const OrdersFAQ = lazy(() => import("@/pages/faq/Orders"));
const PaymentsFAQ = lazy(() => import("@/pages/faq/Payments"));
const FreeEBooks = lazy(() => import("@/pages/resources/FreeEBooks"));
const DevelopmentTutorial = lazy(() =>
  import("@/pages/resources/DevelopmentTutorial")
);
const HowToBlog = lazy(() => import("@/pages/resources/HowToBlog"));
const YoutubePlaylist = lazy(() => import("@/pages/resources/YoutubePlaylist"));

// Auth pages
const SignUp = lazy(() => import("@/pages/account/signup/SignUp"));
const SignIn = lazy(() => import("@/pages/account/signin/SignIn"));
const ForgotPassword = lazy(() =>
  import("@/pages/account/forgotPassword/ForgotPassword")
);
const ResetPassword = lazy(() =>
  import("@/pages/account/resetPassword/ResetPassword")
);
const VerifyAccount = lazy(() =>
  import("@/pages/account/verifyAccount/VerifyAccount")
);

// Shop pages
const Shop = lazy(() => import("@/pages/shop/Shop"));
const ProductDetails = lazy(() => import("@/pages/shop/ProductDetails"));
const CategoryPage = lazy(() => import("@/pages/shop/CategoryPage"));
const NewArrivals = lazy(() => import("@/pages/shop/newArrivals/NewArrivals"));
const TopSelling = lazy(() => import("@/pages/shop/topSelling/TopSelling"));

// User pages (protected)
const UserDashboard = lazy(() => import("@/pages/user/UserDashboard"));
const UserOrders = lazy(() => import("@/pages/user/UserOrders"));
const UserProfile = lazy(() => import("@/pages/user/UserProfile"));
const UserSettings = lazy(() => import("@/pages/user/UserSettings"));

// Admin pages (admin only)
const AdminPanel = lazy(() => import("@/pages/admin/AdminPanel"));
const AdminProducts = lazy(() => import("@/pages/admin/AdminProducts"));
const AddProduct = lazy(() =>
  import("@/pages/admin/products/AddProduct")
);
const EditProduct = lazy(() => import("@/pages/admin/products/EditProduct"));
const AdminAnalytics = lazy(() => import("@/pages/admin/AdminAnalytics"));
const AdminUsers = lazy(() => import("@/pages/admin/AdminUsers"));

// Utility pages
const Unauthorized = lazy(() => import("@/pages/account/unauthorized/Unauthorized"));
const NotFound = lazy(() => import("@/pages/NotFound"));

export default function AppRoutes() {
  const routes = [
    //
    // ────────────────────────────────────────────────
    // PUBLIC + ROOT LAYOUT
    // ────────────────────────────────────────────────
    //
    {
      element: (
        <Suspense fallback={<LazyLoader />}>
          <RootLayout />
        </Suspense>
      ),
      errorElement: <ErrorBoundary />,
      children: [
        { index: true, element: <Home /> },

        // Static public pages
        { path: "company/about", element: <About /> },
        { path: "company/features", element: <Features /> },
        { path: "company/works", element: <Works /> },
        { path: "company/career", element: <Career /> },

        // Help
        { path: "help/customer-support", element: <CustomerSupport /> },
        { path: "help/delivery-details", element: <DeliveryDetails /> },
        { path: "help/terms-conditions", element: <TermsAndConditions /> },
        { path: "help/privacy-policy", element: <PrivacyPolicy /> },

        // FAQ
        { path: "faq/account", element: <AccountFAQ /> },
        { path: "faq/manage-deliveries", element: <ManageDeliveries /> },
        { path: "faq/orders", element: <OrdersFAQ /> },
        { path: "faq/payments", element: <PaymentsFAQ /> },

        // Resources
        { path: "resources/free-ebooks", element: <FreeEBooks /> },
        { path: "resources/development-tutorial", element: <DevelopmentTutorial /> },
        { path: "resources/how-to-blog", element: <HowToBlog /> },
        { path: "resources/youtube-playlist", element: <YoutubePlaylist /> },

        // Shop related
        { path: "shop", element: <Shop /> },
        { path: "product/:id", element: <ProductDetails /> },
        { path: "category/:name", element: <CategoryPage /> },
        { path: "shop/new-arrivals", element: <NewArrivals /> },
        { path: "shop/top-selling", element: <TopSelling /> },
      ],
    },

    //
    // ────────────────────────────────────────────────
    // AUTH ROUTES (PUBLIC ONLY)
    // ────────────────────────────────────────────────
    //
    {
      path: "account",
      element: <PublicRoutes />,
      children: [
        {
          element: (
            <Suspense fallback={<LazyLoader />}>
              <AuthLayout />
            </Suspense>
          ),
          children: [
            { path: "signup", element: <SignUp /> },
            { path: "signin", element: <SignIn /> },
            { path: "forgot-password", element: <ForgotPassword /> },
            { path: "reset-password", element: <ResetPassword /> },
            { path: "verify", element: <VerifyAccount /> },
          ],
        },
      ],
    },

    //
    // ────────────────────────────────────────────────
    // USER DASHBOARD (PRIVATE)
    // ────────────────────────────────────────────────
    //
    {
      path: "dashboard",
      element: <PrivateRoutes />,
      children: [
        {
          element: (
            <Suspense fallback={<LazyLoader />}>
              <DashboardLayout />
            </Suspense>
          ),
          children: [
            { index: true, element: <UserDashboard /> },
            { path: "orders", element: <UserOrders /> },
            { path: "profile", element: <UserProfile /> },
            { path: "settings", element: <UserSettings /> },
          ],
        },
      ],
    },

    //
    // ────────────────────────────────────────────────
    // ADMIN DASHBOARD (ADMIN ONLY)
    // ────────────────────────────────────────────────
    //
    {
      path: "admin",
      element: <AdminOnly />,
      children: [
        {
          element: (
            <Suspense fallback={<LazyLoader />}>
              <AdminLayout />
            </Suspense>
          ),
          children: [
            { index: true, element: <AdminPanel /> },
            { path: "products", element: <AdminProducts /> },
            { path: "products/add", element: <AddProduct /> },
            { path: "products/:id/edit", element: <EditProduct /> },
            { path: "analytics", element: <AdminAnalytics /> },
            { path: "users", element: <AdminUsers /> },
          ],
        },
      ],
    },

    //
    // ────────────────────────────────────────────────
    // SYSTEM PAGES
    // ────────────────────────────────────────────────
    //
    { path: "unauthorized", element: <Unauthorized /> },
    { path: "*", element: <NotFound /> },
  ];

  return <RouterProvider router={createBrowserRouter(routes)} />;
}
