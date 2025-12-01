// src/admin/pages/AdminHomepageBuilder.jsx
import React, { useEffect, useState } from "react";
import { getHomepageSections, saveHomepageSections } from "@/api/homepage";
import { toast } from "sonner";
import AdminSidebar from "@/components/admin/AdminSidebar";

export default function AdminHomepageBuilder() {
  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const data = await getHomepageSections();
        setSections(data || []);
      } catch {
        toast.error("Failed to load homepage config");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const handleSave = async () => {
    try {
      await saveHomepageSections(sections);
      toast.success("Homepage updated");
    } catch {
      toast.error("Save failed");
    }
  };

  return (
    <div className="flex">
      <AdminSidebar />
      <main className="flex-1 p-6">
        <h1 className="text-2xl font-bold mb-4">Homepage Builder</h1>
        <p className="mb-4 text-sm text-gray-600">
          Simple JSON editor to manage homepage sections (hero, categories,
          featured product lists).
        </p>

        <div className="bg-white p-4 rounded shadow">
          <textarea
            value={JSON.stringify(sections, null, 2)}
            onChange={(e) => setSections(JSON.parse(e.target.value || "[]"))}
            rows={18}
            className="w-full border rounded p-3 font-mono text-sm"
          />
        </div>

        <div className="mt-4">
          <button
            onClick={handleSave}
            className="btn btn-primary"
            disabled={loading}
          >
            Save Homepage
          </button>
        </div>
      </main>
    </div>
  );
}
