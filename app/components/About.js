"use client";

import VibeSelector from "./VibeSelector";
import { useEasterEgg } from "./EasterEggProvider";

export default function About() {
  const { foundEggs, findEgg } = useEasterEgg();
  const isEggFound = foundEggs.includes(3);
  return (
    <section className="fade-in-delay">
      <div className="glass-morphism p-4 lg:p-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none"></div>
        <div className="relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-black text-slate-800 mb-6 tracking-tight">
              About Me
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-orange-400 to-cyan-500 mx-auto mb-6 rounded-full"></div>
          </div>
          <div className="max-w-7xl mx-auto">
            {/* Mobile Vibe Selector (shows on mobile only) */}
            <div className="lg:hidden mb-8 -mx-2 sm:mx-0">
              <div className="glass-morphism-subtle p-4 sm:p-6 text-center">
                <h3 className="text-xl font-bold text-slate-800 mb-4 relative inline-block">
                  Interactive Vibe Mode
                  {/* Easter Egg 3 - Next to Interactive Vibe Mode text (Mobile) */}
                  {!isEggFound && (
                    <div
                      className="absolute -right-12 top-1/2 transform -translate-y-1/2 w-10 h-12 opacity-80 hover:opacity-100 transition-opacity duration-500 cursor-pointer group"
                      onClick={() => findEgg(3)}
                    >
                      <img
                        src="/ee3.png"
                        alt="🥚"
                        className="w-full h-full object-contain group-hover:animate-pulse"
                      />
                      <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-black/80 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                        Click to collect! 🎉
                      </div>
                    </div>
                  )}
                </h3>
                <p className="text-sm text-slate-600 mb-6 font-light">
                  Experience my different coding personalities - from natural
                  problem-solver to full cyberpunk developer
                </p>
                <VibeSelector />
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-start">
              {/* Left Column - Photo and Vibe Selector (desktop only) */}
              <div className="hidden lg:block">
                <div className="glass-morphism-subtle p-8 text-center">
                  <h3 className="text-2xl font-bold text-slate-800 mb-6 relative inline-block">
                    Interactive Vibe Mode
                    {/* Easter Egg 3 - Next to Interactive Vibe Mode text (Desktop) */}
                    {!isEggFound && (
                      <div
                        className="absolute -right-12 top-1/2 transform -translate-y-1/2 w-12 h-14 opacity-80 hover:opacity-100 transition-opacity duration-500 cursor-pointer group"
                        onClick={() => findEgg(3)}
                      >
                        <img
                          src="/ee3.png"
                          alt="🥚"
                          className="w-full h-full object-contain group-hover:animate-pulse"
                        />
                        <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-black/80 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                          Click to collect! 🎉
                        </div>
                      </div>
                    )}
                  </h3>
                  <p className="text-base text-slate-600 mb-8 font-light">
                    Experience my different coding personalities - from natural
                    problem-solver to full cyberpunk developer
                  </p>
                  <VibeSelector />
                </div>
              </div>

              {/* Right Column - Text and Info Cards */}
              <div className="space-y-6 lg:space-y-8">
                <div className="space-y-4 sm:space-y-6">
                  {/* Why I'd love this role*/}
                  <h3 className="text-2xl font-bold text-slate-800 mb-4">
                    Why I'd love this role
                  </h3>
                  <p className="text-slate-700 text-lg sm:text-xl leading-relaxed font-light">
                    I’m excited about this role because building apps is what I
                    love most. It’s the kind of work that feels like play to me.
                    I enjoy taking an idea from an initial concept through to an
                    end product. AI tools have been crucial in allowing me to
                    launch products and have massively increased my productivity
                    as a self-taught dev.
                  </p>
                  <p className="text-slate-700 text-lg sm:text-xl leading-relaxed font-light">
                    Working at Capacity would allow me to combine my passion for
                    building and experimenting with a chance at making a real
                    impact. I’d love to learn from experienced builders while
                    contributing to a product that’s at the forefront of
                    AI-powered development.
                  </p>
                  {/* My background*/}
                  <h3 className="text-2xl font-bold text-slate-800 mb-4 mt-8">
                    My background
                  </h3>
                  <p className="text-slate-700 text-lg sm:text-xl leading-relaxed font-light">
                    I began my career far from tech, graduating from London’s
                    Royal Academy of Music before spending my 20s in sales and
                    marketing. During COVID, I built my first project, Origin
                    Thread. This was an NFT-backed clothing brand where each
                    item carried a token with sourcing details and a creation
                    video. That experience pushed me to learn to code through
                    Codecademy and led to my first pro dev gig building a
                    product info app for a UK furniture startup.
                  </p>
                  <p className="text-slate-700 text-lg sm:text-xl leading-relaxed font-light">
                    Early AI tools were key to making it possible, and they
                    kindled my passion for building. I'm curious, creative,
                    adaptable, and a clear communicator across different
                    mediums. I believe my non-technical background and
                    self-taught path will allow me to bridge the gap between
                    your engineers and end users.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
