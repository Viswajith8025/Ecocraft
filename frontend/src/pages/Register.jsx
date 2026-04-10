import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import toast, { Toaster } from "react-hot-toast";
import { motion } from "framer-motion";
import { Sun, Moon, Eye, EyeOff, Loader2 } from "lucide-react";

export default function Register() {
  const navigate = useNavigate();
  const [dark, setDark] = useState(false);
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "user"
  });

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await api.post("/auth/register", form);
      toast.success("Account created!");
      setTimeout(() => navigate("/login"), 800);
    } catch (err) {
      toast.error("Registration failed");
    }
    setLoading(false);
  };

  return (
    <div className={`${dark ? "dark bg-gray-900" : "bg-gray-100"} min-h-screen flex items-center justify-center`}>
      <Toaster />

      <motion.div 
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-gray-800 shadow-xl rounded-2xl flex flex-col md:flex-row max-w-4xl overflow-hidden"
      >
        
        {/* Branding Left */}
        <div className={`${dark ? "bg-gray-700" : "bg-green-50"} w-full md:w-1/2 p-10 flex flex-col justify-center items-center`}>
          <h1 className="text-4xl font-extrabold bg-gradient-to-r from-green-600 to-emerald-500 bg-clip-text text-transparent">EcoCraft</h1>
          <p className="mt-4 text-center text-gray-600 dark:text-gray-300">
            Join the eco-creative community today!
          </p>
        </div>

        {/* Form Right */}
        <div className="w-full md:w-1/2 p-8">
          <div className="flex justify-between mb-6">
            <h2 className="text-2xl font-bold">SIGN <span className="text-green-500">UP</span></h2>

            <button onClick={() => setDark(!dark)}
              className="p-2 rounded-full bg-gray-200 dark:bg-gray-700">
              {dark ? <Sun /> : <Moon />}
            </button>
          </div>

          <form onSubmit={submit} className="space-y-4">
            {/* Name */}
            <input 
              type="text"
              placeholder="Full Name"
              className="w-full px-4 py-2 border rounded-md"
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />

            {/* Email */}
            <input 
              type="email"
              placeholder="Email Address"
              className="w-full px-4 py-2 border rounded-md"
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />

            {/* Password */}
            <div className="relative">
              <input 
                type={show ? "text" : "password"}
                placeholder="Password"
                className="w-full px-4 py-2 border rounded-md"
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required
              />
              <button 
                type="button"
                onClick={() => setShow(!show)}
                className="absolute right-3 top-1/2 -translate-y-1/2"
              >
                {show ? <EyeOff /> : <Eye />}
              </button>
            </div>

            {/* Role */}
            <select 
              className="w-full px-4 py-2 border rounded-md"
              onChange={(e) => setForm({ ...form, role: e.target.value })}
            >
              <option value="user">User</option>
              <option value="craftsman">Craftsman</option>
            </select>

            {/* Create Button */}
            <button 
              className="w-full py-2 bg-green-600 text-white rounded-md"
              disabled={loading}
            >
              {loading ? <Loader2 className="animate-spin mx-auto" /> : "SIGN UP"}
            </button>
          </form>

          <p className="text-center mt-4">
            Already have an account? 
            <Link to="/login" className="text-green-600 font-semibold ml-1">Sign in</Link>
          </p>
        </div>

      </motion.div>
    </div>
  );
}
