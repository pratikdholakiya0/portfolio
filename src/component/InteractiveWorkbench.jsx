import React, { useEffect, useRef, useState } from 'react';

import {
  Code2,
  ExternalLink,
  FileCode2,
  FolderGit2,
  Github,
  RefreshCw,
  Sparkles,
  TerminalIcon
} from 'lucide-react';

import Cat from './Cat';

import {
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SKILLS,
} from '../data/portfolioData';

const WORKBENCH_TABS = [
  { id: 'cat', label: 'Cat.jsx', icon: Sparkles },
  { id: 'java', label: 'Pratik.java', icon: Code2 },
  { id: 'projects', label: 'Projects.tsx', icon: FolderGit2 },
  { id: 'terminal', label: 'Terminal', icon: TerminalIcon },
];

const QUICK_COMMANDS = [
  'whoami',
  'experience',
  'projects',
  'cat amber',
  'cat terminal',
  'help',
];

const JAVA_METHODS = [
  { id: 'profile', label: 'getProfile()' },
  { id: 'experience', label: 'getExperience()' },
  { id: 'education', label: 'getEducation()' },
];

const COLOR_MODES = [
  { id: 'original', label: 'True' },
  { id: 'emerald', label: 'Terminal' },
  { id: 'amber', label: 'Amber' },
];

const GAP_OPTIONS = [
  { value: 2, label: 'Ultra' },
  { value: 3, label: 'Fine' },
  { value: 5, label: 'Retro' },
  { value: 7, label: 'Pixel' },
];

