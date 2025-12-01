import { Link } from "react-router";
import { RiStarFill, RiStarLine } from "@remixicon/react";

export default function ProductCard({ id, name, img, price, rating }) {
  // Render stars (max 5)
  const renderStars = () => {
    return [...Array(5)].map((_, i) =>
      i < rating ? (
        <RiStarFill key={i} className="text-yellow-400 w-4 h-4" />
      ) : (
        <RiStarLine key={i} className="text-gray-300 w-4 h-4" />
      )
    );
  };

  return (
    <Link
      to={`/product/${id}`}
      className="group flex-shrink-0 w-48 sm:w-56 md:w-auto bg-white rounded-lg shadow-sm hover:shadow-md transition p-4"
    >
      {/* Image */}
      <div className="aspect-square overflow-hidden rounded-lg mb-3">
        <img
          src={img}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Product Name */}
      <h3 className="text-sm font-medium truncate">{name}</h3>

      {/* Rating */}
      <div className="flex items-center mt-1">{renderStars()}</div>

      {/* Price */}
      <div className="text-lg font-semibold mt-1">
        ₦{price.toLocaleString()}
      </div>
    </Link>
  );
}
