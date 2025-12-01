import DashboardNav from "@/components/DashboardNav";
import MobileNav from "@/components/mobileNav/MobileNav";
import Sidebar from "@/components/sidebar/Sidebar";
import { useAuth } from "@/store";
import { Outlet } from "react-router";

export default function DashboardLayout() {
  const { user } = useAuth();
  return (
    <>
      <section className="min-h-screen bg-gray-100 flex">
        {/* ────────────────────────────────────────────────
          DESKTOP SIDEBAR (Left side)
      ──────────────────────────────────────────────── */}
      <Sidebar user={user} />

      {/* ────────────────────────────────────────────────
          MAIN CONTENT AREA
      ──────────────────────────────────────────────── */}
      <div className="flex-1 lg:ml-64 min-h-screen flex flex-col">
        {/* MOBILE NAVBAR (Top) */}
        <MobileNav user={user} />

        {/* DASHBOARD TOP NAV (Desktop) */}
        <DashboardNav user={user} />

        {/* PAGE CONTENT */}
        <main className="p-4 md:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>

      </section>
    </>
  );
}
