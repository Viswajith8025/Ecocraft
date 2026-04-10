import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";

import Home from "./pages/Home";
import Upload from "./pages/Upload";
import Suggestions from "./pages/Suggestions";
import CraftDetail from "./pages/CraftDetail";
import CraftsmanDashboard from "./pages/CraftsmanDashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";
import About from "./pages/About";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="container mx-auto p-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/upload" element={<Upload />} />
          <Route path="/suggestions" element={<Suggestions />} />
          <Route path="/craft/:id" element={<CraftDetail />} />
          <Route path="/dashboard" element={<CraftsmanDashboard />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
                    <Route path="/about" element={<About/>} />

        </Routes>
      </main>
    </div>
  );
}
