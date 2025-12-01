// src/components/ViewAll.jsx
import { Link } from "react-router";

/**
 * Reusable "View All" button component
 * 
 * Props:
 * - to: string → link path
 * - label: string → text to display (default: "View All")
 * - className: string → optional custom styles
 */

export default function ViewAll({ to, label = "View All", className = "" }) {
  return (
    <div className="flex justify-center mt-6 md:mt-8">
      <Link
        to={to}
        className={`text-sm font-semibold border border-gray-200 bg-gray-100 hover:bg-gray-600 rounded-full px-8 md:px-15 py-3 hover:text-white transition-all duration-300 ease-in-out shadow-sm hover:shadow-md ${className}`}
      >
        {label}
      </Link>
    </div>
  );
}
