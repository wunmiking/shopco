// src/components/DashboardDropdownNav.jsx
import { Link } from "react-router";
import { dashboardNavItems } from "@/utils/navItems";

export default function DashboardDropdownNav({ onSelect }) {
  return (
    <div className="flex flex-col bg-white rounded-lg shadow-lg p-4">
      {dashboardNavItems.map((item) => (
        <Link
          key={item.name}
          to={item.path}
          className="flex items-center gap-2 py-2 px-3 hover:bg-gray-100 rounded-md text-sm font-medium"
          onClick={onSelect}
        >
          <item.icon size={18} />
          <span>{item.name}</span>
        </Link>
      ))}
    </div>
  );
}
