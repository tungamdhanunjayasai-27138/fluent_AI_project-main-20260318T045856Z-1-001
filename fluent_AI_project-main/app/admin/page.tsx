"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

interface User {
  username: string;
  email: string;
  role: string;
  created_at: string;
  last_login: string | null;
  total_reports: number;
  total_audio_files: number;
}

export default function AdminPage() {
  const router = useRouter();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (!user) {
      router.push("/login");
      return;
    }

    const userData = JSON.parse(user);
    if (userData.role !== "admin") {
      router.push("/welcome");
      return;
    }

    fetchUsers();
  }, [router]);

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem("access_token");
      const response = await fetch("http://localhost:8000/admin/users", {
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });

      const result = await response.json();
      if (result.status === "success") {
        setUsers(result.users);
      } else {
        setError(result.message);
      }
    } catch (error) {
      setError("Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  const deleteUser = async (username: string) => {
    if (!confirm(`Are you sure you want to delete user "${username}"?`)) {
      return;
    }

    try {
      const token = localStorage.getItem("access_token");
      const response = await fetch(`http://localhost:8000/admin/users/${username}`, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });

      const result = await response.json();
      if (result.status === "success") {
        setUsers(users.filter(u => u.username !== username));
      } else {
        alert(result.message);
      }
    } catch (error) {
      alert("Failed to delete user");
    }
  };

  const deleteReports = async (username: string) => {
    if (!confirm(`Delete all reports for "${username}"?`)) return;

    try {
      const token = localStorage.getItem("access_token");
      const response = await fetch(`http://localhost:8000/admin/reports/${username}`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${token}` }
      });

      const result = await response.json();
      if (result.status === "success") {
        fetchUsers(); // Refresh data
      } else {
        alert(result.message);
      }
    } catch (error) {
      alert("Failed to delete reports");
    }
  };

  const deleteRecordings = async (username: string) => {
    if (!confirm(`Delete all recordings for "${username}"?`)) return;

    try {
      const token = localStorage.getItem("access_token");
      const response = await fetch(`http://localhost:8000/admin/recordings/${username}`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${token}` }
      });

      const result = await response.json();
      if (result.status === "success") {
        fetchUsers(); // Refresh data
      } else {
        alert(result.message);
      }
    } catch (error) {
      alert("Failed to delete recordings");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0E0033] to-[#310061] text-white">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="min-h-screen bg-gradient-to-br from-[#0E0033] to-[#310061] text-white p-8"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#00E0FF] to-[#B44CFF]">
            Admin Dashboard
          </h1>
          <button
            onClick={() => router.push("/welcome")}
            className="px-6 py-2 bg-gradient-to-r from-[#00E0FF] to-[#B44CFF] text-black font-semibold rounded-lg"
          >
            Back to Home
          </button>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-500/20 border border-red-500/50 rounded-lg text-red-300">
            {error}
          </div>
        )}

        <div className="bg-[#0E0E1F]/70 backdrop-blur-xl border border-cyan-400/40 rounded-3xl p-8">
          <h2 className="text-2xl font-semibold mb-6">User Management</h2>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-600">
                  <th className="pb-3">Username</th>
                  <th className="pb-3">Email</th>
                  <th className="pb-3">Role</th>
                  <th className="pb-3">Created</th>
                  <th className="pb-3">Last Login</th>
                  <th className="pb-3">Reports</th>
                  <th className="pb-3">Audio Files</th>
                  <th className="pb-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.username} className="border-b border-gray-700">
                    <td className="py-3">{user.username}</td>
                    <td className="py-3">{user.email}</td>
                    <td className="py-3">
                      <span className={`px-2 py-1 rounded text-xs ${
                        user.role === 'admin' ? 'bg-red-500/20 text-red-300' : 'bg-blue-500/20 text-blue-300'
                      }`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="py-3">{new Date(user.created_at).toLocaleDateString()}</td>
                    <td className="py-3">
                      {user.last_login ? new Date(user.last_login).toLocaleDateString() : 'Never'}
                    </td>
                    <td className="py-3">{user.total_reports}</td>
                    <td className="py-3">{user.total_audio_files}</td>
                    <td className="py-3">
                      {user.username !== 'admin' && (
                        <div className="flex gap-1">
                          <button
                            onClick={() => deleteReports(user.username)}
                            className="px-2 py-1 bg-yellow-500/20 text-yellow-300 rounded hover:bg-yellow-500/30 transition text-xs"
                          >
                            Clear Reports
                          </button>
                          <button
                            onClick={() => deleteRecordings(user.username)}
                            className="px-2 py-1 bg-orange-500/20 text-orange-300 rounded hover:bg-orange-500/30 transition text-xs"
                          >
                            Clear Audio
                          </button>
                          <button
                            onClick={() => deleteUser(user.username)}
                            className="px-2 py-1 bg-red-500/20 text-red-300 rounded hover:bg-red-500/30 transition text-xs"
                          >
                            Delete User
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#1A0B2E]/60 border border-purple-500/30 rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-2">Total Users</h3>
              <p className="text-3xl font-bold text-purple-400">{users.length}</p>
            </div>
            <div className="bg-[#1A0B2E]/60 border border-cyan-500/30 rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-2">Total Reports</h3>
              <p className="text-3xl font-bold text-cyan-400">
                {users.reduce((sum, user) => sum + user.total_reports, 0)}
              </p>
            </div>
            <div className="bg-[#1A0B2E]/60 border border-green-500/30 rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-2">Total Audio Files</h3>
              <p className="text-3xl font-bold text-green-400">
                {users.reduce((sum, user) => sum + user.total_audio_files, 0)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.main>
  );
}