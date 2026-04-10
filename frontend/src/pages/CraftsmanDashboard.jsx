import { useState } from "react";
import api from "../services/api";

export default function CraftsmanDashboard() {
  const [title, setTitle] = useState("");
  const [materials, setMaterials] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");

  const token = localStorage.getItem("token");

  const handleSubmit = async (e) => {
    e.preventDefault();

    await api.post(
      "/crafts",
      {
        title,
        description,
        materials: materials.split(",").map((m) => m.trim()),
        steps: [],
        images: [],
        price,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    alert("Craft created!");
  };

  return (
    <div className="max-w-lg mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Craftsman Dashboard</h2>

      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          className="w-full p-2 border rounded"
          placeholder="Craft Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="w-full p-2 border rounded"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          className="w-full p-2 border rounded"
          placeholder="Materials (comma separated)"
          value={materials}
          onChange={(e) => setMaterials(e.target.value)}
        />

        <input
          className="w-full p-2 border rounded"
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <button className="bg-green-700 text-white px-4 py-2 rounded">
          Add Craft
        </button>
      </form>
    </div>
  );
}
