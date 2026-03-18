"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function JamPage() {
  const router = useRouter();

  const levels = [
    { name: "Easy", path: "/jam/easy", color: "from-[#B44CFF] to-[#00E0FF]", glow: "shadow-[0_0_20px_rgba(0,224,255,0.4)]" },
    { name: "Medium", path: "/jam/medium", color: "from-[#FF00FF] to-[#FF66CC]", glow: "shadow-[0_0_20px_rgba(255,0,255,0.4)]" },
    { name: "Hard", path: "/jam/hard", color: "from-[#FF6A3A] to-[#FF2B00]", glow: "shadow-[0_0_20px_rgba(255,80,0,0.4)]" },
  ];

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2 }}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden text-white"
    >
      {/* Neon Gradient Background */}
      <motion.div
        className="absolute inset-0 -z-10 bg-gradient-to-br from-[#0D001F] via-[#1A0033] to-[#330066]"
        animate={{ backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-0 left-0 w-[150%] h-[150%] bg-[radial-gradient(circle_at_25%_25%,rgba(180,0,255,0.15),transparent_70%)] -z-10"
        animate={{ x: ["0%", "-8%", "0%"], y: ["0%", "5%", "0%"] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 right-0 w-[150%] h-[150%] bg-[radial-gradient(circle_at_70%_80%,rgba(0,200,255,0.15),transparent_70%)] -z-10"
        animate={{ x: ["0%", "8%", "0%"], y: ["0%", "-5%", "0%"] }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Glassy Neon Container */}
      <motion.section
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="relative w-full max-w-xl bg-[#141429]/60 backdrop-blur-2xl border border-purple-500/30 rounded-3xl p-10 flex flex-col gap-6 shadow-[0_0_25px_rgba(180,0,255,0.1)] z-10"
      >
        <motion.h1
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="text-4xl font-extrabold text-center"
        >
          <span className="text-purple-400">Select</span>{" "}
          <span className="text-cyan-400">Difficulty</span>
        </motion.h1>

        <p className="text-sm text-gray-400 text-center">
          Choose your jam session level and express your creativity!
        </p>

        {/* Difficulty Buttons */}
        <div className="flex flex-col gap-4 mt-6">
          {levels.map((level) => (
            <motion.button
              key={level.name}
              onClick={() => router.push(level.path)}
              className={`text-black font-semibold px-8 py-3 rounded-full bg-gradient-to-r ${level.color} ${level.glow} transition-all`}
              whileHover={{
                scale: 1.07,
                boxShadow: `0px 0px 25px rgba(255,255,255,0.15)`,
              }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              {level.name}
            </motion.button>
          ))}
        </div>
      </motion.section>

      {/* Neon Back Button (Bottom Left) */}
      <motion.button
        onClick={() => router.push("/welcome")}
        className="fixed bottom-6 left-6 px-6 py-2 rounded-full bg-gradient-to-r from-[#B44CFF] to-[#00E0FF] text-black font-semibold shadow-[0_0_15px_rgba(180,0,255,0.4)] hover:scale-105 transition"
      >
        ← Back to Home
      </motion.button>
    </motion.main>
  );
}
