"use client";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import React from "react";

export default function SignupPage() {
  const router = useRouter();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password || !confirmPassword) {
      alert("Please fill all fields");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    // Save to local storage (mock auth)
    localStorage.setItem("userEmail", email);
    alert("Account created successfully!");
    router.push("/welcome");
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2 }}
      className="min-h-screen flex items-center justify-center relative overflow-hidden text-white"
    >
      {/* Background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#0A0A0F] via-[#1A0033] to-[#001F3F]" />

      {/* Floating Glows */}
      <motion.div
        className="absolute top-24 left-24 w-72 h-72 bg-[#00E0FF]/25 rounded-full blur-[120px]"
        animate={{ y: [0, -30, 0] }}
        transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-20 right-20 w-96 h-96 bg-[#B44CFF]/25 rounded-full blur-[150px]"
        animate={{ y: [0, 30, 0] }}
        transition={{ repeat: Infinity, duration: 12, ease: "easeInOut" }}
      />

      {/* Signup Card */}
      <motion.div
        className="w-full max-w-md bg-[#0E0E1A]/80 backdrop-blur-2xl rounded-3xl border border-[#B44CFF]/40 p-8 shadow-[0_0_30px_rgba(180,0,255,0.25)]"
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-3xl font-extrabold text-center mb-2 text-transparent bg-clip-text bg-gradient-to-r from-[#B44CFF] to-[#00E0FF]">
          Create Account
        </h2>
        <p className="text-sm text-gray-400 text-center mb-6">
          Join FluentSpeak and enhance your speaking skills.
        </p>

        <form className="space-y-5" onSubmit={handleSignup}>
          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-300">
              Email address
            </label>
            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="mt-1 w-full px-4 py-2 rounded-lg bg-[#1A1A2E] border border-[#B44CFF]/40 text-white placeholder-gray-400 focus:outline-none focus:border-[#00E0FF] focus:ring-1 focus:ring-[#00E0FF]"
            />
          </div>

          {/* Password */}
          <div className="relative">
            <label htmlFor="password" className="block text-sm font-medium text-gray-300">
              Password
            </label>
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="mt-1 w-full px-4 py-2 rounded-lg bg-[#1A1A2E] border border-[#B44CFF]/40 text-white placeholder-gray-400 focus:outline-none focus:border-[#00E0FF] focus:ring-1 focus:ring-[#00E0FF]"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-9 text-sm text-[#00E0FF] hover:text-[#B44CFF] transition"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          {/* Confirm Password */}
          <div>
            <label htmlFor="confirm" className="block text-sm font-medium text-gray-300">
              Confirm Password
            </label>
            <input
              type={showPassword ? "text" : "password"}
              id="confirm"
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              className="mt-1 w-full px-4 py-2 rounded-lg bg-[#1A1A2E] border border-[#B44CFF]/40 text-white placeholder-gray-400 focus:outline-none focus:border-[#00E0FF] focus:ring-1 focus:ring-[#00E0FF]"
            />
          </div>

          {/* Submit Button */}
          <motion.button
            type="submit"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full py-2 mt-2 rounded-full bg-gradient-to-r from-[#B44CFF] to-[#00E0FF] text-black font-semibold shadow-[0_0_20px_rgba(180,0,255,0.4)] hover:opacity-90 transition"
          >
            Sign up
          </motion.button>
        </form>

        {/* Divider */}
        <div className="flex items-center justify-center space-x-2 my-2">
          <span className="border-b border-gray-700 w-1/3"></span>
          <span className="text-gray-500 text-sm">or</span>
          <span className="border-b border-gray-700 w-1/3"></span>
        </div>

        {/* Google Sign In */}
        <motion.button
          type="button"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="w-full flex items-center justify-center gap-3 py-2 rounded-full border border-[#00E0FF]/40 bg-[#101020]/60 text-gray-300 hover:shadow-[0_0_15px_rgba(0,224,255,0.3)] transition"
        >
          <img
            src="https://www.svgrepo.com/show/355037/google.svg"
            alt="Google"
            className="w-5 h-5"
          />
          Sign up with Google
        </motion.button>

        {/* Already have an account */}
        <p className="text-center text-sm text-gray-400 mt-6">
          Already have an account?{" "}
          <a
            onClick={() => router.push("/login")}
            className="text-[#00E0FF] hover:text-[#B44CFF] cursor-pointer font-medium transition"
          >
            Sign in
          </a>
        </p>
      </motion.div>
    </motion.div>
  );
}