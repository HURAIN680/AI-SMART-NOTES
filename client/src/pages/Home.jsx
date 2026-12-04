import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Moon, Sun, Star, Lock, Folder, Send } from "lucide-react";

const FEATURES = [
  {
    id: "folders",
    name: "Notes in folders",
    line: "Nest folders as deep as you like, tag notes, and search them all from one box.",
  },
  {
    id: "canvas-row",
    name: "A shared canvas",
    line: "Sticky notes, freehand drawing and live cursors, with friends on the same board.",
  },
  {
    id: "copilot",
    name: "Ask Copilot",
    line: "Ask a question and get an answer grounded in your own notes, only when you want one.",
  },
  {
    id: "security",
    name: "PIN locks",
    line: "Put a PIN on any note that is private. It stays shut until you open it.",
  },
  {
    id: "share",
    name: "Share links",
    line: "Send a single note to anyone with a link. They read it without signing in.",
  },
];

export default function Home() {
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme") || "light";
    const isDark = saved === "dark";
    setDarkMode(isDark);
    if (isDark) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, []);

  const toggleDarkMode = () => {
    const next = !darkMode;
    setDarkMode(next);
    if (next) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  const handleGetStarted = () => {
    if (localStorage.getItem("token")) {
      navigate("/notes");
    } else {
      navigate("/register");
    }
  };

  return (
    <div className="lp">
      {/* Nav */}
      <header className="lp-rule border-t-0 border-b border-[var(--rule)] dark:border-slate-800 sticky top-0 z-40 bg-[var(--paper)] dark:bg-slate-950">
        <div className="lp-wrap h-16 flex items-center justify-between gap-6">
          <button
            onClick={() => navigate("/")}
            className="font-display text-xl text-[var(--ink)] dark:text-slate-50"
          >
            AI Smart Notes
          </button>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium" aria-label="Sections">
            <a href="#features" className="lp-link">Features</a>
            <a href="#canvas" className="lp-link">Canvas</a>
            <a href="#security" className="lp-link">Security</a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-full text-[var(--muted)] hover:bg-[var(--paper-2)] dark:hover:bg-slate-800"
              aria-label="Toggle theme"
              title="Toggle theme"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button onClick={() => navigate("/login")} className="lp-btn hidden sm:inline-flex">
              Sign in
            </button>
            <button onClick={handleGetStarted} className="lp-btn lp-btn--primary">
              Get started
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="lp-wrap py-12 md:py-20 grid gap-12 lg:gap-16 items-center lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div>
          <h1 className="text-5xl sm:text-6xl lg:text-[4.25rem] leading-[1.02] mb-6">
            Notes that stay in order.
          </h1>
          <p className="text-lg max-w-[34ch] mb-8 text-[var(--ink-2)] dark:text-slate-300">
            Folders, a shared canvas, and an assistant that reads your notes.
          </p>
          <div className="flex flex-wrap gap-3">
            <button onClick={handleGetStarted} className="lp-btn lp-btn--primary">
              Open your notes
            </button>
            <button onClick={() => navigate("/canvas")} className="lp-btn">
              Try the canvas
            </button>
          </div>
        </div>

        {/* The notebook page: built from the app's own note types */}
        <figure className="m-0">
          <div className="lp-sheet p-5 sm:p-7 grid gap-6 sm:grid-cols-[150px_minmax(0,1fr)]">
            <ul className="hidden sm:flex flex-col gap-1 text-sm m-0 p-0 list-none">
              {["Inbox", "Ideas", "Research", "Drafts"].map((f, i) => (
                <li
                  key={f}
                  className={`flex items-center gap-2 px-2.5 py-1.5 rounded-[4px] ${
                    i === 1 ? "bg-[var(--tint-moss)] text-[var(--ink)] dark:text-slate-50 font-medium" : "text-[var(--muted)]"
                  }`}
                >
                  <Folder className="w-3.5 h-3.5" />
                  {f}
                </li>
              ))}
            </ul>

            <div className="grid gap-3">
              <div className="lp-note">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-xl text-[var(--ink)] dark:text-slate-50">Reading list</h3>
                  <Star className="w-4 h-4 text-amber-500 fill-amber-400 shrink-0 mt-1" />
                </div>
                <p className="text-sm mt-1.5 text-[var(--muted)] dark:text-slate-400">
                  Three papers on spaced repetition, one chapter to finish before Friday.
                </p>
                <div className="flex gap-2 mt-3">
                  <span className="lp-tab">study</span>
                  <span className="lp-tab lp-tab--clay">this week</span>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div className="lp-note">
                  <h3 className="text-lg text-[var(--ink)] dark:text-slate-50">Project outline</h3>
                  <ul className="text-sm mt-1.5 pl-4 list-disc text-[var(--muted)] dark:text-slate-400">
                    <li>Scope the first release</li>
                    <li>List open questions</li>
                  </ul>
                </div>
                <div className="lp-note">
                  <h3 className="text-lg text-[var(--ink)] dark:text-slate-50">Bank details</h3>
                  <p className="text-sm mt-1.5 flex items-center gap-2 text-[var(--muted)] dark:text-slate-400">
                    <Lock className="w-3.5 h-3.5" />
                    Locked with a PIN
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 rounded-full border border-[var(--rule-2)] dark:border-slate-600 pl-4 pr-1.5 py-1.5 text-sm text-[var(--muted)] dark:text-slate-400 bg-[var(--color-white)] dark:bg-slate-900">
                <span className="flex-1 truncate">What did I plan for the first release?</span>
                <span className="grid place-items-center w-8 h-8 rounded-full bg-[var(--accent)] text-[var(--accent-ink)]">
                  <Send className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </div>
          <figcaption className="mt-3 text-sm text-[var(--muted)] dark:text-slate-400" style={{ fontFamily: "'Newsreader', ui-serif, Georgia, serif" }}>
            Sample notes in the dashboard.
          </figcaption>
        </figure>
      </section>

      {/* What is inside */}
      <section id="features" className="lp-wrap py-16 md:py-24 grid gap-10 lg:gap-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <h2 className="text-4xl sm:text-5xl leading-[1.05] max-w-[14ch]">Everything a notebook needs.</h2>
        <ul className="m-0 p-0 list-none border-t border-[var(--rule-2)] dark:border-slate-600">
          {FEATURES.map((f) => (
            <li
              key={f.id}
              id={f.id === "security" ? "security" : undefined}
              className="grid gap-1 sm:gap-8 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] py-5 border-b border-[var(--rule)] dark:border-slate-800"
            >
              <h3 className="text-2xl text-[var(--ink)] dark:text-slate-50">{f.name}</h3>
              <p className="text-[var(--muted)] dark:text-slate-400">{f.line}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Canvas */}
      <section id="canvas" className="lp-rule">
        <div className="lp-wrap py-16 md:py-24 grid gap-12 lg:gap-16 items-center lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <figure className="m-0 order-2 lg:order-1">
            <div
              className="relative h-[340px] sm:h-[400px] rounded-[6px] border border-[var(--rule)] dark:border-slate-700 bg-[var(--paper-2)] dark:bg-slate-900 overflow-hidden"
              style={{
                backgroundImage: "radial-gradient(var(--rule-2) 1px, transparent 1px)",
                backgroundSize: "22px 22px",
              }}
            >
              <div className="absolute left-[6%] top-[12%] w-[38%] min-w-[130px] p-4 bg-orange-100 text-slate-800 rounded-[3px] shadow-sm -rotate-2 text-sm">
                Launch checklist
              </div>
              <div className="absolute left-[44%] top-[34%] w-[34%] min-w-[120px] p-4 bg-sky-100 text-slate-800 rounded-[3px] shadow-sm rotate-1 text-sm">
                Who owns the demo?
              </div>
              <div className="absolute left-[14%] top-[62%] w-[36%] min-w-[120px] p-4 bg-emerald-100 text-slate-800 rounded-[3px] shadow-sm rotate-2 text-sm">
                Ideas for the next sprint
              </div>
              <svg className="absolute right-[8%] top-[10%] w-[26%]" viewBox="0 0 120 80" fill="none" aria-hidden="true">
                <path d="M6 58 C 22 8, 44 8, 52 40 S 82 74, 114 16" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" />
              </svg>
              <div className="absolute left-[66%] top-[58%] flex items-start gap-1">
                <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                  <path d="M2 2 L15 8 L9 10 L7 16 Z" fill="var(--ink)" />
                </svg>
                <span className="mt-3 px-2 py-0.5 rounded-full text-xs bg-[var(--ink)] text-[var(--accent-ink)]">A friend</span>
              </div>
            </div>
            <figcaption className="mt-3 text-sm text-[var(--muted)] dark:text-slate-400" style={{ fontFamily: "'Newsreader', ui-serif, Georgia, serif" }}>
              The canvas, with a friend’s cursor on the board.
            </figcaption>
          </figure>

          <div className="order-1 lg:order-2">
            <h2 className="text-4xl sm:text-5xl leading-[1.05] mb-5 max-w-[12ch]">Think together on one board.</h2>
            <p className="mb-7 max-w-[36ch] text-[var(--ink-2)] dark:text-slate-300">
              Add a friend and brainstorm at the same time.
            </p>
            <button onClick={() => navigate("/canvas")} className="lp-btn">
              Open the canvas
            </button>
          </div>
        </div>
      </section>

      {/* Closing band */}
      <section className="lp-band">
        <div className="lp-wrap py-16 md:py-24 grid gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] items-end">
          <h2 className="text-4xl sm:text-6xl leading-[1.03] max-w-[16ch]">Start with one note.</h2>
          <div>
            <button onClick={handleGetStarted} className="lp-btn lp-btn--primary">
              Get started
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="lp-wrap py-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-[var(--muted)] dark:text-slate-400">
        <span className="font-display text-lg text-[var(--ink)] dark:text-slate-50">AI Smart Notes</span>
        <span>© 2026 AI Smart Notes</span>
      </footer>
    </div>
  );
}
