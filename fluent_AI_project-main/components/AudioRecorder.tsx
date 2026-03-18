// components/AudioRecorder.tsx
"use client";

import React, { forwardRef, useImperativeHandle, useRef } from "react";

export interface AudioRecorderHandle {
  start: () => Promise<void>;
  stop: () => Promise<Blob | null>;
}

interface AudioRecorderProps {
  onSave?: (blob: Blob) => void;
  onLevels?: (levels: number[]) => void;
  fftSize?: number;
  bars?: number;
}

const AudioRecorder = forwardRef<AudioRecorderHandle, AudioRecorderProps>(
  ({ onSave, onLevels, fftSize = 2048, bars = 32 }, ref) => {
    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const audioContextRef = useRef<AudioContext | null>(null);
    const analyserRef = useRef<AnalyserNode | null>(null);
    const dataArrayRef = useRef<Uint8Array | null>(null);
    const streamRef = useRef<MediaStream | null>(null);
    const chunksRef = useRef<Blob[]>([]);
    const animationFrameRef = useRef<number | null>(null);

    async function start() {
      console.log("[AudioRecorder] start() called");
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        console.error("[AudioRecorder] getUserMedia not supported");
        throw new Error("getUserMedia not supported");
      }

      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        console.log("[AudioRecorder] got stream", stream);
        streamRef.current = stream;

        const AudioCtx = (window.AudioContext || (window as any).webkitAudioContext);
        if (!AudioCtx) throw new Error("AudioContext not supported");
        const audioContext = new AudioCtx();
        audioContextRef.current = audioContext;

        const source = audioContext.createMediaStreamSource(stream);
        const analyser = audioContext.createAnalyser();
        analyser.fftSize = fftSize;
        source.connect(analyser);
        analyserRef.current = analyser;

        const bufferLength = analyser.frequencyBinCount;
        const dataArray = new Uint8Array(bufferLength);
        dataArrayRef.current = dataArray;

        // MediaRecorder
        const recorder = new MediaRecorder(stream);
        mediaRecorderRef.current = recorder;
        chunksRef.current = [];

        recorder.ondataavailable = (e) => {
          chunksRef.current.push(e.data);
          console.log("[AudioRecorder] chunk received, size:", e.data.size);
        };

        recorder.onstop = () => {
          console.log("[AudioRecorder] recorder stopped, chunks:", chunksRef.current.length);
          const blob = new Blob(chunksRef.current, { type: "audio/webm" });
          if (onSave) onSave(blob);
        };

        recorder.start();
        console.log("[AudioRecorder] MediaRecorder started, state:", recorder.state);

        // Visualizer loop
        const update = () => {
          if (!analyserRef.current || !dataArrayRef.current) return;
          // Create a new Uint8Array to avoid type issues
          const tempArray = new Uint8Array(dataArrayRef.current.length);
          analyserRef.current.getByteFrequencyData(tempArray);
          // Copy data back
          dataArrayRef.current.set(tempArray);
          // group into bars
          const step = Math.max(1, Math.floor(dataArrayRef.current.length / bars));
          const array = Array.from(dataArrayRef.current);
          const averaged = [];
          for (let i = 0; i < bars; i++) {
            const slice = array.slice(i * step, i * step + step);
            const avg = slice.reduce((a, b) => a + b, 0) / (slice.length || 1) / 255;
            averaged.push(avg);
          }
          if (onLevels) onLevels(averaged);
          animationFrameRef.current = requestAnimationFrame(update);
        };
        update();
      } catch (err) {
        console.error("[AudioRecorder] start() error:", err);
        throw err;
      }
    }

    async function stop() {
      console.log("[AudioRecorder] stop() called");
      // cancel animation
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = null;
      }

      // stop recorder if active
      try {
        if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
          mediaRecorderRef.current.stop();
          console.log("[AudioRecorder] MediaRecorder.stop() called");
        }
      } catch (e) {
        console.warn("[AudioRecorder] stop recorder error:", e);
      }

      // stop tracks
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => {
          try { t.stop(); } catch (e) { /* ignore */ }
        });
        console.log("[AudioRecorder] stream tracks stopped");
      }

      // close audio context safely
      if (audioContextRef.current && audioContextRef.current.state !== "closed") {
        try {
          await audioContextRef.current.close();
          console.log("[AudioRecorder] AudioContext closed");
        } catch (e) {
          console.warn("[AudioRecorder] AudioContext close warning:", e);
        }
      }

      const blob = chunksRef.current.length ? new Blob(chunksRef.current, { type: "audio/webm" }) : null;

      // cleanup internal refs
      mediaRecorderRef.current = null;
      analyserRef.current = null;
      dataArrayRef.current = null;
      streamRef.current = null;
      chunksRef.current = [];

      return blob;
    }

    useImperativeHandle(ref, () => ({ start, stop }));

    React.useEffect(() => {
      return () => {
        if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
        if (streamRef.current) streamRef.current.getTracks().forEach((t) => { try { t.stop(); } catch {} });
        if (audioContextRef.current && audioContextRef.current.state !== "closed") {
          audioContextRef.current.close().catch(() => {});
        }
      };
    }, []);

    return null;
  }
);

AudioRecorder.displayName = "AudioRecorder";
export default AudioRecorder;
