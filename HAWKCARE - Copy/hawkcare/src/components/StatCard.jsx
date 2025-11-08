export default function StatCard({ title, value, hint, loading }) {
  return (
    <div className="p-4 rounded-xl shadow bg-white hover:shadow-md transition">
      <div className="text-sm text-gray-500">{title}</div>

      {loading ? (
        <div className="animate-pulse h-7 w-20 bg-gray-200 rounded mt-2" />
      ) : (
        <div className="text-3xl font-semibold mt-1 text-gray-800">
          {value ?? 0}
        </div>
      )}

      {hint && <div className="text-xs text-gray-400 mt-1">{hint}</div>}
    </div>
  );
}