export default function ProgressBar({ current, total }) {
  return (
    <div className="w-full mb-8">
      <div className="w-full h-4 bg-gray-800 rounded-full overflow-hidden">
        <div
          className="h-full bg-blue-600 rounded-full transition-all duration-300"
          style={{ width: `${(current / total) * 100}%` }}
        ></div>
      </div>
    </div>
  );
}