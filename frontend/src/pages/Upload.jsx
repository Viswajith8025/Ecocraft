import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Upload() {
  const [file, setFile] = useState(null);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    if (!file) return alert("Select an image first!");

    const fd = new FormData();
    fd.append("image", file);

    // STEP 1: Upload image to backend
    const uploaded = await api.post("/upload", fd, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    // Local path from backend: "/uploads/filename.jpg"
    const localPath = uploaded.data.url;

    // Convert to public URL HuggingFace can access
    const publicUrl = `http://localhost:5000${localPath}`;

    // STEP 2: Ask backend for AI craft ideas
    const suggestions = await api.post("/suggest", {
      imageUrl: publicUrl,
    });

    // Store in session
    sessionStorage.setItem("suggestions", JSON.stringify(suggestions.data));

    // Navigate to suggestions page
    navigate("/suggestions");
  };

  return (
    <div className="max-w-lg mx-auto bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
      <h2 className="text-2xl font-bold mb-4 text-center">Upload Trash Photo</h2>

      <form onSubmit={submit} className="space-y-4">
        <div className="p-6 border-2 border-dashed rounded-xl text-center bg-gray-50">
          <input
            type="file"
            onChange={(e) => setFile(e.target.files[0])}
            className="text-sm"
          />
        </div>

        <button className="w-full bg-gradient-to-r from-green-600 to-blue-600 text-white py-3 rounded-xl shadow-md hover:shadow-xl transition">
          Get Craft Ideas
        </button>
      </form>
    </div>
  );
}
