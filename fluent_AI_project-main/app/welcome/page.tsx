"use client";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import React from "react";

export default function WelcomePage() {
  const router = useRouter();
  const [userEmail, setUserEmail] = React.useState<string | null>(null);

  React.useEffect(() => {
    const token = localStorage.getItem("access_token");
    const user = localStorage.getItem("user");
    
    if (!token) {
      router.push("/login");
      return;
    }
    
    if (user) {
      const userData = JSON.parse(user);
      setUserEmail(userData.email);
    }
  }, [router]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2 }}
      className="min-h-screen w-screen flex flex-col items-center justify-center relative overflow-hidden text-white"
    >
      {/* 🌌 Full Neon Gradient Background */}
      <div className="fixed inset-0 -z-10 bg-gradient-to-br from-[#0B001A] via-[#200040] to-[#40008A]" />

      {/* ✨ Floating Glow Orbs */}
      <motion.div
        className="absolute top-20 left-20 w-72 h-72 bg-[#00FFFF]/30 rounded-full blur-[140px]"
        animate={{ y: [0, -40, 0] }}
        transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-20 right-20 w-96 h-96 bg-[#FF00FF]/30 rounded-full blur-[180px]"
        animate={{ y: [0, 40, 0] }}
        transition={{ repeat: Infinity, duration: 12, ease: "easeInOut" }}
      />

      {/* 🟣 Header Section */}
      <div className="absolute top-0 left-0 w-full flex justify-between items-center px-10 py-6 backdrop-blur-md bg-transparent">
        {/* Logo */}
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-3xl font-extrabold tracking-wider cursor-pointer"
          onClick={() => router.push("/welcome")}
        >
          <span className="text-[#00FFFF] drop-shadow-[0_0_12px_#00FFFF]">
            Fluent
          </span>
          <span className="text-[#FF00FF] drop-shadow-[0_0_12px_#FF00FF]">
            Speak
          </span>
        </motion.div>

        {/* Buttons (right side) */}
        <div className="flex items-center gap-4">
          {/* Reports button */}
          <motion.button
            onClick={() => router.push("/reports")}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-2 rounded-full bg-[#100020]/70 border border-[#FF00FF]/50 text-[#FF00FF] font-semibold shadow-[0_0_15px_#FF00FF] hover:shadow-[0_0_25px_#FF00FF] transition-all"
          >
            📊 Reports
          </motion.button>

          {/* Admin button (only for admin users) */}
          {typeof window !== 'undefined' && (() => {
            const user = localStorage.getItem("user");
            const userData = user ? JSON.parse(user) : null;
            return userData?.role === "admin" ? (
              <motion.button
                onClick={() => router.push("/admin")}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-2 rounded-full bg-[#100020]/70 border border-[#FF0000]/50 text-[#FF0000] font-semibold shadow-[0_0_15px_#FF0000] hover:shadow-[0_0_25px_#FF0000] transition-all"
              >
                ⚙️ Admin
              </motion.button>
            ) : null;
          })()}

          {/* Logout button */}
          <motion.button
            onClick={() => {
              localStorage.removeItem("access_token");
              localStorage.removeItem("user");
              router.push("/login");
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-2 rounded-full bg-[#100020]/70 border border-[#00FFFF]/50 text-[#00FFFF] font-semibold shadow-[0_0_15px_#00FFFF] hover:shadow-[0_0_25px_#00FFFF] transition-all"
          >
            Logout
          </motion.button>

          {/* 👤 Profile icon */}
          <motion.button
            onClick={() => router.push("/profile")}
            whileHover={{ scale: 1.1, boxShadow: "0 0 25px #FF00FF" }}
            whileTap={{ scale: 0.95 }}
            className="p-2 rounded-full bg-[#100020]/70 border border-[#FF00FF]/50 text-[#FF00FF] shadow-[0_0_15px_#FF00FF] hover:shadow-[0_0_25px_#FF00FF] transition"
          >
            👤
          </motion.button>
        </div>
      </div>

      {/* 💎 Main Heading */}
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl md:text-7xl font-extrabold text-center leading-snug drop-shadow-[0_0_25px_rgba(0,255,255,0.6)] mt-32"
      >
        Master Your{" "}
        <span className="text-[#00FFFF] drop-shadow-[0_0_15px_#00FFFF]">
          Pronunciation
        </span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 1 }}
        className="mt-4 text-lg md:text-xl text-gray-300 text-center max-w-[700px]"
      >
        Sharpen your fluency with{" "}
        <span className="text-[#FF00FF] font-semibold">
          AI-powered speaking sessions
        </span>
      </motion.p>

      {/* 🎴 Cards Section */}
      <div className="grid md:grid-cols-2 gap-10 mt-16 w-full max-w-5xl px-4">
        {/* Practice Card */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 150 }}
          className="glass border border-[#00FFFF]/40 rounded-2xl p-8 text-center shadow-[0_0_25px_rgba(0,255,255,0.2)] bg-[#0F0025]/60 backdrop-blur-md"
        >
          <div className="w-20 h-20 mx-auto mb-6 flex items-center justify-center rounded-full bg-gradient-to-br from-[#00FFFF] to-[#007BFF] shadow-[0_0_25px_#00FFFF] text-4xl">
            📘
          </div>
          <h3 className="text-2xl font-semibold text-[#00FFFF] drop-shadow-[0_0_10px_#00FFFF]">
            Practice Session
          </h3>
          <p className="text-gray-400 mt-3 text-base">
            Read futuristic passages and enhance your rhythm and articulation.
          </p>
          <button
            onClick={() => router.push("/practice")}
            className="mt-6 px-6 py-3 rounded-full bg-gradient-to-r from-[#00FFFF] to-[#007BFF] text-black font-semibold shadow-[0_0_25px_#00FFFF] hover:scale-105 transition-transform"
          >
            Start Practice
          </button>
        </motion.div>

        {/* Jam Session Card */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 150 }}
          className="glass border border-[#FF00FF]/40 rounded-2xl p-8 text-center shadow-[0_0_25px_rgba(255,0,255,0.2)] bg-[#0F0025]/60 backdrop-blur-md"
        >
          <div className="w-20 h-20 mx-auto mb-6 flex items-center justify-center rounded-full bg-gradient-to-br from-[#FF00FF] to-[#FF1493] shadow-[0_0_25px_#FF00FF] text-4xl">
            🎤
          </div>
          <h3 className="text-2xl font-semibold text-[#FF00FF] drop-shadow-[0_0_10px_#FF00FF]">
            Jam Session
          </h3>
          <p className="text-gray-400 mt-3 text-base">
            Speak on futuristic topics and elevate your spontaneous communication.
          </p>
          <button
            onClick={() => router.push("/jam")}
            className="mt-6 px-6 py-3 rounded-full bg-gradient-to-r from-[#FF00FF] to-[#FF1493] text-black font-semibold shadow-[0_0_25px_#FF00FF] hover:scale-105 transition-transform"
          >
            Start Jam
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
}
