export default function NoData({ message = "No data found." }) {
  return (
    <div className="w-full text-center py-10 text-gray-500">
      {message}
    </div>
  );
}
