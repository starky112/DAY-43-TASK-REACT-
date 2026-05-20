export default function ButtonGroup() {
  return (
    <div className="flex gap-4 p-6">
      
      <button
        className="
          bg-blue-500 text-white px-5 py-2 rounded-lg
          hover:bg-blue-600
          focus:outline-none focus:ring-4 focus:ring-blue-300
          active:bg-blue-800
          transition
        "
      >
        Save
      </button>

      <button
        className="
          bg-green-500 text-white px-5 py-2 rounded-lg
          hover:bg-green-600
          focus:outline-none focus:ring-4 focus:ring-green-300
          active:bg-green-800
          transition
        "
      >
        Submit
      </button>

      <button
        className="
          bg-red-500 text-white px-5 py-2 rounded-lg
          hover:bg-red-600
          focus:outline-none focus:ring-4 focus:ring-red-300
          active:bg-red-800
          transition
        "
      >
        Delete
      </button>
    </div>
  );
}