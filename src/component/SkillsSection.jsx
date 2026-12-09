import React, { useState } from 'react';
import { Code2, Database, Layers, Server, Terminal, Wrench, ArrowUpRight } from 'lucide-react';
import { PROJECTS, SKILLS } from '../data/portfolioData';

const CATEGORY_ICONS = {
  'Core Java': Code2,
  'Spring Ecosystem': Layers,
  'Databases & Cache': Database,
  'Messaging & APIs': Server,
  'DevOps & Tooling': Wrench,
  'Testing & Frontend': Terminal,
};

function findRelatedProjects(skill) {
  const normalized = skill.toLowerCase();
  return PROJECTS.filter((project) => {
    const haystack = `${project.title} ${project.description} ${project.tech.join(' ')}`.toLowerCase();
    if (normalized.includes('java 8')) return haystack.includes('java');
    if (normalized.includes('oop') || normalized.includes('design patterns')) return haystack.includes('java');
    if (normalized.includes('kafka')) return haystack.includes('kafka');
    if (normalized.includes('spring')) return haystack.includes('spring');
    if (normalized.includes('rest')) return haystack.includes('rest') || haystack.includes('api');
    if (normalized.includes('microservices')) return haystack.includes('microservices');
    return haystack.includes(normalized.split(' ')[0]);
  });
}

const SkillsSection = () => {
  const [selectedSkill, setSelectedSkill] = useState('Spring Boot');
  const relatedProjects = findRelatedProjects(selectedSkill);

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 border-t border-white/5 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3.5 py-1 font-mono text-xs font-medium text-emerald-400 mb-4">
              03 // INTERACTIVE SKILL MATRIX
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              Skills &amp; Technologies
            </h2>
            <p className="text-zinc-400 mt-3 max-w-2xl text-base sm:text-lg">
              Click any technology pill to see which shipped projects use it.
            </p>
          </div>

          <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 px-4 py-3 font-mono text-xs max-w-md">
            <div className="text-zinc-400">
              Selected: <span className="text-emerald-400 font-semibold">{selectedSkill}</span>
            </div>
            <div className="text-zinc-300 mt-1">
              {relatedProjects.length > 0
                ? `Used in ${relatedProjects.map((p) => p.title.split('–')[0].split(':')[0].trim()).join(', ')}`
                : 'Core engineering foundation across backend & APIs'}
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILLS.map((group) => {
            const Icon = CATEGORY_ICONS[group.category] || Code2;
            return (
              <div
                key={group.category}
                className="rounded-2xl border border-zinc-800/90 bg-zinc-950/80 p-6 transition-all hover:border-emerald-500/40"
              >
                <div className="flex items-center gap-3 mb-5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-400">
                    <Icon size={18} />
                  </span>
                  <h3 className="font-mono text-base font-semibold text-white">
                    {group.category}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => {
                    const active = selectedSkill === skill;
                    return (
                      <button
                        key={skill}
                        type="button"
                        onClick={() => setSelectedSkill(skill)}
                        className={`rounded-lg border px-3 py-1.5 text-xs sm:text-sm transition-colors ${
                          active
                            ? 'border-emerald-400 bg-emerald-500 text-black font-semibold'
                            : 'border-zinc-800 bg-black text-zinc-300 hover:border-emerald-500/50 hover:text-emerald-300'
                        }`}
                      >
                        {skill}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {relatedProjects.length > 0 && (
          <div className="mt-6 flex flex-wrap items-center gap-3 rounded-2xl border border-zinc-800/80 bg-zinc-950/70 px-5 py-4">
            <span className="font-mono text-xs text-zinc-400">
              Matching builds for <span className="text-emerald-400">{selectedSkill}</span>:
            </span>
            {relatedProjects.map((project) => (
              <a
                key={project.title}
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-black px-3 py-1.5 font-mono text-xs text-zinc-200 hover:border-emerald-500/50 hover:text-emerald-300 transition-colors"
              >
                <span>{project.title.split('–')[0].split(':')[0].trim()}</span>
                <ArrowUpRight size={13} />
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default SkillsSection;
