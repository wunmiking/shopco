import { Star } from "lucide-react"; // for star ratings

export default function ReviewCard({ name, review, rating }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 flex flex-col h-full w-full max-w-sm mx-auto">
      {/* Rating */}
      <div className="flex gap-1 mb-3">
        {Array.from({ length: 5 }, (_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${
              i < rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
            }`}
          />
        ))}
      </div>

      {/* Reviewer */}
      <div className="mb-4 font-semibold text-gray-900 text-sm"> {name}</div>

      {/* Review Text */}
      <p className="text-gray-700 text-sm flex-grow leading-relaxed line-clamp-5">
        {review}
      </p>

    </div>
  );
}
