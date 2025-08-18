"use client";

import { useState, useEffect } from "react";

export default function VibeSelector() {
  const [currentVibe, setCurrentVibe] = useState(1);
  const [nextVibe, setNextVibe] = useState(1);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [glitchEffect, setGlitchEffect] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(true);

  const vibeData = [
    { level: 1, name: "Natural", description: "Pure organic vibes" },
    { level: 2, name: "Enhanced", description: "Nature with a twist" },
    { level: 3, name: "Digital", description: "Enter the matrix" },
    { level: 4, name: "Cyber", description: "Full cyberpunk mode" },
    { level: 5, name: "Neon", description: "Electric dreams" },
    { level: 6, name: "Transcendent", description: "Beyond comprehension" },
  ];

  const playLaserSound = (isIncreasing = true) => {
    try {
      const audioContext = new (window.AudioContext ||
        window.webkitAudioContext)();

      // Create laser sound with Web Audio API
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      if (isIncreasing) {
        // Increasing vibes: high frequency that drops (classic laser)
        oscillator.frequency.setValueAtTime(1200, audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(
          200,
          audioContext.currentTime + 0.3,
        );
      } else {
        // Decreasing vibes: low frequency that rises (reverse laser)
        oscillator.frequency.setValueAtTime(200, audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(
          1200,
          audioContext.currentTime + 0.3,
        );
      }

      // Volume envelope
      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(
        0.01,
        audioContext.currentTime + 0.3,
      );

      oscillator.start();
      oscillator.stop(audioContext.currentTime + 0.3);
    } catch (error) {
      console.log("Audio context not supported");
    }
  };

  const handleVibeChange = (newVibe) => {
    if (newVibe === currentVibe || isTransitioning) return;

    // Play laser sound with direction
    const isIncreasing = newVibe > currentVibe;
    playLaserSound(isIncreasing);

    setIsTransitioning(true);
    setGlitchEffect(true);
    setNextVibe(newVibe);
    setImageLoaded(false);

    // Extended glitch effect for more drama
    setTimeout(() => setGlitchEffect(false), 500);

    // Preload the new image
    const img = new Image();
    img.onload = () => {
      setImageLoaded(true);
      // Change vibe once image is loaded, with longer delay for drama
      setTimeout(() => {
        setCurrentVibe(newVibe);
      }, 400);
    };
    img.src = `/vibes${newVibe}.png`;

    // End transition after much longer duration for epic effect
    setTimeout(() => {
      setIsTransitioning(false);
    }, 2000);
  };

  const increaseVibe = () => {
    if (currentVibe < 6) handleVibeChange(currentVibe + 1);
  };

  const decreaseVibe = () => {
    if (currentVibe > 1) handleVibeChange(currentVibe - 1);
  };

  const getVibeStyle = () => {
    return {};
  };

  return (
    <div className="relative">
      {/* Main Image Container */}
      <div className="relative w-full max-w-80 aspect-square mx-auto mb-6 sm:mb-8 rounded-2xl overflow-hidden">
        {/* Futuristic border effect */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 p-1">
          <div className="w-full h-full rounded-xl bg-black/20 backdrop-blur-sm">
            {/* Image */}
            <div
              className={`relative w-full h-full rounded-xl overflow-hidden transition-all duration-1500 ease-out ${
                glitchEffect ? "animate-pulse scale-105" : ""
              }`}
              style={getVibeStyle()}
            >
              {/* Current Image */}
              <img
                src={`/vibes${currentVibe}.png`}
                alt={`Vibe level ${currentVibe}`}
                className={`absolute inset-0 w-full h-full object-cover transition-all duration-1500 ease-in-out ${
                  isTransitioning && !imageLoaded ? "opacity-0 scale-110 blur-lg" : "opacity-100 scale-100 blur-0"
                }`}
              />

              {/* Next Image (for smoother transitions) */}
              {isTransitioning && nextVibe !== currentVibe && (
                <img
                  src={`/vibes${nextVibe}.png`}
                  alt={`Vibe level ${nextVibe}`}
                  className={`absolute inset-0 w-full h-full object-cover transition-all duration-1500 ease-in-out ${
                    imageLoaded ? "opacity-100 scale-100 blur-0" : "opacity-0 scale-90 blur-lg"
                  }`}
                />
              )}

              {/* Enhanced Glitch overlays */}
              {glitchEffect && (
                <>
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/40 to-pink-500/40 animate-ping"></div>
                  <div className="absolute inset-0 bg-gradient-to-l from-purple-500/30 to-yellow-500/30 animate-pulse"></div>
                  <div className="absolute inset-0 bg-gradient-to-br from-green-500/20 to-red-500/20 animate-bounce"></div>
                </>
              )}

              {/* Vertical shimmer effect */}
              {isTransitioning && (
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/90 to-transparent animate-pulse"></div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Vibe Info */}
      <div className="text-center mb-4 sm:mb-6">
        <h3 className="text-xl sm:text-2xl font-bold text-slate-800 mb-2">
          {vibeData[currentVibe - 1].name} Mode
        </h3>
        <p className="text-sm sm:text-base text-slate-600 font-light">
          {vibeData[currentVibe - 1].description}
        </p>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-3 sm:gap-6">
        {/* Decrease Button */}
        <button
          onClick={decreaseVibe}
          disabled={currentVibe <= 1 || isTransitioning}
          className={`group relative w-10 h-10 sm:w-12 sm:h-12 rounded-full transition-all duration-300 ${
            currentVibe <= 1 || isTransitioning
              ? "bg-slate-300 cursor-not-allowed opacity-50"
              : "bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 hover:scale-110 shadow-lg hover:shadow-xl"
          }`}
        >
          <svg
            className="w-5 h-5 sm:w-6 sm:h-6 text-white mx-auto"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={3}
              d="M20 12H4"
            />
          </svg>
          <div className="absolute inset-0 rounded-full bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </button>

        {/* Vibe Level Display */}
        <div className="flex gap-1.5 sm:gap-2">
          {[1, 2, 3, 4, 5, 6].map((level) => (
            <button
              key={level}
              onClick={() => handleVibeChange(level)}
              disabled={isTransitioning}
              className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${
                level <= currentVibe
                  ? level <= 3
                    ? "bg-green-500 shadow-green-500/50"
                    : level <= 5
                      ? "bg-blue-500 shadow-blue-500/50"
                      : "bg-purple-500 shadow-purple-500/50"
                  : "bg-slate-300"
              } ${level <= currentVibe ? "shadow-lg scale-125" : "scale-100"} hover:scale-150`}
            />
          ))}
        </div>

        {/* Increase Button */}
        <button
          onClick={increaseVibe}
          disabled={currentVibe >= 6 || isTransitioning}
          className={`group relative w-10 h-10 sm:w-12 sm:h-12 rounded-full transition-all duration-300 ${
            currentVibe >= 6 || isTransitioning
              ? "bg-slate-300 cursor-not-allowed opacity-50"
              : "bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 hover:scale-110 shadow-lg hover:shadow-xl"
          }`}
        >
          <svg
            className="w-5 h-5 sm:w-6 sm:h-6 text-white mx-auto"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={3}
              d="M12 4v16m8-8H4"
            />
          </svg>
          <div className="absolute inset-0 rounded-full bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </button>
      </div>

      {/* Action Labels */}
      <div className="flex justify-between text-xs sm:text-sm text-slate-600 font-medium mt-3 sm:mt-4 px-2 sm:px-4">
        <span>Decrease Vibes</span>
        <span>Add Vibes</span>
      </div>
    </div>
  );
}
