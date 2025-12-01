// src/pages/account/UserSettings.jsx
import React, { useState } from "react";
import { useAuth } from "@/store";

export default function UserSettings() {
  const { logout } = useAuth();
  const [marketing, setMarketing] = useState(true);

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-bold mb-4">Settings</h1>

      <div className="bg-white p-6 rounded-lg shadow space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold">Email notifications</h3>
            <p className="text-sm text-gray-500">Receive promotional emails</p>
          </div>
          <input type="checkbox" checked={marketing} onChange={() => setMarketing((v)=>!v)} className="toggle"/>
        </div>

        <div>
          <button onClick={logout} className="btn btn-outline btn-error">Logout</button>
        </div>
      </div>
    </div>
  );
}
