import AdminCard from "@/components/admin/AdminCard";
import {
  RiShoppingBag3Line,
  RiUser3Line,
  RiFileList3Line,
  RiMoneyDollarCircleLine,
} from "@remixicon/react";

export default function DashboardOverview() {
  return (
    <div className="space-y-8">

      {/* CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <AdminCard title="Total Products" value="1,350" icon={RiShoppingBag3Line} />
        <AdminCard title="Total Orders" value="412" icon={RiFileList3Line} />
        <AdminCard title="Customers" value="2,510" icon={RiUser3Line} />
        <AdminCard title="Revenue" value="₦4.7M" icon={RiMoneyDollarCircleLine} />
      </div>

      {/* OVERVIEW CHART PLACEHOLDER */}
      <div className="bg-white p-8 rounded-xl shadow-md h-80 flex items-center justify-center text-gray-500">
        📊 Sales Chart Coming Soon
      </div>
    </div>
  );
}
