'use client';

import VibeSelector from "./VibeSelector";
import { useEasterEgg } from './EasterEggProvider';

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
                      className="absolute -right-12 top-1/2 transform -translate-y-1/2 w-8 h-10 opacity-55 hover:opacity-100 transition-opacity duration-500 cursor-pointer group"
                      onClick={() => findEgg(3)}
                    >
                      <img src="/ee3.png" alt="🥚" className="w-full h-full object-contain group-hover:animate-pulse" />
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
                        className="absolute -right-12 top-1/2 transform -translate-y-1/2 w-10 h-12 opacity-55 hover:opacity-100 transition-opacity duration-500 cursor-pointer group"
                        onClick={() => findEgg(3)}
                      >
                        <img src="/ee3.png" alt="🥚" className="w-full h-full object-contain group-hover:animate-pulse" />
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
                  <p className="text-slate-700 text-lg sm:text-xl leading-relaxed font-light">
                    I'm a passionate full-stack developer who loves building
                    products that solve real problems. From helping my
                    girlfriend discover new poems to automating support
                    workflows for businesses, I thrive on turning ideas into
                    working solutions.
                  </p>
                  <p className="text-slate-700 text-lg sm:text-xl leading-relaxed font-light">
                    With experience across web development, mobile apps, and
                    AI-powered tools, I bring both technical expertise and
                    product thinking to every project I work on.
                  </p>
                </div>

                <div className="flex flex-wrap justify-center lg:justify-start gap-3 pt-4">
                  {[
                    "React",
                    "Next.js",
                    "Node.js",
                    "Python",
                    "TypeScript",
                    "AI/ML",
                    "Product Strategy",
                  ].map((skill, index) => (
                    <span
                      key={skill}
                      className="glass-morphism-subtle px-4 py-2 text-slate-700 font-medium text-sm rounded-full transition-all duration-300 hover:scale-105"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="grid gap-6 mt-8">
                  <div className="glass-morphism-subtle p-6 group hover:scale-105 transition-all duration-300">
                    <div className="flex items-center mb-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mr-3 shrink-0">
                        <svg
                          className="w-5 h-5 text-white"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                          />
                        </svg>
                      </div>
                      <h3 className="text-slate-800 font-bold text-lg">
                        Technologies
                      </h3>
                    </div>
                    <p className="text-slate-600 leading-relaxed">
                      Full-stack web & mobile development with modern frameworks
                    </p>
                  </div>

                  <div className="glass-morphism-subtle p-6 group hover:scale-105 transition-all duration-300">
                    <div className="flex items-center mb-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center mr-3 shrink-0">
                        <svg
                          className="w-5 h-5 text-white"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M13 10V3L4 14h7v7l9-11h-7z"
                          />
                        </svg>
                      </div>
                      <h3 className="text-slate-800 font-bold text-lg">
                        Focus Areas
                      </h3>
                    </div>
                    <p className="text-slate-600 leading-relaxed">
                      Product building, user experience, and AI integration
                    </p>
                  </div>

                  <div className="glass-morphism-subtle p-6 group hover:scale-105 transition-all duration-300">
                    <div className="flex items-center mb-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center mr-3 shrink-0">
                        <svg
                          className="w-5 h-5 text-white"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                          />
                        </svg>
                      </div>
                      <h3 className="text-slate-800 font-bold text-lg">
                        Mission
                      </h3>
                    </div>
                    <p className="text-slate-600 leading-relaxed">
                      Creating meaningful solutions that improve people's lives
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
