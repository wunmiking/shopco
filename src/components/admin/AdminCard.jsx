export default function AdminCard({ title, value, icon: Icon }) {
  // support either a component (e.g. RiHomeLine) or an element (e.g. <RiHomeLine />)
  const renderIcon = () => {
    if (!Icon) return null;
    // component (function/class)
    if (typeof Icon === "function") return <Icon size={24} />;
    // already a React node/element
    return Icon;
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow-md flex items-center gap-4">
      <div className="p-3 bg-black text-white rounded-lg">{renderIcon()}</div>

      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <p className="text-2xl font-bold">{value}</p>
      </div>
    </div>
  );
}
