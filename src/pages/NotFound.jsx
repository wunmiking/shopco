import { Link } from "react-router";
import ErrorAlert from "@/components/ErrorAlert";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center">
      
      {/* Optional: global alert reused */}
      <div className="max-w-md w-full mb-6">
        <ErrorAlert error="Oops! The page you are looking for does not exist." />
      </div>

      <img src="/404.svg" alt="Not Found Illustration" className="w-64 mx-auto mb-6" />
      <p className="text-lg text-gray-600 mb-6">
        The page you’re trying to access may have been removed or moved.
      </p>

      <Link
        to="/"
        className="bg-black text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-gray-700 transition"
      >
        Go Back Home
      </Link>
    </div>
  );
}
