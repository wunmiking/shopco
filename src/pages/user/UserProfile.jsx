// src/pages/account/UserProfile.jsx
import React from "react";
import { useAuth } from "@/store";

export default function UserProfile() {
  const { user } = useAuth();

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-bold mb-4">Profile</h1>

      <div className="bg-white p-6 rounded-lg shadow space-y-4">
        <div>
          <label className="text-sm text-gray-600">Full name</label>
          <div className="mt-1 text-lg">{user?.name ?? "—"}</div>
        </div>

        <div>
          <label className="text-sm text-gray-600">Email</label>
          <div className="mt-1 text-lg">{user?.email ?? "—"}</div>
        </div>
      </div>
    </div>
  );
}
