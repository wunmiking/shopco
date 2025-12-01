export default function AdminSettings() {
  return (
    <div className="max-w-xl bg-white shadow-md p-8 rounded-xl">
      <h1 className="text-2xl font-bold mb-6">Settings</h1>

      <div className="space-y-4">
        <div className="flex justify-between">
          <span>Dark Mode</span>
          <input type="checkbox" className="toggle" />
        </div>

        <div className="flex justify-between">
          <span>Enable Email Alerts</span>
          <input type="checkbox" className="toggle" />
        </div>
      </div>
    </div>
  );
}
