export default function QuickActions({ onBook, onMessage, onHistory }) {
  return (
    <div className="flex gap-2">
      <button
        className="px-3 py-2 rounded-lg bg-black text-white"
        onClick={onBook}
      >
        Book
      </button>
      <button
        className="px-3 py-2 rounded-lg border border-gray-300"
        onClick={onMessage}
      >
        Message
      </button>
      <button
        className="px-3 py-2 rounded-lg border border-gray-300"
        onClick={onHistory}
      >
        History
      </button>
    </div>
  );
}