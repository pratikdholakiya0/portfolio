import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileCode2,
  Github,
  GraduationCap,
  Send,
  Sparkles,
} from 'lucide-react';
import {
  ASK_PRATIK_PRESETS,
  CODE_SNIPPETS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
} from '../data/portfolioData';

const InteractiveBentoSection = () => {
  // Card 1: Editor snippet & autocomplete state
  const [snippetIdx, setSnippetIdx] = useState(0);
  const [activeSuggestionIdx, setActiveSuggestionIdx] = useState(0);

  // Card 2: Glowing Aura Prompt state
  const [selectedPresetIdx, setSelectedPresetIdx] = useState(0);
  const [promptText, setPromptText] = useState('');
  const [customAnswer, setCustomAnswer] = useState('');

  // Card 3: Walkthrough expandable step
  const [activeStepIdx, setActiveStepIdx] = useState(0);

  // Card 4: Project preview + feedback note
  const [previewIdx, setPreviewIdx] = useState(0);
  const [noteInput, setNoteInput] = useState('');
  const [noteSent, setNoteSent] = useState(false);

  const snippet = CODE_SNIPPETS[snippetIdx];
  const preset = ASK_PRATIK_PRESETS[selectedPresetIdx];
  const exp = EXPERIENCE[0];
  const edu = EDUCATION[0];
  const previewProject = PROJECTS[previewIdx];

  const handleAskSubmit = (e) => {
    e.preventDefault();
    const q = promptText.trim().toLowerCase();
    if (!q) return;

    if (q.includes('zidio') || q.includes('intern') || q.includes('experience')) {
      setSelectedPresetIdx(0);
      setCustomAnswer('');
    } else if (q.includes('commerce') || q.includes('kafka') || q.includes('redis')) {
      setSelectedPresetIdx(1);
      setCustomAnswer('');
    } else if (q.includes('job') || q.includes('webflux')) {
      setSelectedPresetIdx(2);
      setCustomAnswer('');
    } else if (q.includes('compiler') || q.includes('docker') || q.includes('aws') || q.includes('nginx') || q.includes('live')) {
      setSelectedPresetIdx(3);
      setCustomAnswer('');

    } else if (q.includes('edu') || q.includes('college') || q.includes('gpa') || q.includes('cgpa')) {
      setCustomAnswer(
        `${PROFILE.name} is pursuing a ${edu.degree} at ${edu.institution} (${edu.period}) with a ${edu.gpa} CGPA.`
      );
    } else if (q.includes('email') || q.includes('contact') || q.includes('hire')) {
      setCustomAnswer(`You can reach Pratik directly at ${PROFILE.email} or via LinkedIn.`);
    } else {
      setCustomAnswer(
        `Pratik specializes in Java 17/21, Spring Boot, Apache Kafka, PostgreSQL, Redis, FastAPI, and React. Try clicking @Zidio, @E-Commerce, @JobStream, or @Compiler!`
      );
    }
    setPromptText('');
  };

  const handleNoteSubmit = (e) => {
    e.preventDefault();
    if (!noteInput.trim()) return;
    setNoteSent(true);
    const subject = encodeURIComponent(`Feedback on ${previewProject.title}`);
    const body = encodeURIComponent(noteInput);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setTimeout(() => setNoteSent(false), 2500);
  };

  return (
    <section id="explore" className="py-12 sm:py-20 px-3 sm:px-6 lg:px-8 border-t border-white/5 bg-black">
      <div className="w-full min-w-0 max-w-7xl mx-auto">
        <div className="mb-12">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3.5 py-1 font-mono text-xs font-medium text-emerald-400 mb-4">
            01 // INTERACTIVE EXPLORER
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Explore the Engineering
          </h2>
          <p className="text-zinc-400 mt-3 max-w-2xl text-base sm:text-lg">
            Click through live architecture snippets, query my background, or inspect project walkthroughs.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 min-w-0">
          {/* Card 1: Interactive Code Editor & Autocomplete */}
          <div className="min-w-0 rounded-2xl sm:rounded-3xl border border-zinc-800/90 bg-zinc-950/80 p-3 sm:p-7 flex flex-col justify-between">
            <div className="rounded-2xl border border-zinc-800 bg-black/95 min-w-0 overflow-hidden mb-4 sm:mb-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800/80 px-4 py-2.5 bg-zinc-950">
                <div className="flex min-w-0 max-w-full items-center gap-1.5 overflow-x-auto">
                  {CODE_SNIPPETS.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setSnippetIdx(idx);
                        setActiveSuggestionIdx(0);
                      }}
                      className={`inline-flex shrink-0 whitespace-nowrap min-h-[44px] sm:min-h-0 items-center gap-1.5 rounded-lg px-2.5 py-1 font-mono text-[11px] transition-colors ${
                        snippetIdx === idx
                          ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/40'
                          : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      <FileCode2 size={12} />
                      <span>{item.filename}</span>
                    </button>
                  ))}
                </div>
                <span className="font-mono text-[10px] text-zinc-500 hidden sm:inline">
                  {snippet.language}
                </span>
              </div>

              <div className="min-w-0 p-2.5 sm:p-4 font-mono text-xs leading-relaxed">
                <div className="text-[11px] text-zinc-500 mb-2 truncate">{snippet.path}</div>
                <div className="min-w-0 max-w-full overflow-x-auto space-y-0.5 text-zinc-300">
                  {snippet.lines.map((line, i) => (
                    <div key={i} className="flex w-max min-w-full gap-3 whitespace-pre">
                      <span className="w-4 shrink-0 text-right text-zinc-600 select-none">{i + 1}</span>
                      <span>{line}</span>
                    </div>
                  ))}
                </div>

                {/* Live Autocomplete Popup */}
                <div className="mt-3 rounded-xl border border-zinc-700/80 bg-zinc-900/95 p-1.5 shadow-xl">
                  <div className="px-2 py-1 text-[10px] text-zinc-500 uppercase tracking-wider">
                    Autocomplete · {snippet.autocomplete.keyword}
                  </div>
                  {snippet.autocomplete.options.map((opt, idx) => (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => setActiveSuggestionIdx(idx)}
                      className={`w-full min-w-0 min-h-[44px] sm:min-h-0 text-left flex flex-col items-start sm:flex-row sm:items-center sm:justify-between gap-1 rounded-lg px-2.5 py-1.5 text-[11px] transition-colors ${
                        activeSuggestionIdx === idx
                          ? 'bg-sky-500/20 text-sky-200'
                          : 'text-zinc-300 hover:bg-white/5'
                      }`}
                    >
                      <span className="max-w-full break-all">{opt.label}</span>
                      <span className="text-[10px] text-zinc-400 break-words">{opt.detail}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-white">Architecture &amp; Code</h3>
              <p className="text-sm sm:text-base text-zinc-400 mt-1.5">
                Explore Java, Spring Boot, reactive APIs, and backend architecture examples.
              </p>
            </div>
          </div>

          {/* Card 2: Glowing Aura Interactive Q&A Prompt */}
          <div className="min-w-0 rounded-2xl sm:rounded-3xl border border-zinc-800/90 bg-zinc-950/80 p-3 sm:p-7 flex flex-col justify-between">
            <div className="relative rounded-2xl bg-black/70 border border-zinc-800/80 min-w-0 p-3 sm:p-6 mb-4 sm:mb-6 overflow-hidden">
              {/* Multi-color Antigravity-inspired aura glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 bg-[radial-gradient(circle_at_25%_45%,rgba(59,130,246,0.22),transparent_45%),radial-gradient(circle_at_55%_55%,rgba(245,158,11,0.18),transparent_45%),radial-gradient(circle_at_80%_40%,rgba(16,185,129,0.22),transparent_45%)] blur-xl"
              />

              <div className="relative z-10 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-zinc-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Sparkles size={13} className="text-amber-400" />
                    <span>Ask Pratik&apos;s Portfolio</span>
                  </span>
                  <span className="text-zinc-500">@ context</span>
                </div>

                {/* Glowing Prompt Input */}
                <form
                  onSubmit={handleAskSubmit}
                  className="rounded-2xl p-[1px] bg-gradient-to-r from-sky-500/70 via-amber-400/70 to-emerald-400/70 shadow-[0_0_32px_rgba(16,185,129,0.18)]"
                >
                  <div className="rounded-[15px] bg-zinc-950/95 p-3 space-y-2.5">
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={promptText}
                        onChange={(e) => setPromptText(e.target.value)}
                        placeholder="Ask anything, or click a @tag below..."
                        aria-label="Ask anything about Pratik"
                        className="w-full min-w-0 bg-transparent text-base sm:text-sm text-white placeholder:text-zinc-500 focus:outline-none"
                      />
                      <button
                        type="submit"
                        aria-label="Submit question"
                        className="flex h-11 w-11 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-full bg-sky-500 text-white hover:bg-sky-400 transition-colors"
                      >
                        <ArrowRight size={15} />
                      </button>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-1 border-t border-white/5">
                      {ASK_PRATIK_PRESETS.map((item, idx) => (
                        <button
                          key={item.tag}
                          type="button"
                          onClick={() => {
                            setSelectedPresetIdx(idx);
                            setCustomAnswer('');
                          }}
                          className={`rounded-lg min-h-[44px] sm:min-h-0 px-2 py-1 font-mono text-[11px] transition-colors ${
                            !customAnswer && selectedPresetIdx === idx
                              ? 'bg-white text-black font-semibold'
                              : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
                          }`}
                        >
                          {item.tag}
                        </button>
                      ))}
                    </div>
                  </div>
                </form>

                {/* Live Response Area */}
                <div className="rounded-xl border border-zinc-800 bg-black/90 p-4 space-y-1.5">
                  <div className="font-mono text-[11px] text-emerald-400">
                    {customAnswer ? 'Query Response' : preset.question}
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                    {customAnswer || preset.answer}
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-white">Interactive Q&amp;A</h3>
              <p className="text-sm sm:text-base text-zinc-400 mt-1.5">
                Query Pratik&apos;s internship impact, microservices stack, or project details in one click.
              </p>
            </div>
          </div>

          {/* Card 3: Walkthrough Card (Experience, Highlights & Education) */}
          <div className="min-w-0 rounded-2xl sm:rounded-3xl border border-zinc-800/90 bg-zinc-950/80 p-3 sm:p-7 flex flex-col justify-between">
            <div className="rounded-2xl border border-zinc-800 bg-black/95 min-w-0 p-3 sm:p-5 space-y-4 mb-4 sm:mb-6">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-zinc-800/80">
                <div className="font-mono text-xs text-zinc-400">
                  Walkthrough · <span className="text-emerald-400">{exp.company}</span>
                </div>
                <span className="rounded-full border border-zinc-800 bg-zinc-950 px-2.5 py-0.5 font-mono text-[11px] text-zinc-400">
                  {exp.period}
                </span>
              </div>

              <div>
                <div className="text-base sm:text-lg font-bold text-white">{exp.role}</div>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-zinc-800 bg-zinc-950 px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                {exp.responsibilities.map((step, idx) => {
                  const selected = activeStepIdx === idx;
                  return (
                    <button
                      key={step}
                      type="button"
                      onClick={() => setActiveStepIdx(idx)}
                      className={`w-full text-left flex items-start gap-2.5 rounded-xl border p-3 transition-colors ${
                        selected
                          ? 'border-emerald-500/40 bg-emerald-500/10 text-zinc-100'
                          : 'border-zinc-800/80 bg-zinc-950/60 text-zinc-400 hover:text-zinc-200'
                      }`}
                    >
                      <CheckCircle2
                        size={16}
                        className={`mt-0.5 shrink-0 ${
                          selected ? 'text-emerald-400' : 'text-zinc-600'
                        }`}
                      />
                      <span className="text-xs sm:text-sm leading-snug">{step}</span>
                    </button>
                  );
                })}
              </div>

              {/* Metrics + Education Strip (responsive auto-fit so cards shift cleanly instead of squeezing) */}
              <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,130px),1fr))] gap-2.5 pt-2">
                {PROFILE.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-zinc-800/90 bg-zinc-950/80 p-3"
                  >
                    <div className="font-mono text-xl font-bold text-emerald-400">{item.value}</div>
                    <div className="text-xs font-medium text-white">{item.label}</div>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-zinc-800/80 bg-zinc-950/60 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="inline-flex items-center gap-2 text-zinc-300">
                  <GraduationCap size={15} className="text-emerald-400" />
                  <span>{edu.institution}</span>
                </span>
                <span className="font-mono text-emerald-400 font-semibold">CGPA {edu.gpa}</span>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-white">Engineering Walkthrough</h3>
              <p className="text-sm sm:text-base text-zinc-400 mt-1.5">
                Internship experience, academic foundation at GEC Bhavnagar, and key metrics.
              </p>
            </div>
          </div>

          {/* Card 4: Live Project Preview + Quick Note Feedback */}
          <div className="min-w-0 rounded-2xl sm:rounded-3xl border border-zinc-800/90 bg-zinc-950/80 p-3 sm:p-7 flex flex-col justify-between">
            <div className="rounded-2xl border border-zinc-800 bg-black/95 min-w-0 p-3 sm:p-5 space-y-4 mb-4 sm:mb-6">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-zinc-800/80">
                <span className="font-mono text-xs text-emerald-400">
                  Preview ({previewIdx + 1}/{PROJECTS.length})
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Previous project"
                    onClick={() =>
                      setPreviewIdx((i) => (i - 1 + PROJECTS.length) % PROJECTS.length)
                    }
                    className="flex h-11 w-11 sm:h-7 sm:w-7 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-300 hover:border-emerald-500/50 hover:text-white"
                  >
                    <ChevronLeft size={14} />
                  </button>
                  <button
                    type="button"
                    aria-label="Next project"
                    onClick={() => setPreviewIdx((i) => (i + 1) % PROJECTS.length)}
                    className="flex h-11 w-11 sm:h-7 sm:w-7 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-300 hover:border-emerald-500/50 hover:text-white"
                  >
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                  <div>
                    <span className="font-mono text-[11px] text-zinc-500">
                      {previewProject.categories?.join(' · ') || previewProject.category}
                    </span>
                    <h4 className="text-lg font-bold text-white break-words">{previewProject.title}</h4>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {previewProject.github && (
                    <a
                      href={previewProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="View source on GitHub"
                      className="flex h-11 w-11 sm:h-8 sm:w-8 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-300 hover:border-emerald-500/50 hover:text-emerald-400"
                    >
                      <Github size={15} />
                    </a>
                    )}
                    {previewProject.demo && (
                      <a
                        href={previewProject.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-11 sm:h-8 items-center gap-1 rounded-lg bg-emerald-500 px-2.5 font-mono text-[11px] font-semibold text-black hover:bg-emerald-400"
                      >
                        <span>Live</span>
                        <ExternalLink size={12} />
                      </a>
                    )}
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  {previewProject.description}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {previewProject.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-zinc-800 bg-zinc-950 px-2 py-0.5 font-mono text-[11px] text-emerald-400"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Antigravity-style inline feedback bar */}
              <form
                onSubmit={handleNoteSubmit}
                className="rounded-xl border border-zinc-700/80 bg-zinc-900/90 p-3 space-y-2.5"
              >
                <input
                  type="text"
                  value={noteInput}
                  onChange={(e) => setNoteInput(e.target.value)}
                  placeholder={`Leave feedback or ask about ${previewProject.title.split(':')[0]}...`}
                  aria-label="Quick project feedback"
                  className="w-full min-w-0 bg-transparent text-base sm:text-sm text-white placeholder:text-zinc-500 focus:outline-none"
                />
                <div className="flex items-center justify-end gap-2">
                  {noteInput && (
                    <button
                      type="button"
                      onClick={() => setNoteInput('')}
                      className="rounded-lg min-h-[44px] sm:min-h-0 px-2.5 py-1 text-xs text-zinc-400 hover:text-white"
                    >
                      Cancel
                    </button>
                  )}
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] sm:min-h-0 items-center gap-1.5 rounded-lg bg-sky-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-sky-400 transition-colors"
                  >
                    <Send size={12} />
                    <span>{noteSent ? 'Opening Mail...' : 'Send Note'}</span>
                  </button>
                </div>
              </form>
            </div>

            <div>
              <h3 className="text-xl font-bold text-white">Project Feedback &amp; Links</h3>
              <p className="text-sm sm:text-base text-zinc-400 mt-1.5">
                Step through all {PROJECTS.length} projects, open repositories, or send direct feedback.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InteractiveBentoSection;
