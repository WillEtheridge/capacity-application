"use client";

import { useEffect, useState, useRef } from "react";

export default function PrizePage() {
  const [showPlayButton, setShowPlayButton] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    // Audio autoplay is much more reliable than video
    const attemptAutoplay = async () => {
      try {
        audio.volume = 1.0;
        audio.currentTime = 0;

        const playPromise = audio.play();
        if (playPromise !== undefined) {
          await playPromise;
          console.log("🎉 RICKROLL AUDIO AUTOPLAY SUCCESS!");
          setIsPlaying(true);
          setShowPlayButton(false);
        }
      } catch (error) {
        console.log("Audio autoplay blocked, will try on user interaction");
        setShowPlayButton(true);
      }
    };

    // Try autoplay immediately
    attemptAutoplay();

    // Also try after audio is loaded
    const onCanPlay = () => {
      if (audio.paused) attemptAutoplay();
    };

    const onPlaying = () => {
      setIsPlaying(true);
      setShowPlayButton(false);
      console.log("🎵 RICKROLL AUDIO IS PLAYING!");
    };

    const onPause = () => {
      setIsPlaying(false);
    };

    audio.addEventListener("canplaythrough", onCanPlay);
    audio.addEventListener("playing", onPlaying);
    audio.addEventListener("pause", onPause);

    // Capture user interaction for guaranteed play
    const handleUserInteraction = () => {
      if (audio.paused) {
        audio.volume = 1.0;
        audio
          .play()
          .then(() => {
            setIsPlaying(true);
            setShowPlayButton(false);
          })
          .catch(() => {});
      }
    };

    // Listen for any user activity
    const events = ["click", "keydown", "scroll", "mousemove", "touchstart"];
    events.forEach((event) => {
      window.addEventListener(event, handleUserInteraction, { once: true });
    });

    return () => {
      audio.removeEventListener("canplaythrough", onCanPlay);
      audio.removeEventListener("playing", onPlaying);
      audio.removeEventListener("pause", onPause);
      events.forEach((event) => {
        window.removeEventListener(event, handleUserInteraction);
      });
    };
  }, []);

  const handleManualPlay = () => {
    const audio = audioRef.current;
    if (audio) {
      audio.volume = 1.0;
      audio.play();
      setIsPlaying(true);
      setShowPlayButton(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-400 via-pink-500 to-purple-600 flex flex-col items-center justify-center p-4">
      <div className="text-center mb-8">
        <h1 className="text-4xl md:text-6xl font-black text-white mb-4 animate-bounce">
          🎉 CONGRATULATIONS! 🎉
        </h1>
        <p className="text-xl md:text-2xl text-white/90 mb-6">
          You found all the Easter eggs! Here's your prize:
        </p>
        <div className="bg-white/20 backdrop-blur-lg border border-white/30 p-6 rounded-2xl">
          <p className="text-lg text-slate-800 font-semibold">
            🎵 Some epic tunes to code to! 🎵
          </p>
        </div>
      </div>

      {/* Hidden audio element for Rick Roll */}
      <audio ref={audioRef} preload="auto" loop>
        <source src="/rickroll.mp3" type="audio/mpeg" />
        Your browser does not support the audio element.
      </audio>

      <div className="w-full max-w-4xl aspect-video rounded-2xl overflow-hidden shadow-2xl relative bg-gradient-to-br from-red-500 via-purple-600 to-blue-600">
        {/* Rick Roll Visual Display */}
        <div className="w-full h-full flex flex-col items-center justify-center text-center p-8 relative overflow-hidden">
          {/* Animated background */}
          <div className="absolute inset-0 opacity-20">
            <div className="w-full h-full bg-gradient-to-r from-red-500 via-purple-500 to-blue-500 animate-pulse"></div>
            {isPlaying && (
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-400 via-red-500 to-pink-600 animate-spin-slow opacity-30"></div>
            )}
          </div>
        </div>

        {/* Manual play button overlay if autoplay fails */}
        {showPlayButton && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <button
              onClick={handleManualPlay}
              className="bg-red-600 hover:bg-red-700 text-white p-6 rounded-full shadow-2xl transform hover:scale-110 transition-all duration-300"
            >
              <div className="flex items-center gap-3">
                <svg
                  className="w-8 h-8"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
                <span className="font-bold">Start the Music!</span>
              </div>
            </button>
          </div>
        )}
      </div>

      <div className="mt-8 text-center">
        <button
          onClick={() => window.close()}
          className="bg-white/20 backdrop-blur-lg border border-white/30 px-6 py-3 rounded-full text-white font-semibold hover:scale-105 transition-transform duration-300"
        >
          Close Window
        </button>
      </div>
    </div>
  );
}
