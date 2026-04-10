export default function About() {
  return (
    <div className="min-h-screen bg-gray-100 p-6 flex justify-center items-center">

      <div className="max-w-4xl bg-white shadow-lg rounded-2xl p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">About EcoCraft</h1>

        <p className="text-gray-600 mb-4">
          EcoCraft is a platform built to inspire sustainability by helping users
          transform discarded waste materials into beautiful and useful creations.
          Our AI-powered tool suggests craft ideas based on the trash you upload.
        </p>

        <h2 className="text-2xl font-semibold text-gray-700 mt-6">Our Mission</h2>
        <p className="text-gray-600 mt-2">
          To reduce waste, encourage recycling, and promote creativity through
          eco-friendly crafting ideas that anyone can create at home.
        </p>

        <h2 className="text-2xl font-semibold text-gray-700 mt-6">Key Features</h2>
        <ul className="list-disc list-inside text-gray-600 mt-2 space-y-2">
          <li>Upload trash images and receive instant craft ideas</li>
          <li>Learn step-by-step craft tutorials</li>
          <li>Connect with eco-creators and artisans</li>
          <li>Promote sustainability and environmental awareness</li>
        </ul>
      </div>

    </div>
  );
}
