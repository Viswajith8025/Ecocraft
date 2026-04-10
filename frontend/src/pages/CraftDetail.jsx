import { useEffect, useState } from "react";
import api from "../services/api";
import { useParams } from "react-router-dom";

export default function CraftDetail() {
  const { id } = useParams();
  const [craft, setCraft] = useState(null);

  useEffect(() => {
    api.get(`/crafts/${id}`).then((res) => setCraft(res.data));
  }, []);

  if (!craft) return <p>Loading...</p>;

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow border border-gray-100">
      <h1 className="text-3xl font-bold mb-2">{craft.title}</h1>

      <p className="text-gray-600 mb-4">{craft.description}</p>

      <h2 className="text-lg font-bold mt-4">Materials</h2>
      <p>{craft.materials.join(", ")}</p>

      <h2 className="text-lg font-bold mt-4">Steps</h2>
      <ol className="list-decimal ml-6">
        {craft.steps.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ol>

      <p className="mt-6">
        <span className="font-semibold">Crafted by: </span>
        {craft.craftsman?.name}
      </p>
    </div>
  );
}
