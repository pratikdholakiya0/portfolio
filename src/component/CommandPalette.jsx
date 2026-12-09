import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Copy,
  Github,
  Linkedin,
  RefreshCw,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { NAV_ITEMS, PROFILE, PROJECTS } from '../data/portfolioData';

const CommandPalette = ({
  isOpen,
  onClose,
  onNavigate,
  onSetCatColor,
  onReplayCat,
}) => {
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const actions = [
    ...NAV_ITEMS.map((item) => ({
      id: `nav-${item.id}`,
      group: 'Navigate',
      label: `Jump to ${item.label}`,
      onRun: () => {
        onNavigate(item.id);
        onClose();
      },
    })),
    {
      id: 'cat-original',
      group: 'ASCII Cat',
      label: 'Cat Palette: True Color',
      icon: Sparkles,
      onRun: () => {
        onSetCatColor('original');
        onNavigate('home');
        onClose();
      },
    },
    {
      id: 'cat-emerald',
      group: 'ASCII Cat',
      label: 'Cat Palette: Terminal Green',
      icon: Sparkles,
      onRun: () => {
        onSetCatColor('emerald');
        onNavigate('home');
        onClose();
      },
    },
    {
      id: 'cat-amber',
      group: 'ASCII Cat',
      label: 'Cat Palette: Warm Amber',
      icon: Sparkles,
      onRun: () => {
        onSetCatColor('amber');
        onNavigate('home');
        onClose();
      },
    },
    {
      id: 'cat-replay',
      group: 'ASCII Cat',
      label: 'Replay Cat Particle Animation',
      icon: RefreshCw,
      onRun: () => {
        onReplayCat();
        onNavigate('home');
        onClose();
      },
    },
    {
      id: 'copy-email',
      group: 'Contact',
      label: copied ? 'Copied Email!' : `Copy Email (${PROFILE.email})`,
      icon: Copy,
      onRun: async () => {
        try {
          await navigator.clipboard.writeText(PROFILE.email);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        } catch {
          window.location.href = `mailto:${PROFILE.email}`;
        }
      },
    },
    {
      id: 'open-github',
      group: 'Links',
      label: 'Open GitHub Profile',
      icon: Github,
      onRun: () => window.open(PROFILE.github, '_blank', 'noopener,noreferrer'),
    },
    {
      id: 'open-linkedin',
      group: 'Links',
      label: 'Open LinkedIn Profile',
      icon: Linkedin,
      onRun: () => window.open(PROFILE.linkedin, '_blank', 'noopener,noreferrer'),
    },
    ...PROJECTS.map((project) => ({
      id: `proj-${project.title}`,
      group: 'Projects',
      label: project.title,
      onRun: () => window.open(project.github, '_blank', 'noopener,noreferrer'),
    })),
  ];

  const q = query.trim().toLowerCase();
  const filtered = q
    ? actions.filter(
        (a) => a.label.toLowerCase().includes(q) || a.group.toLowerCase().includes(q)
      )
    : actions;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center bg-black/75 backdrop-blur-sm p-4 pt-20 sm:pt-28"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Quick Jump Command Palette"
    >
      <div
        className="w-full max-w-xl rounded-2xl border border-zinc-800 bg-zinc-950 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-zinc-800 px-4 py-3.5">
          <Search size={16} className="text-zinc-500 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search sections, projects, or cat commands..."
            className="w-full bg-transparent text-sm text-white placeholder:text-zinc-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="rounded-lg p-1 text-zinc-400 hover:bg-zinc-900 hover:text-white"
          >
            <X size={16} />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center font-mono text-xs text-zinc-500">
              No matching commands found.
            </div>
          ) : (
            filtered.map((action) => {
              const Icon = action.icon || ArrowRight;
              return (
                <button
                  key={action.id}
                  type="button"
                  onClick={action.onRun}
                  className="w-full flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm text-zinc-200 hover:bg-emerald-500/15 hover:text-emerald-300 transition-colors"
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <Icon size={14} className="text-emerald-400 shrink-0" />
                    <span className="truncate">{action.label}</span>
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 shrink-0">
                    {action.group}
                  </span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;
