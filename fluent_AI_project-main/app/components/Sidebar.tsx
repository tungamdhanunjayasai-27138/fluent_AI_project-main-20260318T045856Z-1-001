"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Home, User, Mic, BookOpen, BarChart3 } from "lucide-react";

export default function Sidebar() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  const menuItems = [
    { name: "Home", path: "/welcome", icon: <Home size={20} /> },
    { name: "Practice", path: "/practice", icon: <BookOpen size={20} /> },
    { name: "Jam Session", path: "/jam", icon: <Mic size={20} /> },
    { name: "Reports", path: "/reports", icon: <BarChart3 size={20} /> },
    { name: "Profile", path: "/profile", icon: <User size={20} /> },
  ];

  return (
    <>
      {/* 🔘 Floating Hamburger Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen(true)}
        className="fixed top-5 left-5 z-50 p-3 rounded-full bg-gradient-to-r from-[#00E0FF] to-[#B44CFF] text-black shadow-[0_0_20px_rgba(0,255,255,0.3)] hover:opacity-90 transition"
      >
        <Menu size={22} />
      </motion.button>

      {/* 🌌 Sidebar Container */}
      <AnimatePresence>
        {open && (
          <motion.aside
            key="sidebar"
            className="fixed top-0 left-0 h-full w-72 bg-[#0A0A1A]/90 backdrop-blur-2xl border-r border-cyan-400/30 text-white z-50 shadow-[0_0_25px_rgba(0,255,255,0.2)] flex flex-col p-6"
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            {/* Header */}
            <div className="flex justify-between items-center mb-8">
              <motion.h2
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="text-2xl font-extrabold bg-gradient-to-r from-[#00E0FF] to-[#B44CFF] text-transparent bg-clip-text drop-shadow-[0_0_12px_rgba(0,255,255,0.3)]"
              >
                Dashboard
              </motion.h2>
              <motion.button
                whileHover={{ rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setOpen(false)}
                className="text-cyan-300 hover:text-pink-400 transition"
              >
                <X size={26} />
              </motion.button>
            </div>

            {/* Navigation Links */}
            <nav className="flex flex-col gap-4 mt-2">
              {menuItems.map((item, i) => (
                <motion.button
                  key={item.name}
                  whileHover={{
                    scale: 1.05,
                    boxShadow: "0 0 15px rgba(0,255,255,0.4)",
                  }}
                  whileTap={{ scale: 0.98 }}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * i }}
                  onClick={() => {
                    router.push(item.path);
                    setOpen(false);
                  }}
                  className="flex items-center gap-3 text-sm py-3 px-4 rounded-xl bg-[#0E0E1F]/40 hover:bg-[#141429]/60 border border-cyan-400/10 hover:border-cyan-400/40 transition-all duration-200 shadow-[inset_0_0_12px_rgba(0,255,255,0.1)]"
                >
                  <span className="text-cyan-300">{item.icon}</span>
                  <span className="font-medium tracking-wide text-gray-100 hover:text-cyan-200">
                    {item.name}
                  </span>
                </motion.button>
              ))}
            </nav>

            {/* Glowing Divider */}
            <div className="mt-8 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent animate-pulse"></div>

            {/* Footer */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-auto pt-6 text-center text-sm text-gray-400"
            >
              <p className="text-cyan-300/70">© 2025 FluentSpeak AI</p>
            </motion.div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
