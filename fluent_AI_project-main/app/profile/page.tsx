"use client";
import { useRouter } from "next/navigation";
import React from "react";
import { motion } from "framer-motion";

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = React.useState<any>(null);
  const [username, setUsername] = React.useState("");
  const [isEditing, setIsEditing] = React.useState(false);
  const [reports, setReports] = React.useState([]);

  React.useEffect(() => {
    const token = localStorage.getItem("access_token");
    const userData = localStorage.getItem("user");
    
    if (!token || !userData) {
      router.push("/login");
      return;
    }
    
    const parsedUser = JSON.parse(userData);
    setUser(parsedUser);
    setUsername(parsedUser.username);
    
    fetchReports();
  }, [router]);

  const fetchReports = async () => {
    try {
      const token = localStorage.getItem("access_token");
      const response = await fetch("http://localhost:8000/my-reports", {
        headers: { "Authorization": `Bearer ${token}` }
      });
      const result = await response.json();
      if (result.status === "success") {
        setReports(result.reports);
      }
    } catch (error) {
      console.error("Failed to fetch reports:", error);
    }
  };

  const updateUsername = async () => {
    try {
      const token = localStorage.getItem("access_token");
      const response = await fetch("http://localhost:8000/update-profile", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ username })
      });
      
      const result = await response.json();
      if (result.status === "success") {
        const updatedUser = { ...user, username };
        setUser(updatedUser);
        localStorage.setItem("user", JSON.stringify(updatedUser));
        setIsEditing(false);
      } else {
        alert(result.message);
      }
    } catch (error) {
      alert("Failed to update username");
    }
  };

  const calculateStats = () => {
    const totalSessions = reports.length;
    const avgFluency = reports.length > 0 ? 
      reports.reduce((sum: number, r: any) => sum + r.fluency_score, 0) / reports.length : 0;
    const avgPronunciation = reports.length > 0 ? 
      reports.reduce((sum: number, r: any) => sum + r.pronunciation_score, 0) / reports.length : 0;
    
    return { totalSessions, avgFluency, avgPronunciation };
  };

  if (!user) return null;

  const stats = calculateStats();

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2 }}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden text-white p-8"
    >
      <motion.div
        className="absolute inset-0 -z-10 bg-gradient-to-br from-[#08001F] via-[#1B004B] to-[#4B0082]"
        animate={{ backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"] }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-4xl bg-[#141429]/70 backdrop-blur-xl border border-cyan-400/30 rounded-3xl p-8 shadow-[0_0_25px_rgba(0,255,255,0.15)]"
      >
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#00E0FF] to-[#B44CFF]">
            Profile Dashboard
          </h1>
          <button
            onClick={() => router.push("/welcome")}
            className="px-6 py-2 bg-gradient-to-r from-[#00E0FF] to-[#B44CFF] text-black font-semibold rounded-lg"
          >
            ← Back
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-[#0E0E1F]/70 border border-purple-500/30 rounded-2xl p-6">
            <h2 className="text-2xl font-semibold mb-4 text-cyan-300">User Information</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-gray-300 mb-2">Username</label>
                {isEditing ? (
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="flex-1 px-3 py-2 bg-[#1A0B2E]/60 border border-cyan-400/30 rounded-lg text-white"
                    />
                    <button
                      onClick={updateUsername}
                      className="px-4 py-2 bg-green-500/20 text-green-400 rounded-lg hover:bg-green-500/30"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => {
                        setUsername(user.username);
                        setIsEditing(false);
                      }}
                      className="px-4 py-2 bg-gray-500/20 text-gray-400 rounded-lg hover:bg-gray-500/30"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <div className="flex justify-between items-center">
                    <span className="text-lg text-white">{user.username}</span>
                    <button
                      onClick={() => setIsEditing(true)}
                      className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded hover:bg-blue-500/30"
                    >
                      Edit
                    </button>
                  </div>
                )}
              </div>
              
              <div>
                <label className="block text-gray-300 mb-2">Email</label>
                <span className="text-lg text-white">{user.email}</span>
                <p className="text-sm text-gray-400 mt-1">Email cannot be changed</p>
              </div>
              
              <div>
                <label className="block text-gray-300 mb-2">Role</label>
                <span className={`px-2 py-1 rounded text-sm ${
                  user.role === 'admin' ? 'bg-red-500/20 text-red-300' : 'bg-blue-500/20 text-blue-300'
                }`}>
                  {user.role}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-[#0E0E1F]/70 border border-purple-500/30 rounded-2xl p-6">
            <h2 className="text-2xl font-semibold mb-4 text-cyan-300">Statistics</h2>
            
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-300">Total Sessions:</span>
                <span className="text-xl font-bold text-cyan-400">{stats.totalSessions}</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-300">Avg Fluency Score:</span>
                <span className="text-xl font-bold text-green-400">{stats.avgFluency.toFixed(1)}%</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-300">Avg Pronunciation:</span>
                <span className="text-xl font-bold text-purple-400">{stats.avgPronunciation.toFixed(1)}%</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-300">Member Since:</span>
                <span className="text-white">{new Date(user.created_at).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex gap-4 justify-center">
          <button
            onClick={() => router.push("/reports")}
            className="px-6 py-3 bg-gradient-to-r from-[#B44CFF] to-[#00E0FF] text-black font-semibold rounded-lg"
          >
            📊 View Reports
          </button>
          <button
            onClick={() => router.push("/practice")}
            className="px-6 py-3 bg-gradient-to-r from-[#00E0FF] to-[#B44CFF] text-black font-semibold rounded-lg"
          >
            🎤 Start Practice
          </button>
          <button
            onClick={() => {
              localStorage.removeItem("access_token");
              localStorage.removeItem("user");
              router.push("/login");
            }}
            className="px-6 py-3 bg-gradient-to-r from-[#FF6B6B] to-[#FF8E53] text-black font-semibold rounded-lg"
          >
            Logout
          </button>
        </div>
      </motion.div>
    </motion.main>
  );
}