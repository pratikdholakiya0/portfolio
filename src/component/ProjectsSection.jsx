import React, { useState } from 'react';
import { ExternalLink, FolderGit2, Github } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

// Supports both old and new category formats
const getCategories = (project) =>
  project.categories || (project.category ? [project.category] : []);

// Automatically generate unique categories
const CATEGORIES = [
  'All',
  ...new Set(PROJECTS.flatMap(getCategories)),
];

const ProjectsSection = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Filter projects by selected category
  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) =>
          getCategories(project).includes(selectedCategory)
        );

  // Get number of projects in each category
  const getProjectCount = (category) =>
    category === 'All'
      ? PROJECTS.length
      : PROJECTS.filter((project) =>
          getCategories(project).includes(category)
        ).length;

  return (
    <section
      id="projects"
      className="py-24 px-4 sm:px-6 lg:px-8 border-t border-white/5 bg-zinc-950/60"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section Header */}
        <div className="mb-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3.5 py-1 font-mono text-xs font-medium text-emerald-400 mb-4">
            03 // FEATURED WORK
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Selected Projects
          </h2>

          <p className="text-zinc-400 mt-3 max-w-2xl text-base sm:text-lg">
            Backend engineering, scalable full-stack applications,
            containerized environments, and cloud deployments.
          </p>
        </div>

        {/* Dynamic Category Filters */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">

          <div
            className="inline-flex flex-wrap gap-2 rounded-2xl border border-zinc-800 bg-black p-1.5"
            role="group"
            aria-label="Filter projects by category"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 font-mono text-xs font-medium transition-colors duration-200 ${
                    active
                      ? 'bg-emerald-500 text-black shadow-sm'
                      : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
                  }`}
                >
                  {category}

                  <span
                    className={`rounded-md px-1.5 py-0.5 text-[10px] ${
                      active
                        ? 'bg-black/15 text-black'
                        : 'bg-zinc-800 text-zinc-400'
                    }`}
                  >
                    {getProjectCount(category)}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Project Counter */}
          <span
            aria-live="polite"
            className="font-mono text-xs text-zinc-500"
          >
            Showing {filteredProjects.length} of {PROJECTS.length} projects
          </span>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {filteredProjects.map((project) => (
            <article
              key={project.title}
              className="group flex flex-col justify-between rounded-2xl border border-zinc-800/90 bg-black/80 p-6 sm:p-8 transition-all duration-300 hover:border-emerald-500/45 hover:-translate-y-1"
            >
              <div>

                {/* Project Header */}
                <div className="flex items-start justify-between gap-4 mb-5">

                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-950 text-emerald-400 group-hover:border-emerald-500/40">
                      <FolderGit2 size={18} />
                    </span>

                    {project.featured && (
                      <span className="font-mono text-[11px] text-emerald-400">
                        FEATURED PROJECT
                      </span>
                    )}
                  </div>

                  {/* Project Links */}
                  <div className="flex items-center gap-2 shrink-0">

                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} GitHub repository`}
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-400 transition-colors hover:border-emerald-500/50 hover:text-emerald-400"
                      >
                        <Github size={17} />
                      </a>
                    )}

                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} live demo`}
                        className="flex h-9 items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 font-mono text-xs text-emerald-300 transition-colors hover:bg-emerald-500 hover:text-black"
                      >
                        <span>Live</span>
                        <ExternalLink size={14} />
                      </a>
                    )}

                  </div>
                </div>

                {/* Multiple Categories */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {getCategories(project).map((category) => (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      className={`rounded-full border px-2.5 py-1 font-mono text-[10px] transition-colors ${
                        selectedCategory === category
                          ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400'
                          : 'border-zinc-800 bg-zinc-900/70 text-zinc-400 hover:border-emerald-500/40 hover:text-emerald-400'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>

                {/* Project Title */}
                <h3 className="text-xl font-bold text-white group-hover:text-emerald-300 transition-colors mb-3">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-sm sm:text-base text-zinc-400 leading-relaxed mb-6">
                  {project.description}
                </p>
              </div>

              {/* Technology Stack */}
              <div className="flex flex-wrap gap-2 pt-4 border-t border-zinc-800/80">
                {project.tech.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-zinc-800 bg-zinc-950 px-2.5 py-1 font-mono text-xs text-emerald-400/90"
                  >
                    {item}
                  </span>
                ))}
              </div>

            </article>
          ))}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="rounded-2xl border border-dashed border-zinc-800 py-16 text-center">
            <FolderGit2
              size={32}
              className="mx-auto mb-4 text-zinc-600"
            />

            <p className="text-zinc-400">
              No projects found in this category.
            </p>

            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className="mt-4 rounded-lg bg-emerald-500 px-4 py-2 text-sm font-medium text-black hover:bg-emerald-400"
            >
              View All Projects
            </button>
          </div>
        )}

      </div>
    </section>
  );
};

export default ProjectsSection;