"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { API_BASE_URL } from "@/lib/config";

export default function LoginPage() {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    email: ""
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // Client-side validation
    if (!formData.username.trim() || !formData.password.trim()) {
      setError("Please fill in all fields");
      setLoading(false);
      return;
    }

    if (formData.username.length < 3) {
      setError("Username must be at least 3 characters");
      setLoading(false);
      return;
    }

    try {
      const endpoint = isLogin ? "/login" : "/register";
      const formDataToSend = new FormData();
      formDataToSend.append("username", formData.username);
      formDataToSend.append("password", formData.password);
      if (!isLogin) {
        formDataToSend.append("email", formData.email);
      }

      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: "POST",
        body: formDataToSend,
      });

      const result = await response.json();

      if (result.status === "success") {
        if (isLogin) {
          localStorage.setItem("access_token", result.access_token);
          localStorage.setItem("user", JSON.stringify(result.user));
          router.push("/welcome");
        } else {
          setIsLogin(true);
          setError("Registration successful! Please login.");
        }
      } else {
        setError(result.message);
      }
    } catch (error) {
      console.error("Login error:", error);
      setError("Connection failed. Please check your internet connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="relative min-h-screen flex items-center justify-center overflow-hidden text-white"
    >
      {/* Background */}
      <motion.div
        className="absolute inset-0 -z-10 bg-gradient-to-br from-[#0E0033] via-[#1A0033] to-[#310061]"
        animate={{ backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Login Form */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="bg-[#0E0E1F]/70 backdrop-blur-xl border border-cyan-400/40 rounded-3xl p-8 w-full max-w-md shadow-[0_0_25px_rgba(0,255,255,0.2)]"
      >
        <h1 className="text-3xl font-bold text-center mb-8 text-transparent bg-clip-text bg-gradient-to-r from-[#00E0FF] to-[#B44CFF]">
          {isLogin ? "Login" : "Register"}
        </h1>

        {error && (
          <div className="mb-4 p-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-300 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">Username</label>
            <input
              type="text"
              value={formData.username}
              onChange={(e) => setFormData({...formData, username: e.target.value})}
              className="w-full px-4 py-3 bg-[#1A0B2E]/60 border border-purple-500/30 rounded-lg focus:outline-none focus:border-cyan-400 text-white"
              required
            />
          </div>

          {!isLogin && (
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full px-4 py-3 bg-[#1A0B2E]/60 border border-purple-500/30 rounded-lg focus:outline-none focus:border-cyan-400 text-white"
                required
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium mb-2">Password</label>
            <input
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              className="w-full px-4 py-3 bg-[#1A0B2E]/60 border border-purple-500/30 rounded-lg focus:outline-none focus:border-cyan-400 text-white"
              required
            />
          </div>

          <motion.button
            type="submit"
            disabled={loading}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-3 bg-gradient-to-r from-[#00E0FF] to-[#B44CFF] text-black font-semibold rounded-lg shadow-[0_0_15px_rgba(0,255,255,0.4)] hover:opacity-90 transition disabled:opacity-50"
          >
            {loading ? "Processing..." : (isLogin ? "Login" : "Register")}
          </motion.button>
        </form>

        <div className="mt-6 text-center">
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-cyan-400 hover:text-cyan-300 transition"
          >
            {isLogin ? "Need an account? Register" : "Have an account? Login"}
          </button>
        </div>

        {isLogin && (
          <div className="mt-4 text-center text-sm text-gray-400">
            <p>Demo credentials:</p>
            <p>Username: <span className="text-cyan-400">demo</span> | Password: <span className="text-cyan-400">demo123</span></p>
          </div>
        )}
      </motion.div>
    </motion.main>
  );
}