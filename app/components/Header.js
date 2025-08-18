"use client";

import { useEasterEgg } from "./EasterEggProvider";

export default function Header() {
  const { foundEggs, findEgg } = useEasterEgg();
  const isEggFound = foundEggs.includes(1);

  return (
    <header className="text-center fade-in">
      <div className="glass-morphism p-12 mb-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none"></div>

        {/* Hidden Easter Egg 1 - Top right corner */}
        {!isEggFound && (
          <div
            className="absolute top-4 right-4 w-12 h-14 opacity-70 hover:opacity-100 transition-opacity duration-500 cursor-pointer group"
            onClick={() => findEgg(1)}
          >
            <img
              src="/ee1.png"
              alt="🥚"
              className="w-full h-full object-contain group-hover:animate-bounce"
            />
            <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-black/80 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
              Click to collect! 🎉
            </div>
          </div>
        )}

        <div className="relative z-10">
          <h1 className="text-5xl md:text-7xl font-black bg-gradient-to-br from-slate-800 via-slate-700 to-slate-900 bg-clip-text text-transparent mb-6 tracking-tight leading-none">
            Will Etheridge
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-orange-400 to-cyan-500 mx-auto mb-6 rounded-full"></div>
          <p className="text-2xl md:text-3xl text-slate-700 font-medium mb-3 tracking-wide">
            Full-Stack Developer & Vibe Coder
          </p>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto font-light leading-relaxed">
            Application for Capacity Vibe Coder / Product Tester Position
          </p>
        </div>
      </div>
    </header>
  );
}
