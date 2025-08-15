import Header from "./components/Header";
import ProjectsAboutToggle from "./components/ProjectsAboutToggle";
import { EasterEggProvider } from "./components/EasterEggProvider";

export default function Home() {
  return (
    <EasterEggProvider>
      <main className="min-h-screen overflow-x-hidden">
        <div className="container mx-auto px-4 sm:px-6 py-16 max-w-7xl overflow-x-hidden">
          <div className="mb-24">
            <Header />
          </div>
          <ProjectsAboutToggle />
        </div>
        <footer className="border-t border-white/10 backdrop-blur-sm">
          <div className="container mx-auto px-4 sm:px-6 pt-8 pb-32 max-w-7xl">
            <div className="text-center">
              <p className="text-slate-600 font-light">
                © 2025 Will Etheridge. Vibe Coded with Claude Code, Techno
                Music and Red Bull.
              </p>
            </div>
          </div>
        </footer>
      </main>
    </EasterEggProvider>
  );
}
