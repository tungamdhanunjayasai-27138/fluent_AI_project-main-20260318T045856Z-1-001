"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { API_BASE_URL } from "@/lib/config";

interface Report {
  transcript: string;
  reference_text: string;
  difficulty: string;
  fluency_score: number;
  pronunciation_score: number;
  words_correct: string[];
  words_missed: string[];
  ai_feedback: string;
  timestamp: string;
  saved_at: string;
  audio_id?: string;
}

export default function ReportsPage() {
  const router = useRouter();
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (!token) {
      router.push("/login");
      return;
    }
    fetchReports();
  }, [router]);

  const handleAuthError = () => {
    localStorage.removeItem("access_token");
    router.push("/login");
  };

  const fetchReports = async () => {
    try {
      const token = localStorage.getItem("access_token");
      console.log("Fetching reports with token:", token ? "Present" : "Missing");
      
      if (!token) {
        setError("No authentication token found");
        setLoading(false);
        return;
      }
      
      const response = await fetch(`${API_BASE_URL}/my-reports`, {
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json"
        }
      });

      console.log("Reports response status:", response.status);
      
      if (response.status === 401) {
        handleAuthError();
        return;
      }
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const result = await response.json();
      console.log("Reports response:", result);
      
      if (result.status === "success") {
        setReports(result.reports.reverse()); // Show newest first
      } else {
        setError(result.message || "Failed to fetch reports");
        if (result.message?.includes("Invalid token")) {
          handleAuthError();
        }
      }
    } catch (error) {
      console.error("Fetch reports error:", error);
      setError(`Failed to fetch reports: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const playAudio = async (audioId: string) => {
    try {
      const token = localStorage.getItem("access_token");
      const response = await fetch(`${API_BASE_URL}/audio/${audioId}`, {
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });

      if (response.ok && response.headers.get('content-type')?.includes('audio')) {
        const audioBlob = await response.blob();
        const audioUrl = URL.createObjectURL(audioBlob);
        const audio = new Audio(audioUrl);
        audio.play().catch(() => alert("Failed to play audio"));
      } else {
        const result = await response.json().catch(() => ({}));
        alert(result.message || "Audio recording not available for this session");
      }
    } catch (error) {
      console.error("Play audio error:", error);
      alert("Audio recording not available");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0E0033] to-[#310061] text-white">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-400 mx-auto mb-4"></div>
          <div className="text-xl mb-2">Loading your reports...</div>
          <div className="text-sm text-gray-400">Fetching data from server</div>
        </div>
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
            My Reports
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
            <p className="font-semibold">Error:</p>
            <p>{error}</p>
            <div className="mt-2 text-xs text-gray-400">
              <p>API URL: {API_BASE_URL}</p>
              <p>Token: {localStorage.getItem("access_token") ? "Present" : "Missing"}</p>
            </div>
            <button
              onClick={() => {
                setError("");
                setLoading(true);
                fetchReports();
              }}
              className="mt-2 px-4 py-2 bg-red-500/30 hover:bg-red-500/50 rounded-lg transition"
            >
              Retry
            </button>
          </div>
        )}

        {reports.length === 0 && !error ? (
          <div className="text-center py-12">
            <p className="text-xl text-gray-400 mb-4">No reports found</p>
            <div className="mb-4 text-sm text-gray-500">
              <p>You haven't completed any practice sessions yet.</p>
              <p>Complete a practice session to see your reports here.</p>
            </div>
            <button
              onClick={() => router.push("/practice")}
              className="px-6 py-3 bg-gradient-to-r from-[#00E0FF] to-[#B44CFF] text-black font-semibold rounded-lg"
            >
              Start Your First Practice
            </button>
          </div>
        ) : reports.length > 0 ? (
          <div className="grid gap-6">
            {reports.map((report, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-[#0E0E1F]/70 backdrop-blur-xl border border-cyan-400/40 rounded-3xl p-6"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-semibold capitalize">{report.difficulty} Level</h3>
                    <p className="text-gray-400 text-sm">
                      {new Date(report.saved_at).toLocaleString()}
                    </p>
                  </div>
                  <div className="flex gap-4">
                    <div className="text-center">
                      <p className="text-sm text-gray-400">Fluency</p>
                      <p className="text-2xl font-bold text-cyan-400">{report.fluency_score}%</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-gray-400">Pronunciation</p>
                      <p className="text-2xl font-bold text-purple-400">{report.pronunciation_score}%</p>
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <h4 className="font-semibold text-green-300 mb-2">What You Said:</h4>
                    <p className="text-sm bg-[#1A0B2E]/60 p-3 rounded-lg">{report.transcript}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-blue-300 mb-2">Reference Text:</h4>
                    <p className="text-sm bg-[#1A0B2E]/60 p-3 rounded-lg">{report.reference_text}</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <h4 className="font-semibold text-green-300 mb-2">Words Correct ({report.words_correct.length}):</h4>
                    <div className="flex flex-wrap gap-1">
                      {report.words_correct.slice(0, 10).map((word, i) => (
                        <span key={i} className="bg-green-500/20 text-green-300 px-2 py-1 rounded text-xs">
                          ✓ {word}
                        </span>
                      ))}
                      {report.words_correct.length > 10 && (
                        <span className="text-gray-400 text-xs">+{report.words_correct.length - 10} more</span>
                      )}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-red-300 mb-2">Words Missed ({report.words_missed.length}):</h4>
                    <div className="flex flex-wrap gap-1">
                      {report.words_missed.slice(0, 10).map((word, i) => (
                        <span key={i} className="bg-red-500/20 text-red-300 px-2 py-1 rounded text-xs">
                          ✗ {word}
                        </span>
                      ))}
                      {report.words_missed.length > 10 && (
                        <span className="text-gray-400 text-xs">+{report.words_missed.length - 10} more</span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <h4 className="font-semibold text-purple-300 mb-2">AI Feedback:</h4>
                  <p className="text-sm bg-[#1A0B2E]/60 p-3 rounded-lg">{report.ai_feedback}</p>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={() => report.audio_id ? playAudio(report.audio_id) : alert('No audio recording available')}
                    className={`px-4 py-2 rounded-lg font-semibold transition ${
                      report.audio_id 
                        ? 'bg-gradient-to-r from-[#00E0FF] to-[#B44CFF] text-black hover:opacity-90' 
                        : 'bg-gray-600 text-gray-300 cursor-not-allowed'
                    }`}
                    disabled={!report.audio_id}
                  >
                    🔊 {report.audio_id ? 'Play Recording' : 'No Recording'}
                  </button>
                  <button
                    onClick={() => setSelectedReport(selectedReport === report ? null : report)}
                    className="px-4 py-2 bg-[#1A0B2E]/60 border border-purple-500/30 text-purple-300 rounded-lg hover:bg-[#1A0B2E]/80 transition"
                  >
                    {selectedReport === report ? "Hide Details" : "View Details"}
                  </button>
                </div>

                {selectedReport === report && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="mt-4 pt-4 border-t border-gray-600"
                  >
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <h5 className="font-semibold mb-2">All Correct Words:</h5>
                        <div className="flex flex-wrap gap-1">
                          {report.words_correct.map((word, i) => (
                            <span key={i} className="bg-green-500/20 text-green-300 px-2 py-1 rounded text-xs">
                              {word}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h5 className="font-semibold mb-2">All Missed Words:</h5>
                        <div className="flex flex-wrap gap-1">
                          {report.words_missed.map((word, i) => (
                            <span key={i} className="bg-red-500/20 text-red-300 px-2 py-1 rounded text-xs">
                              {word}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        ) : null}
      </div>
    </motion.main>
  );
}