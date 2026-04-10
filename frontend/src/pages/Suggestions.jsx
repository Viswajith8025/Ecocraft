import { useEffect, useState } from "react";

export default function Suggestions() {
  const [data, setData] = useState(null);

  useEffect(() => {
    const s = sessionStorage.getItem("suggestions");
    if (s) setData(JSON.parse(s));
  }, []);

  if (!data) {
    return <p className="text-center mt-10 text-gray-500">No suggestions found.</p>;
  }

  return (
    <div className="max-w-3xl mx-auto mt-10">
      <h1 className="text-3xl font-bold mb-8 text-center">
        Recommended Craft Ideas ✨
      </h1>

      <p className="text-gray-700 text-center mb-6">
        Detected Materials:{" "}
        <span className="font-semibold text-green-600">
          {data.detectedObjects.join(", ")}
        </span>
      </p>

      <div className="space-y-6">
        {data.ideas.map((item, i) => (
          <div
            key={i}
            className="p-6 bg-white rounded-xl shadow border border-gray-100"
          >
            <h2 className="text-xl font-semibold">{item.title}</h2>
            <p className="text-gray-600">{item.description}</p>

            <details className="mt-3">
              <summary className="cursor-pointer text-blue-600 font-medium">
                View Steps
              </summary>

              <ol className="list-decimal ml-6 mt-2 space-y-1">
                {item.steps.map((s, index) => (
                  <li key={index}>{s}</li>
                ))}
              </ol>
            </details>
          </div>
        ))}
      </div>
    </div>
  );
}
