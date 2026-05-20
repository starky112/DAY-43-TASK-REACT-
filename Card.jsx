export default function Card() {
  return (
    <div className="max-w-sm p-6 border rounded-xl shadow-lg bg-white">
      <h2 className="text-2xl font-bold mb-3 text-gray-800">
        Card Title
      </h2>

      <p className="text-gray-600 mb-4">
        This is a simple card component styled using Tailwind CSS utilities.
      </p>

      <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600">
        Read More
      </button>
    </div>
  );
}