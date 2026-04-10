import { Link } from "react-router-dom";

export default function CraftCard({ craft }) {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition p-4 border border-gray-100">
      <div className="h-48 bg-gray-100 rounded-lg overflow-hidden mb-4">
        {craft.images?.[0] ? (
          <img
            src={craft.images[0]}
            className="h-full w-full object-cover hover:scale-105 transition"
          />
        ) : (
          <div className="flex items-center justify-center h-full text-gray-500">
            No Image
          </div>
        )}
      </div>

      <h3 className="font-semibold text-lg mb-1">{craft.title}</h3>
      <p className="text-gray-600 text-sm line-clamp-2 mb-4">
        {craft.description}
      </p>

      <div className="flex justify-between items-center">
        <span className="text-green-700 font-bold text-lg">
          ₹{craft.price}
        </span>

        <Link
          to={`/craft/${craft._id}`}
          className="text-sm bg-gradient-to-r from-green-600 to-blue-600 text-white px-3 py-1 rounded-md hover:opacity-90 transition"
        >
          View →
        </Link>
      </div>
    </div>
  );
}
