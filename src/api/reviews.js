
export async function getAllReviews() {
  const res = await fetch("/api/reviews");
  if (!res.ok) throw new Error("Failed to fetch reviews");
  return res.json();
}

export async function createReview(review) {
  const res = await fetch("/api/reviews", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(review),
  });
  if (!res.ok) throw new Error("Failed to submit review");
  return res.json();
}
