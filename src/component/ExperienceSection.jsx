import React from 'react';
import { Briefcase, MapPin, Calendar } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolioData';

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-24 px-4 sm:px-6 lg:px-8 border-t border-white/5 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3.5 py-1 font-mono text-xs font-medium text-emerald-400 mb-4">
            02 // EXPERIENCE
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Professional Journey
          </h2>
          <p className="text-zinc-400 mt-3 max-w-2xl text-base sm:text-lg">
            Hands-on engineering experience building and optimizing production Java microservices.
          </p>
        </div>

        <div className="relative pl-6 sm:pl-8 space-y-8">
          <div className="absolute left-2 top-2 bottom-2 w-px bg-gradient-to-b from-emerald-500 via-zinc-800 to-transparent" />

          {EXPERIENCE.map((exp, index) => (
            <div key={index} className="relative">
              <div className="absolute -left-[22px] sm:-left-[30px] top-7 h-3.5 w-3.5 rounded-full border-2 border-emerald-400 bg-black shadow-[0_0_12px_rgba(16,185,129,0.6)]" />

              <article className="rounded-2xl border border-zinc-800/90 bg-zinc-950/90 p-6 sm:p-8 transition-all hover:border-emerald-500/40">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
                  <div>
                    <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs uppercase tracking-wider mb-1.5">
                      <Briefcase size={14} />
                      <span>{exp.company}</span>
                    </div>
                    <h3 className="text-2xl font-bold text-white">{exp.role}</h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-zinc-400">
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-black px-3 py-1.5">
                      <Calendar size={13} className="text-emerald-400" />
                      {exp.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-black px-3 py-1.5">
                      <MapPin size={13} className="text-emerald-400" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <ul className="space-y-3 mb-6">
                  {exp.responsibilities.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-zinc-300 text-sm sm:text-base">
                      <span className="mt-1 font-mono text-emerald-400">▹</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-zinc-800/80">
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-zinc-800 bg-black px-3 py-1 font-mono text-xs text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
