import { useEffect, useState, useRef } from "react";
import ReviewCard from "@/components/ReviewCard";
import { ChevronLeft, ChevronRight } from "lucide-react";

// fallback reviews data
const fallbackReviews = [
  {
    name: "Sarah M.",
    review:
      "I'm blown away by the quality and style of the clothes I received from ShopCo. Every piece I've bought has exceeded my expectations.",
    rating: 5,
  },
  {
    name: "Alex K.",
    review:
      "Finding clothes that align with my style used to be a challenge until I discovered ShopCo. Their variety of options is truly remarkable!",
    rating: 5,
  },
  {
    name: "James L.",
    review:
      "As someone who’s always on the lookout for unique fashion pieces, I’m thrilled to have found ShopCo. Their selection of clothes is always on-trend.",
    rating: 5,
  },
  {
    name: "Tupac S.",
    review:
      "ShopCo offers so much quality and at very affordable prices that leaves me coming back for more. At this rate I might not have any savings left by the time I'm done.",
    rating: 5,
  },
];

export default function ReviewsSection() {
  const [reviews, setReviews] = useState(fallbackReviews);
  const [loading, setLoading] = useState(true);
  const scrollRef = useRef(null);

  // Dummy fetch placeholder
  useEffect(() => {
    async function fetchReviews() {
      try {
        // Replace with real API call later
        // const res = await fetch("/api/reviews");
        // const data = await res.json();
        setReviews(fallbackReviews);
      } catch (err) {
        console.warn("Using fallback reviews:", err.message);
        setReviews(fallbackReviews);
      } finally {
        setLoading(false);
      }
    }
    fetchReviews();
  }, []);

  const scroll = (dir) => {
    if (!scrollRef.current) return;
    const width = scrollRef.current.offsetWidth;
    scrollRef.current.scrollBy({
      left: dir === "left" ? -width : width,
      behavior: "smooth",
    });
  };

  return (
    <section className="container mx-auto px-4 py-12">
      <h2 className="text-left md:text-center text-2xl md:text-4xl font-extrabold mb-8">
        OUR HAPPY CUSTOMERS
      </h2>

      {loading ? (
        <p className="text-center">Loading reviews...</p>
      ) : (
        <div className="relative">
          {/* Left arrow (desktop only) */}
          <button
            onClick={() => scroll("left")}
            className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow z-10"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Review cards wrapper */}
          <div
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide scroll-smooth md:overflow-hidden"
          >
            {reviews.map((r, i) => (
              <div
                key={i}
                className="snap-start w-[80%] md:w-1/3 flex-shrink-0"
              >
                <ReviewCard {...r} />
              </div>
            ))}
          </div>

          {/* Right arrow (desktop only) */}
          <button
            onClick={() => scroll("right")}
            className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow z-10"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </section>
  );
}
