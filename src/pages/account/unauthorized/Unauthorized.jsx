// src/pages/Unauthorized.jsx
import React from "react";
import { Link } from "react-router";

export default function Unauthorized() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="bg-white p-8 rounded-lg shadow text-center max-w-md">
        <h1 className="text-2xl font-bold mb-2">Unauthorized</h1>
        <p className="text-gray-600 mb-4">You don't have permission to view this page.</p>
        <Link to="/" className="btn btn-outline">Go home</Link>
      </div>
    </div>
  );
}