const InteractiveWorkbench = ({
  activeTab: externalTab,
  setActiveTab: externalSetTab,
  terminalInputRef: externalTerminalRef,
  colorMode,
  setColorMode,
  gaps,
  setGaps,
  reassembleKey,
  onReplayCat,
}) => {
  // State

  const [localTab, setLocalTab] = useState('cat');

  const isControlled =
    externalTab !== undefined &&
    typeof externalSetTab === 'function';

  const activeTab = isControlled ? externalTab : localTab;
  const setActiveTab = isControlled ? externalSetTab : setLocalTab;

  const [selectedJavaMethod, setSelectedJavaMethod] = useState('profile');
  const [selectedProjectIdx, setSelectedProjectIdx] = useState(0);
  const [terminalInput, setTerminalInput] = useState('');

  const [terminalLogs, setTerminalLogs] = useState([
    {
      type: 'system',
      text: 'pratik.dev interactive shell v2.6 — type "help" to get started.',
    },
    {
      type: 'command',
      text: 'whoami',
    },
    {
      type: 'output',
      text: `${PROFILE.name} | ${PROFILE.role} | B.Tech CE @ GEC Bhavnagar (CGPA ${EDUCATION[0]?.gpa})`,
    },
  ]);

    const [uploadedImage, setUploadedImage] = useState(null);
    const [catImage, setCatImage] = useState('/cat.jpg');
    const [imageName, setImageName] = useState('cat.jpg');

    const fileInputRef = useRef(null);

    useEffect(() => {
    if (!uploadedImage) {
        setCatImage('/cat.jpg');
        return;
    }

    const imageUrl = URL.createObjectURL(uploadedImage);

    setCatImage(imageUrl);

    return () => {
        URL.revokeObjectURL(imageUrl);
    };
    }, [uploadedImage]);

    const handleImageUpload = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
        alert('Please select a JPG, PNG or WEBP image.');
        e.target.value = '';
        return;
    }

    setUploadedImage(file);
    setImageName(file.name);

    e.target.value = '';
    };

    const resetCatSettings = () => {
    setUploadedImage(null);
    setImageName('cat.jpg');
    setColorMode('original');
    setGaps(5);
    onReplayCat();
    };

  // Refs

  const localTerminalRef = useRef(null);
  const terminalInputRef = externalTerminalRef ?? localTerminalRef;
  const terminalLogsRef = useRef(null);

  // Effects

  useEffect(() => {
    if (activeTab === 'terminal') {
      terminalInputRef.current?.focus({
        preventScroll: true,
      });
    }
  }, [activeTab, terminalInputRef]);

  useEffect(() => {
    const container = terminalLogsRef.current;

    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  }, [terminalLogs, activeTab]);

  // Cat controls

  const cycleColorMode = () => {
    setColorMode((prev) => {
      if (prev === 'original') return 'emerald';
      if (prev === 'emerald') return 'amber';
      return 'original';
    });
  };

  const toggleGaps = () => {
    setGaps((prev) => {
      const index = GAP_OPTIONS.findIndex(
        (option) => option.value === Number(prev)
      );
      return GAP_OPTIONS[(index + 1) % GAP_OPTIONS.length].value;
    });
  };

  // Terminal commands

  const runTerminalCommand = (rawCommand) => {
    const cmd = rawCommand.trim();

    if (!cmd) return;

    const lower = cmd.toLowerCase().replace(/\s+/g, ' ');

    if (lower === 'clear') {
      setTerminalLogs([]);
      return;
    }

    let response = '';

    switch (lower) {
      case 'help':
        response = [
          'Available commands:',
          '',
          'whoami        View developer profile',
          'experience    View work experience',
          'projects      List projects',
          'skills        List technical skills',
          'education     View education',
          'contact       Contact information',
          'cat true      Original image colors',
          'cat terminal  Green ASCII palette',
          'cat amber     Amber ASCII palette',
          'cat fine      High particle density',
          'cat retro     Low particle density',
          'cat replay    Restart animation',
          'clear         Clear terminal',
        ].join('\n');
        break;

      case 'whoami':
        response = `${PROFILE.name} — ${PROFILE.role}.\nFocus: Java 17/21, Spring Boot, Apache Kafka, PostgreSQL, Redis, React.`;
        break;

      case 'experience':
        response = EXPERIENCE.map(
          (exp) =>
            `${exp.role} @ ${exp.company}\n${exp.period}\n${exp.responsibilities.join('\n')}`
        ).join('\n\n');
        break;

      case 'projects':
        response = PROJECTS.map(
          (project, index) =>
            `[${index + 1}] ${project.title} (${project.category})`
        ).join('\n');
        break;

      case 'skills':
        response = SKILLS.map(
          (skill) => `${skill.category}: ${skill.items.join(', ')}`
        ).join('\n');
        break;

      case 'education':
        response = EDUCATION.map(
          (edu) =>
            `${edu.degree} — ${edu.institution}\n${edu.period} | CGPA: ${edu.gpa}`
        ).join('\n\n');
        break;

      case 'contact':
        response = [
          `Email: ${PROFILE.email}`,
          `GitHub: ${PROFILE.github}`,
          `LinkedIn: ${PROFILE.linkedin}`,
        ].join('\n');
        break;

      case 'cat true':
      case 'cat original':
        setColorMode('original');
        response = 'ASCII palette switched to True Color.';
        break;

      case 'cat terminal':
      case 'cat emerald':
        setColorMode('emerald');
        response = 'ASCII palette switched to Terminal Green.';
        break;

      case 'cat amber':
        setColorMode('amber');
        response = 'ASCII palette switched to Warm Amber.';
        break;

      case 'cat fine':
        setGaps(5);
        response = 'Particle density switched to Fine.';
        break;

      case 'cat retro':
        setGaps(7);
        response = 'Particle density switched to Retro.';
        break;

      case 'cat replay':
        onReplayCat();
        response = 'Reassembling ASCII particles...';
        break;

      default:
        response = `Command not found: ${cmd}\nType "help" to see available commands.`;
    }

    setTerminalLogs((prev) => [
      ...prev.slice(-40),
      { type: 'command', text: cmd },
      { type: 'output', text: response },
    ]);
  };

  const handleTerminalSubmit = (e) => {
    e.preventDefault();
    runTerminalCommand(terminalInput);
    setTerminalInput('');
  };

  // Project data

  const activeProject = PROJECTS[selectedProjectIdx] || PROJECTS[0];

  // Java code preview

  const javaCode = {
    profile: `@Engineer(role = "${PROFILE.role}")
public record Profile(
    String name,
    String location,
    String email
) {
    public static Profile current() {
        return new Profile(
            "${PROFILE.name}",
            "${PROFILE.location}",
            "${PROFILE.email}"
        );
    }
}`,

    experience: `// Professional Experience

List<String> impact = List.of(
${(EXPERIENCE[0]?.responsibilities ?? [])
  .map((item) => `    ${JSON.stringify(item)}`)
  .join(',\n')}
);`,

    education: `Education degree = Education.builder()
    .degree("${EDUCATION[0]?.degree}")
    .institution("${EDUCATION[0]?.institution}")
    .period("${EDUCATION[0]?.period}")
    .cgpa(${EDUCATION[0]?.gpa})
    .build();`,
  };

  const buttonClass =
    'rounded-lg px-2.5 py-1.5 font-mono text-[11px] transition-colors';

  const activeButton =
    'bg-emerald-500/15 text-emerald-300 border border-emerald-500/40';

  const inactiveButton =
    'text-zinc-400 hover:text-white hover:bg-white/5 border border-transparent';

  return (
    <section
      id="workbench"
      className="relative bg-black pb-16 sm:pb-20 scroll-mt-24"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl p-[1px] bg-gradient-to-br from-emerald-500/40 via-zinc-800 to-amber-500/30 shadow-[0_24px_90px_rgba(16,185,129,0.12)]">
          <div className="rounded-[23px] bg-[#060608] overflow-hidden">

            {/* Workbench top bar */}

            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-zinc-950/90 px-4 py-3">
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className="flex items-center gap-1.5 shrink-0"
                  aria-hidden="true"
                >
                  <span className="h-3 w-3 rounded-full bg-rose-500/75" />
                  <span className="h-3 w-3 rounded-full bg-amber-500/75" />
                  <span className="h-3 w-3 rounded-full bg-emerald-500/75" />
                </div>

                <span className="hidden sm:inline font-mono text-xs text-zinc-500 truncate">
                  pratik-portfolio — interactive-workbench
                </span>
              </div>

              <div
                className="flex flex-wrap items-center gap-1"
                role="tablist"
                aria-label="Workbench mode tabs"
              >
                {WORKBENCH_TABS.map((tab) => {
                  const Icon = tab.icon;
                  const active = activeTab === tab.id;

                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveTab(tab.id)}
                      className={`inline-flex items-center gap-1.5 ${buttonClass} ${
                        active ? activeButton : inactiveButton
                      }`}
                    >
                      <Icon size={13} />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Main workbench */}

            <div className="grid md:grid-cols-12 items-stretch">

              {/* Left interactive pane */}

              <div className="md:col-span-7 min-w-0 border-b md:border-b-0 md:border-r border-white/10 p-4 sm:p-6 flex flex-col justify-between bg-[#070709]">

                {/* Cat tab */}

                {activeTab === 'cat' && (
                  <div className="space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 font-mono text-xs text-emerald-400">
                        <FileCode2 size={14} />
                        src/component/Cat.jsx
                      </span>

                      <span className="font-mono text-[11px] text-zinc-500">
                        HTML5 Canvas · Pointer Physics
                      </span>
                    </div>

                    {/* Interactive source code */}

                    <div className="rounded-2xl border border-zinc-800 bg-black/90 p-4 font-mono text-xs sm:text-[13px] leading-relaxed overflow-x-auto">
                      <div className="text-zinc-500">
                        {'// Interactive ASCII particle engine'}
                      </div>

                      <div className="text-purple-400">
                        {'<Cat'}
                      </div>

                      <div className="pl-4">
                        <span className="text-sky-300">image</span>
                        =
                        <span className="text-amber-300">
                          {'"/cat.jpg"'}
                        </span>
                      </div>

                      <div className="pl-4">
                        <span className="text-sky-300">colorMode</span>
                        =
                        <button
                          type="button"
                          onClick={cycleColorMode}
                          className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-emerald-300 hover:bg-emerald-500/25"
                        >
                          "{colorMode}"
                        </button>
                      </div>

                      <div className="pl-4">
                        <span className="text-sky-300">gaps</span>
                        {'={'}
                        <span className="rounded bg-amber-500/15 px-1.5 py-0.5 text-amber-300">
                          {gaps}
                        </span>
                        {'}'}
                      </div>

                      <div className="pl-4">
                        <span className="text-sky-300">
                          reassembleKey
                        </span>
                        {'={'}
                        <button
                          type="button"
                          onClick={onReplayCat}
                          className="text-zinc-200 hover:text-emerald-400"
                        >
                          {reassembleKey}
                        </button>
                        {'}'}
                      </div>

                      <div className="text-purple-400">
                        {'/>'}
                      </div>
                    </div>

                    {/* Particle density controls */}
                    <div className="rounded-xl border border-zinc-800/80 bg-zinc-950/70 p-3.5">
                      <div className="mb-3 flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] text-zinc-500">
                          PARTICLE DENSITY
                        </span>
                        <span className="font-mono text-xs text-amber-400">
                          gap: {gaps}px
                        </span>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2" role="group" aria-label="Particle density">
                        {GAP_OPTIONS.map((option) => {
                          const isActive = Number(gaps) === option.value;

                          return (
                            <button
                              key={option.value}
                              type="button"
                              onClick={() => setGaps(option.value)}
                              aria-pressed={isActive}
                              className={`relative flex flex-col items-center justify-center gap-2 rounded-xl border p-3 transition-all duration-200 active:scale-95 ${
                                isActive
                                  ? 'border-amber-500/50 bg-amber-500/10 text-amber-300'
                                  : 'border-zinc-800 bg-black/50 text-zinc-500 hover:border-zinc-600 hover:text-zinc-200'
                              }`}
                            >
                              <div
                                aria-hidden="true"
                                className="h-8 w-full rounded opacity-80"
                                style={{
                                  backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)',
                                  backgroundSize: `${option.value}px ${option.value}px`,
                                  backgroundPosition: 'center',
                                }}
                              />
                              <span className="font-mono text-xs font-medium">
                                {option.label}
                              </span>
                              <span className="font-mono text-[10px] opacity-60">
                                {option.value}px
                              </span>
                              {isActive && (
                                <span aria-hidden="true" className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-amber-400 shadow-[0_0_8px_#f59e0b]" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                      <p className="mt-3 font-mono text-[10px] text-zinc-500">
                        {'// Adjust ASCII particle resolution'}
                      </p>
                    </div>

                    {/* Information cards */}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="rounded-xl border border-zinc-800/80 bg-zinc-950/70 p-3.5">
                        <div className="font-mono text-[11px] text-zinc-500 mb-1">
                          CURRENT FOCUS
                        </div>

                        <div className="text-sm font-medium text-zinc-200">
                          Java 17/21 · Spring Boot · Kafka
                        </div>
                      </div>

                      <div className="rounded-xl border border-zinc-800/80 bg-zinc-950/70 p-3.5">
                        <div className="font-mono text-[11px] text-zinc-500 mb-1">
                          INTERACTION TIP
                        </div>

                        <div className="text-sm font-medium text-zinc-200">
                          Move cursor across the cat to scatter
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Java tab */}

                {activeTab === 'java' && (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs text-emerald-400">
                        PratikDholakiya.java
                      </span>

                      <div className="flex flex-wrap gap-1.5">
                        {JAVA_METHODS.map((method) => (
                          <button
                            key={method.id}
                            type="button"
                            onClick={() => setSelectedJavaMethod(method.id)}
                            className={`${buttonClass} ${
                              selectedJavaMethod === method.id
                                ? 'bg-emerald-500 text-black font-semibold'
                                : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
                            }`}
                          >
                            {method.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-2xl border border-zinc-800 bg-black/90 p-4 font-mono text-xs sm:text-[13px] text-zinc-300 leading-relaxed overflow-x-auto">
                      <pre>{javaCode[selectedJavaMethod]}</pre>
                    </div>

                    <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 px-4 py-3 font-mono text-xs text-emerald-300">
                      Click any method button above to inspect portfolio metadata.
                    </div>
                  </div>
                )}

                {/* Projects tab */}

                {activeTab === 'projects' && (
                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {PROJECTS.map((project, idx) => (
                        <button
                          key={project.title}
                          type="button"
                          onClick={() => setSelectedProjectIdx(idx)}
                          className={`${buttonClass} ${
                            selectedProjectIdx === idx
                              ? 'bg-emerald-500 text-black font-semibold'
                              : 'border border-zinc-800 bg-zinc-950 text-zinc-400 hover:text-white'
                          }`}
                        >
                          {project.title
                            .split('–')[0]
                            .split(':')[0]
                            .trim()}
                        </button>
                      ))}
                    </div>

                    {activeProject && (
                      <div className="rounded-2xl border border-zinc-800 bg-black/90 p-5 space-y-4">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <span className="font-mono text-[11px] text-emerald-400">
                              {activeProject.category}
                            </span>

                            <h3 className="text-lg sm:text-xl font-bold text-white mt-0.5">
                              {activeProject.title}
                            </h3>
                          </div>

                          <div className="flex items-center gap-2">
                            {activeProject.github && (
                              <a
                                href={activeProject.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-1.5 font-mono text-xs text-zinc-300 hover:border-emerald-500/50 hover:text-emerald-300"
                              >
                                <Github size={13} />
                                Code
                              </a>
                            )}

                            {activeProject.demo && (
                              <a
                                href={activeProject.demo}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-1.5 font-mono text-xs font-semibold text-black hover:bg-emerald-400"
                              >
                                Live
                                <ExternalLink size={13} />
                              </a>
                            )}
                          </div>
                        </div>

                        <p className="text-sm text-zinc-400 leading-relaxed">
                          {activeProject.description}
                        </p>

                        <div className="flex flex-wrap gap-1.5">
                          {activeProject.tech.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md border border-zinc-800 bg-zinc-950 px-2.5 py-1 font-mono text-[11px] text-emerald-400"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Terminal tab */}

                {activeTab === 'terminal' && (
                  <div className="flex flex-col h-full justify-between space-y-3">
                    <div
                      ref={terminalLogsRef}
                      className="rounded-2xl border border-zinc-800 bg-black/95 p-4 font-mono text-xs space-y-2 min-h-[210px] max-h-[260px] overflow-y-auto"
                    >
                      {terminalLogs.map((entry, idx) => (
                        <div
                          key={idx}
                          className="leading-relaxed break-words"
                        >
                          {entry.type === 'system' && (
                            <span className="text-zinc-500">
                              {entry.text}
                            </span>
                          )}

                          {entry.type === 'command' && (
                            <div className="text-emerald-400">
                              <span className="text-zinc-500">
                                pratik@dev:~${' '}
                              </span>
                              {entry.text}
                            </div>
                          )}

                          {entry.type === 'output' && (
                            <div className="text-zinc-300 pl-2 whitespace-pre-wrap">
                              {entry.text}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>

                    <div className="space-y-2.5">
                      <div className="flex flex-wrap gap-1.5">
                        {QUICK_COMMANDS.map((cmd) => (
                          <button
                            key={cmd}
                            type="button"
                            onClick={() => runTerminalCommand(cmd)}
                            className="rounded-lg border border-zinc-800 bg-zinc-950 px-2.5 py-1 font-mono text-[11px] text-zinc-400 hover:border-emerald-500/50 hover:text-emerald-300 transition-colors"
                          >
                            $ {cmd}
                          </button>
                        ))}
                      </div>

                      <form
                        onSubmit={handleTerminalSubmit}
                        className="flex items-center gap-2"
                      >
                        <div className="flex-1 min-w-0 flex items-center gap-2 rounded-xl border border-zinc-800 bg-black px-3 py-2 font-mono text-xs focus-within:border-emerald-500/60">
                          <span className="text-emerald-400 shrink-0">
                            $
                          </span>

                          <input
                            ref={terminalInputRef}
                            type="text"
                            value={terminalInput}
                            onChange={(e) => setTerminalInput(e.target.value)}
                            placeholder='Type "help"...'
                            aria-label="Portfolio terminal command"
                            autoComplete="off"
                            spellCheck={false}
                            className="w-full min-w-0 bg-transparent text-white placeholder:text-zinc-600 focus:outline-none"
                          />
                        </div>

                        <button
                          type="submit"
                          className="rounded-xl bg-emerald-500 px-3.5 py-2 font-mono text-xs font-semibold text-black hover:bg-emerald-400"
                        >
                          Run
                        </button>
                      </form>
                    </div>
                  </div>
                )}

                {/* Workbench footer */}

                <div className="mt-5 pt-3 border-t border-white/5 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-zinc-500">
                  <span>
                    B.Tech CE '27 · GEC Bhavnagar
                  </span>

                  <span className="text-emerald-400/80">
                    Ctrl+K for Quick Jump
                  </span>
                </div>
              </div>

              {/* Right ASCII cat stage */}

              <div className="md:col-span-5 min-w-0 bg-black flex flex-col items-center justify-between p-4 sm:p-5">

                <div className="relative w-full h-[230px] sm:h-[280px] md:h-[320px] lg:h-[360px]">
                  <Cat
                    image="/cat.jpg"
                    gaps={gaps}
                    colorMode={colorMode}
                    reassembleKey={reassembleKey}
                  />
                </div>

                {/* Cat controls */}

                <div className="mt-2 flex flex-wrap max-w-full items-center justify-center gap-1.5 rounded-2xl border border-zinc-800/90 bg-zinc-950/90 px-3 py-1.5">

                  {COLOR_MODES.map((mode) => (
                    <button
                      key={mode.id}
                      type="button"
                      aria-pressed={colorMode === mode.id}
                      onClick={() => setColorMode(mode.id)}
                      className={`${buttonClass} ${
                        colorMode === mode.id
                          ? activeButton
                          : inactiveButton
                      }`}
                    >
                      {mode.label}
                    </button>
                  ))}

                  {/* Particle density */}

                  <button
                    type="button"
                    onClick={toggleGaps}
                    aria-label={`Cycle particle density, current gap ${gaps}px`}
                    className={`${buttonClass} bg-amber-500/15 text-amber-300 border border-amber-500/40`}
                  >
                    {GAP_OPTIONS.find(
                      (option) => option.value === Number(gaps)
                    )?.label ?? 'Custom'}
                  </button>

                  {/* Replay animation */}

                  <button
                    type="button"
                    onClick={onReplayCat}
                    className="inline-flex items-center gap-1 rounded-lg bg-zinc-900 border border-zinc-800 px-2.5 py-1 font-mono text-[11px] text-zinc-300 hover:border-emerald-500/50 hover:text-emerald-300 transition-colors"
                  >
                    <RefreshCw size={11} />
                    Replay
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InteractiveWorkbench;