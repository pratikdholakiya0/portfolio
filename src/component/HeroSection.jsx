import React, { useState } from 'react';
import { ArrowRight, Check, Copy, Github, Linkedin, Terminal as TerminalIcon } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const HeroSection = ({ onNavigate, onOpenTerminal }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      id="home"
      className="relative bg-black pt-24 sm:pt-28 overflow-hidden"
    >
      {/* Subtle Antigravity-style multi-tone ambient aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_18%,rgba(16,185,129,0.12),transparent_48%),radial-gradient(circle_at_78%_55%,rgba(245,158,11,0.08),transparent_42%),radial-gradient(circle_at_22%_60%,rgba(59,130,246,0.07),transparent_42%)]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header (Antigravity IDE rhythm) */}
        <div className="text-center max-w-3xl mx-auto space-y-5 mb-10 sm:mb-12">
          <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-zinc-800 bg-zinc-950/90 px-3.5 py-1.5 text-xs sm:text-sm text-zinc-300 animate-fade-up">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="truncate">{PROFILE.availability}</span>
          </div>

          <h1
            className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.08] animate-fade-up"
            style={{ animationDelay: '0.06s' }}
          >
            {PROFILE.name}
            <span className="block mt-1.5 bg-gradient-to-r from-emerald-400 via-cyan-300 to-amber-300 bg-clip-text text-transparent">
              {PROFILE.role}
            </span>
          </h1>

          <p
            className="text-sm sm:text-base lg:text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed animate-fade-up"
            style={{ animationDelay: '0.12s' }}
          >
            Don&apos;t just scroll—explore an interactive developer workbench featuring Spring Boot
            microservices, a live shell, and an interactive ASCII particle cat.
          </p>

          <div
            className="flex flex-wrap items-center justify-center gap-3 pt-1 animate-fade-up"
            style={{ animationDelay: '0.18s' }}
          >
            <button
              type="button"
              onClick={onOpenTerminal}
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs sm:text-sm font-semibold text-black transition-all hover:bg-emerald-400 hover:-translate-y-0.5 shadow-lg shadow-white/10"
            >
              <TerminalIcon size={15} />
              <span>Run Portfolio Shell</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-950 px-5 py-2.5 text-xs sm:text-sm font-semibold text-zinc-100 transition-all hover:border-emerald-500/60 hover:-translate-y-0.5"
            >
              <span>Explore Projects</span>
              <ArrowRight size={15} />
            </button>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 rounded-full border border-zinc-800/90 bg-zinc-900/60 px-4 py-2.5 font-mono text-xs text-zinc-300 hover:border-zinc-700 hover:text-white transition-colors"
            >
              {copiedEmail ? (
                <>
                  <Check size={13} className="text-emerald-400" />
                  <span className="text-emerald-400">Copied!</span>
                </>
              ) : (
                <>
                  <Copy size={13} className="text-zinc-400" />
                  <span>{PROFILE.email}</span>
                </>
              )}
            </button>

            <div className="flex items-center gap-2">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-800 bg-zinc-950 text-zinc-400 hover:border-emerald-500/60 hover:text-emerald-400 transition-colors"
              >
                <Github size={16} />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-800 bg-zinc-950 text-zinc-400 hover:border-emerald-500/60 hover:text-emerald-400 transition-colors"
              >
                <Linkedin size={16} />
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default HeroSection;
