import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import toast, { Toaster } from "react-hot-toast";
import { motion } from "framer-motion";
import { Sun, Moon, Eye, EyeOff, Loader2 } from "lucide-react";

export default function Login() {
  const navigate = useNavigate();
  const [isDark, setIsDark] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const [data, setData] = useState({ email: "", password: "" });

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await api.post("/auth/login", data);
      localStorage.setItem("token", res.data.token);
      toast.success("Logged in!");
      setTimeout(() => navigate("/"), 500);
    } catch (err) {
      toast.error("Invalid credentials");
    }
    setLoading(false);
  };

  return (
    <div className={`${isDark ? "dark bg-gray-900" : "bg-gray-100"} min-h-screen flex items-center justify-center transition`}>
      <Toaster />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-gray-800 shadow-xl rounded-2xl flex flex-col md:flex-row max-w-4xl overflow-hidden"
      >
        
        {/* Left Branding */}
        <div className={`${isDark ? "bg-gray-700" : "bg-green-50"} w-full md:w-1/2 p-10 flex flex-col items-center justify-center`}>
          <h1 className="text-4xl font-extrabold text-green-700 dark:text-green">EcoCraft</h1>
          <p className="text-green-600 dark:text-green-300 mt-3 text-center">
            Log in and explore your creative eco journey!
          </p>
        </div>

        {/* Right Form */}
        <div className="w-full md:w-1/2 p-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">SIGN <span className="text-green-600">IN</span></h2>

            <button onClick={() => setIsDark(!isDark)} className="p-2 rounded-full bg-gray-400 dark:bg-gray-700">
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>

          <form onSubmit={submit} className="space-y-4">
            {/* Email */}
            <div>
              <label>Email Address</label>
              <input 
                type="email"
                className="w-full px-4 py-2 border rounded-md mt-1"
                onChange={(e) => setData({ ...data, email: e.target.value })}
                required 
              />
            </div>

            {/* Password */}
            <div>
              <label>Password</label>
              <div className="relative">
                <input 
                  type={showPass ? "text" : "password"}
                  className="w-full px-4 py-2 border rounded-md mt-1"
                  onChange={(e) => setData({ ...data, password: e.target.value })}
                  required
                />
                <button 
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                >
                  {showPass ? <EyeOff /> : <Eye />}
                </button>
              </div>
            </div>

            {/* Button */}
            <button 
              className="w-full bg-green-600 text-white py-2 rounded-lg"
              disabled={loading}
            >
              {loading ? <Loader2 className="animate-spin mx-auto" /> : "SIGN IN"}
            </button>
          </form>

          <p className="text-center mt-4">
            Don’t have an account? 
            <Link to="/register" className="text-green-600 font-semibold ml-1">Sign up</Link>
          </p>
        </div>

      </motion.div>
    </div>
  );
}
