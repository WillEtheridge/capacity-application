"use client";

import { useEasterEgg } from "./EasterEggProvider";
import ImageCarousel from "./ImageCarousel";

const projects = [
  {
    name: "Sophie's Poems",
    about:
      "A present for my girlfriend's recent birthday. She told me she wished there was an app which just showed her a random poem every day and allowed her to save her favourite poems, so I built it for her! To test the app, use the username: capacity and pw: willWouldBeAGreatHire",
    link: "https://sophies-poems-alpha.vercel.app/",
    githubLink: "https://github.com/WillEtheridge/sophies-poems",
    images: ["/sp1.png", "/sp5.png", "/sp3.png", "/sp4.png"],
  },
  {
    name: "SupportReply",
    about:
      "A tool built for Shopify stores which helps them automatically respond to repetitive support DMs by integrating with their store data",
    link: "www.trySupportReply.com",
    githubLink: null,
    images: ["/sr1.png", "/sr2.png", "/sr3.png", "/sr4.png"],
  },
  {
    name: "NomadPlan",
    about:
      "A tool to help people escape a boring life and become digital nomads!",
    link: "www.theNomadPlan.com",
    githubLink: null,
    images: ["/np1.png", "/np2.png", "/np3.png", "/np4.png", "/np5.png"],
  },
  {
    name: "PostSpin",
    about: "Automate the creation of social media reels with PostSpin",
    link: "www.postspin.ai",
    githubLink: null,
    images: ["/ps1.png", "/ps2.png", "/ps3.png"],
  },

  {
    name: "Fliq",
    about:
      "A mobile app built with React Native to replace mindless scrolling with microlearning. NB - This project is currently dormant as I forgot to pay my MongoDB bill!",
    link: "https://www.fl-iq.com/",
    githubLink: null,
    images: ["/fl1.png", "/fl2.jpeg", "/fl3.jpeg"],
  },
  {
    name: "Mealll",
    about:
      "Stop eating the same boring meals and discover new recipes based on your favourite ingredients or what you have available with Mealll. Please note this project is also dormant",
    link: "www.mealll.com",
    githubLink: null,
    images: ["/m1.png", "/m2.png"],
  },
];

export default function Projects() {
  const { foundEggs, findEgg } = useEasterEgg();
  const isEggFound = foundEggs.includes(2);

  return (
    <section className="fade-in-delay">
      <div className="text-center mb-16 relative">
        <h2 className="text-5xl font-black text-slate-800 mb-6 tracking-tight">
          My Projects
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-orange-400 to-cyan-500 mx-auto mb-6 rounded-full relative">
          {/* Hidden Easter Egg 2 - In the accent line */}
          {!isEggFound && (
            <div
              className="absolute -right-16 -top-3 w-12 h-14 opacity-80 hover:opacity-100 transition-opacity duration-500 cursor-pointer group"
              onClick={() => findEgg(2)}
            >
              <img
                src="/ee2.png"
                alt="🥚"
                className="w-full h-full object-contain group-hover:animate-spin"
              />
              <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-black/80 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                Click to collect! 🎉
              </div>
            </div>
          )}
        </div>
        <p className="text-slate-600 text-xl max-w-3xl mx-auto font-light leading-relaxed">
          A collection of applications and tools I've built
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <div
            key={project.name}
            className="glass-morphism-subtle p-4 lg:p-8 card-hover h-full flex flex-col group relative overflow-hidden"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            <div className="relative z-10 h-full flex flex-col">
              <h3 className="text-2xl font-bold text-slate-800 mb-4 group-hover:text-slate-900 transition-colors duration-300">
                {project.name}
              </h3>
              <ImageCarousel images={project.images} className="mb-4" />
              <p className="text-slate-700 text-base mb-6 leading-relaxed font-light flex-grow">
                {project.about}
              </p>
              <div className="flex flex-wrap gap-3 mt-auto">
                <a
                  href={
                    project.link.startsWith("http")
                      ? project.link
                      : `https://${project.link}`
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button-primary text-white px-6 py-3 rounded-full text-sm font-semibold tracking-wide flex items-center gap-2"
                >
                  View Project
                  <svg
                    className="w-4 h-4 transition-transform group-hover:translate-x-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                    />
                  </svg>
                </a>
                {project.githubLink && project.githubLink.trim() !== "" && (
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button-secondary text-white px-6 py-3 rounded-full text-sm font-semibold tracking-wide flex items-center gap-2"
                  >
                    <svg
                      className="w-4 h-4"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                    Code
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
