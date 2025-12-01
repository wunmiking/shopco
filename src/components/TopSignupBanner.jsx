"use client";
import { useState } from "react";
import { Link } from "react-router";

export default function TopSignupBanner() {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;

  return (
    <div className="w-full bg-black text-white">
      <div className="container mx-auto px-4 flex items-center justify-end gap-150">
        <div className="flex text-xs font-light truncate"><p>Sign up and get 20% off to your first order.</p> 
            <Link to="account/signup" className="px-3 rounded-full text-xs underline font-medium">Sign Up Now</Link>
            </div>
        <button onClick={() => setVisible(false)} aria-label="Dismiss banner" className="ml-3 p-2 hidden md:block">✕</button>
      </div>
    </div>
  );
}
