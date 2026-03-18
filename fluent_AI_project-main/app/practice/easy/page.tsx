
"use client";

import React, { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Mic, Pause, Play, RotateCcw } from "lucide-react";
import { API_BASE_URL } from "@/lib/config";

export default function PracticeEasyPage() {
  const router = useRouter();
  const [isRecording, setIsRecording] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [recordedAudio, setRecordedAudio] = useState<string | null>(null);
  const [levels, setLevels] = useState<number[]>(Array(32).fill(0));
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const dataArrayRef = useRef<Uint8Array | null>(null);
  const sourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const animationFrameRef = useRef<number | null>(null);

  const paragraph =
    "The sun rises in the east and sets in the west. Birds sing, rivers flow gently, and flowers bloom. Nature surrounds us with light, warmth, and beauty every day.";
  
  const difficulty = "easy";

  // --- Visualize Audio (used for both recording & playback) ---
  const startVisualizer = (analyser: AnalyserNode) => {
    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    const draw = () => {
      analyser.getByteFrequencyData(dataArray);
      const step = Math.floor(dataArray.length / 32);
      const bars = Array.from({ length: 32 }, (_, i) => {
        const slice = dataArray.slice(i * step, (i + 1) * step);
        const avg = slice.reduce((a, b) => a + b, 0) / slice.length / 255;
        return avg;
      });
      setLevels(bars);
      animationFrameRef.current = requestAnimationFrame(draw);
    };

    draw();
  };

  // --- Start Recording ---
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

      const audioContext = new AudioContext();
      audioContextRef.current = audioContext;

      const source = audioContext.createMediaStreamSource(stream);
      const analyser = audioContext.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);

      sourceRef.current = source;
      analyserRef.current = analyser;

      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;
      chunksRef.current = [];

      recorder.ondataavailable = (e) => chunksRef.current.push(e.data);
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        const url = URL.createObjectURL(blob);
        setRecordedAudio(url);
        setAudioBlob(blob);
      };

      recorder.start();
      setIsRecording(true);
      startVisualizer(analyser);
    } catch (err) {
      alert("Please allow microphone access to start recording.");
    }
  };

  // --- Stop Recording ---
  const stopRecording = () => {
    setIsRecording(false);
    if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);

    const recorder = mediaRecorderRef.current;
    if (recorder && recorder.state !== "inactive") recorder.stop();

    if (audioContextRef.current && audioContextRef.current.state !== "closed") {
      audioContextRef.current.close().catch(() => {});
    }
  };

  // --- Start Playback Visualizer ---
  const startPlaybackVisualizer = (audioElement: HTMLAudioElement) => {
    const audioContext = new AudioContext();
    const source = audioContext.createMediaElementSource(audioElement);
    const analyser = audioContext.createAnalyser();
    analyser.fftSize = 256;
    source.connect(analyser);
    analyser.connect(audioContext.destination);
    startVisualizer(analyser);
  };

  // --- Playback Controls ---
  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play();
      setIsPlaying(true);
      startPlaybackVisualizer(audioRef.current);
    }
  };

  const recordAgain = () => {
    setRecordedAudio(null);
    setIsPlaying(false);
    setLevels(Array(32).fill(0));
    setAudioBlob(null);
    setAnalysisResult(null);
  };

  // --- Analyze Audio ---
  const analyzeAudio = async () => {
    if (!audioBlob) {
      alert("No audio recorded to analyze!");
      return;
    }

    console.log("[ANALYZE] Starting analysis...");
    console.log("[ANALYZE] API_BASE_URL:", API_BASE_URL);
    console.log("[ANALYZE] Audio blob size:", audioBlob.size);
    console.log("[ANALYZE] Audio blob type:", audioBlob.type);

    setIsAnalyzing(true);
    try {
      // Quick connectivity check
      console.log("[ANALYZE] Testing connectivity first...");
      const testResponse = await fetch(`${API_BASE_URL}/health`, { method: "GET" });
      console.log("[ANALYZE] Health check status:", testResponse.status);
      
      const formData = new FormData();
      formData.append("file", audioBlob, "recording.webm");
      formData.append("reference_text", paragraph);
      formData.append("difficulty", difficulty);

      console.log("[ANALYZE] FormData created, sending request to:", `${API_BASE_URL}/analyze`);
      console.log("[ANALYZE] Reference text length:", paragraph.length);
      console.log("[ANALYZE] Difficulty:", difficulty);
      
      // Log the exact URL being called
      const analyzeUrl = `${API_BASE_URL}/analyze`;
      console.log("[ANALYZE] Exact URL:", analyzeUrl);
      console.log("[ANALYZE] Request starting at:", new Date().toISOString());

      const response = await fetch(analyzeUrl, {
        method: "POST",
        body: formData,
      });
      
      console.log("[ANALYZE] Request completed at:", new Date().toISOString());

      console.log("[ANALYZE] Response status:", response.status);
      console.log("[ANALYZE] Response headers:", Object.fromEntries(response.headers.entries()));

      if (!response.ok) {
        const errorText = await response.text();
        console.error("[ANALYZE] Error response:", errorText);
        throw new Error(`HTTP error! status: ${response.status}, body: ${errorText}`);
      }

      const result = await response.json();
      console.log("[ANALYZE] Analysis result:", result);
      setAnalysisResult(result);
      
      // Check if user is logged in and save report
      const token = localStorage.getItem("access_token");
      if (token) {
        // Save report for logged-in users
        try {
          const reportResponse = await saveReport(result);
          if (reportResponse?.report_id) {
            await saveAudioFile(reportResponse.report_id);
          }
          console.log("Report and audio saved successfully");
        } catch (error) {
          console.error("Failed to save report:", error);
        }
      } else {
        setShowLoginPrompt(true);
      }
      
      // Navigate to report page with results
      localStorage.setItem("analysisResult", JSON.stringify(result));
      router.push("/reports");
    } catch (error) {
      console.error("Analysis failed:", error);
      alert(`Analysis failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const saveReport = async (reportData: any) => {
    try {
      const token = localStorage.getItem("access_token");
      console.log("Saving report data:", reportData);
      
      const response = await fetch(`${API_BASE_URL}/save-report`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
          ...reportData,
          session_type: reportData.session_type || "practice",
          timestamp: reportData.timestamp || new Date().toISOString()
        })
      });
      
      const result = await response.json();
      console.log("Save report response:", result);
      
      if (result.status !== "success") {
        throw new Error(result.message);
      }
      
      return result;
    } catch (error) {
      console.error("Failed to save report:", error);
      throw error;
    }
  };

  const saveAudioFile = async (reportId: string) => {
    if (!audioBlob) return;
    
    try {
      const token = localStorage.getItem("access_token");
      const formData = new FormData();
      formData.append("file", audioBlob, "recording.webm");
      formData.append("report_id", reportId);
      
      await fetch(`${API_BASE_URL}/save-audio`, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`
        },
        body: formData
      });
    } catch (error) {
      console.error("Failed to save audio:", error);
    }
  };

  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.onended = () => setIsPlaying(false);
  }, []);

  // Cleanup
  useEffect(() => {
    return () => {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
      if (audioContextRef.current && audioContextRef.current.state !== "closed") {
        audioContextRef.current.close().catch(() => {});
      }
    };
  }, []);

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2 }}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden text-white"
    >
      {/* Background */}
      <motion.div
        className="absolute inset-0 -z-10 bg-gradient-to-br from-[#0E0033] via-[#1B004B] to-[#35006B]"
        animate={{ backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"] }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-0 left-0 w-[150%] h-[150%] bg-[radial-gradient(circle_at_20%_20%,rgba(180,0,255,0.12),transparent_70%)] -z-10"
        animate={{ x: ["0%", "-5%", "0%"], y: ["0%", "5%", "0%"] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 right-0 w-[150%] h-[150%] bg-[radial-gradient(circle_at_80%_80%,rgba(0,200,255,0.12),transparent_70%)] -z-10"
        animate={{ x: ["0%", "5%", "0%"], y: ["0%", "-4%", "0%"] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Glass Section */}
      <motion.section
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="relative w-full max-w-4xl bg-[#141429]/70 backdrop-blur-2xl border border-purple-500/30 rounded-3xl p-8 md:p-12 shadow-[0_0_25px_rgba(180,0,255,0.15)] z-10 flex flex-col items-center"
      >
        <h1 className="text-3xl font-extrabold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-[#B44CFF] to-[#00E0FF] self-start">
          Practice — Easy
        </h1>

        {/* Paragraph */}
        <div className="p-6 rounded-2xl bg-[#1A0B2E]/60 border border-purple-500/30 shadow-inner mb-6 text-gray-200 max-w-3xl text-center">
          <p className="text-lg leading-relaxed">{paragraph}</p>
        </div>

        {/* Mic / Visualizer Section */}
        <div className="flex flex-col items-center justify-center w-full mt-4 mb-6">
          <AnimatePresence mode="wait">
            {!isRecording && !recordedAudio && (
              <motion.div
                key="mic"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.7, opacity: 0 }}
                className="p-6 rounded-full bg-gradient-to-br from-[#B44CFF] to-[#00E0FF] shadow-[0_0_25px_rgba(0,224,255,0.6)]"
              >
                <Mic size={52} className="text-black" />
              </motion.div>
            )}

            {(isRecording || isPlaying) && (
              <motion.div
                key="bars"
                className="flex items-center justify-center gap-[5px] w-full h-36"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                {levels.map((v, i) => (
                  <motion.div
                    key={i}
                    className="w-[6px] rounded-full bg-gradient-to-t from-[#B44CFF] via-[#00E0FF] to-[#4B00FF] shadow-[0_0_15px_rgba(0,224,255,0.4)]"
                    animate={{
                      height: `${Math.max(15, v * 150)}px`,
                      y: [0, -v * 10, v * 10, 0],
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: 0.3,
                      ease: "easeInOut",
                    }}
                  />
                ))}
              </motion.div>
            )}

            {recordedAudio && !isPlaying && !isRecording && (
              <motion.div
                key="playback"
                className="flex flex-col items-center justify-center gap-5"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <motion.button
                  onClick={togglePlay}
                  className="p-5 rounded-full bg-gradient-to-br from-[#B44CFF] to-[#00E0FF] shadow-[0_0_20px_rgba(0,224,255,0.6)] hover:scale-105 transition"
                >
                  <Play size={32} className="text-black" />
                </motion.button>
                <audio ref={audioRef} src={recordedAudio} onEnded={() => setIsPlaying(false)} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Buttons Row */}
        <div className="flex justify-between items-center w-full mt-2">
          {!recordedAudio ? (
            <motion.button
              onClick={isRecording ? stopRecording : startRecording}
              className={`px-6 py-2 rounded-full font-semibold transition-all ${
                isRecording
                  ? "bg-gradient-to-r from-[#FF007A] to-[#FF00FF] text-black shadow-[0_0_15px_rgba(255,0,255,0.4)]"
                  : "bg-gradient-to-r from-[#B44CFF] to-[#00E0FF] text-black shadow-[0_0_15px_rgba(180,0,255,0.4)]"
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {isRecording ? "⏹ Stop" : "🎙️ Start Recording"}
            </motion.button>
          ) : (
            <div className="flex gap-2">
              <motion.button
                onClick={recordAgain}
                className="px-6 py-2 rounded-full font-semibold bg-gradient-to-r from-[#00E0FF] to-[#B44CFF] text-black shadow-[0_0_15px_rgba(0,255,255,0.4)] hover:scale-105 transition"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <RotateCcw size={18} className="inline mr-2" />
                Record Again
              </motion.button>
              
              <motion.button
                onClick={() => {
                  const audio = new Audio(recordedAudio);
                  audio.play();
                }}
                className="px-6 py-2 rounded-full font-semibold bg-gradient-to-r from-[#FF00FF] to-[#B44CFF] text-black shadow-[0_0_15px_rgba(255,0,255,0.4)] hover:scale-105 transition"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                🔊 Play
              </motion.button>
            </div>
          )}

          <motion.button
            onClick={analyzeAudio}
            disabled={!audioBlob || isAnalyzing}
            className={`px-6 py-2 rounded-full font-semibold shadow-[0_0_15px_rgba(0,255,255,0.4)] hover:scale-105 transition ${
              !audioBlob || isAnalyzing 
                ? "bg-gray-500 text-gray-300 cursor-not-allowed" 
                : "bg-gradient-to-r from-[#00E0FF] to-[#B44CFF] text-black"
            }`}
          >
            {isAnalyzing ? "Analyzing..." : "Analyze"}
          </motion.button>
        </div>

        {/* Debug Test Button */}
        <div className="mt-4 flex gap-2 justify-center">
          <button
            onClick={async () => {
              try {
                console.log("[TEST] Testing backend connection...");
                const response = await fetch(`${API_BASE_URL}/test`);
                const result = await response.json();
                console.log("[TEST] Backend test result:", result);
                alert(`Backend test: ${result.status} - ${result.message}`);
              } catch (error) {
                console.error("[TEST] Backend test failed:", error);
                alert(`Backend test failed: ${error}`);
              }
            }}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm"
          >
            Test Backend
          </button>
          
          <button
            onClick={async () => {
              if (!audioBlob) {
                alert("No audio to test with!");
                return;
              }
              try {
                console.log("[TEST] Testing file upload...");
                const formData = new FormData();
                formData.append("file", audioBlob, "test.webm");
                const response = await fetch(`${API_BASE_URL}/test-upload`, {
                  method: "POST",
                  body: formData,
                });
                const result = await response.json();
                console.log("[TEST] Upload test result:", result);
                alert(`Upload test: ${result.status} - Size: ${result.size} bytes`);
              } catch (error) {
                console.error("[TEST] Upload test failed:", error);
                alert(`Upload test failed: ${error}`);
              }
            }}
            className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm"
          >
            Test Upload
          </button>
        </div>

        {/* Login Prompt for Guests */}
        {showLoginPrompt && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 p-4 bg-[#1A0B2E]/60 border border-yellow-500/30 rounded-lg text-center"
          >
            <p className="text-yellow-300 mb-3">Want to save your results and track progress?</p>
            <div className="flex gap-3 justify-center">
              <button
                onClick={() => router.push("/login")}
                className="px-4 py-2 bg-gradient-to-r from-[#00E0FF] to-[#B44CFF] text-black font-semibold rounded-lg"
              >
                Login to Save
              </button>
              <button
                onClick={() => setShowLoginPrompt(false)}
                className="px-4 py-2 bg-gray-600 text-white rounded-lg"
              >
                Continue as Guest
              </button>
            </div>
          </motion.div>
        )}
      </motion.section>

      {/* Navigation Buttons */}
      <div className="fixed bottom-6 left-6 flex gap-3">
        <motion.button
          onClick={() => router.push("/practice")}
          className="px-6 py-2 rounded-full bg-gradient-to-r from-[#B44CFF] to-[#00E0FF] text-black font-semibold shadow-[0_0_15px_rgba(180,0,255,0.4)] hover:scale-105 transition"
        >
          ← Back
        </motion.button>
        
        {typeof window !== 'undefined' && localStorage.getItem("access_token") && (
          <motion.button
            onClick={() => router.push("/reports")}
            className="px-6 py-2 rounded-full bg-gradient-to-r from-[#00E0FF] to-[#B44CFF] text-black font-semibold shadow-[0_0_15px_rgba(0,255,255,0.4)] hover:scale-105 transition"
          >
            📊 My Reports
          </motion.button>
        )}
      </div>
    </motion.main>
  );
}
