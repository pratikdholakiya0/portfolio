import React, { useEffect, useRef, useState } from 'react';

import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Send,
  Loader2,
} from 'lucide-react';

import { PROFILE } from '../data/portfolioData';

// Particle Background Animation

const ParticleBackdrop = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const ctx = canvas.getContext('2d');

    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let width = 0;
    let height = 0;
    let animationId = 0;

    const pointer = { x: -999, y: -999 };

    const stars = [];

    const resize = () => {
      const parent = canvas.parentElement;

      if (!parent) return;

      const rect = parent.getBoundingClientRect();

      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = Math.floor(rect.width);
      height = Math.floor(rect.height);

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      stars.length = 0;

      const count = Math.min(
        90,
        Math.max(36, Math.floor((width * height) / 9500))
      );

      for (let i = 0; i < count; i++) {
        const bx = Math.random() * width;
        const by = Math.random() * height;

        stars.push({
          x: bx,
          y: by,
          bx,
          by,
          vx: (Math.random() - 0.5) * 0.22,
          vy: (Math.random() - 0.5) * 0.22,
          r: 1 + Math.random() * 1.4,

          hue:
            i % 3 === 0
              ? '16, 185, 129'
              : i % 3 === 1
              ? '56, 189, 248'
              : '245, 158, 11',

          alpha: 0.28 + Math.random() * 0.45,
        });
      }
    };

    const onPointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();

      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    };

    const onPointerLeave = () => {
      pointer.x = -999;
      pointer.y = -999;
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];

        if (!prefersReducedMotion) {
          s.bx = (s.bx + s.vx + width) % width;
          s.by = (s.by + s.vy + height) % height;
        }

        const dx = pointer.x - s.bx;
        const dy = pointer.y - s.by;

        const dist = Math.hypot(dx, dy);

        let tx = s.bx;
        let ty = s.by;

        if (dist < 110 && dist > 0.1) {
          const force = (110 - dist) / 110;

          tx -= (dx / dist) * force * 26;
          ty -= (dy / dist) * force * 26;
        }

        s.x += (tx - s.x) * 0.12;
        s.y += (ty - s.y) * 0.12;

        ctx.fillStyle = `rgba(${s.hue}, ${s.alpha})`;

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      animationId = requestAnimationFrame(render);
    };

    const observer = new ResizeObserver(resize);

    if (canvas.parentElement) {
      observer.observe(canvas.parentElement);
    }

    resize();

    animationId = requestAnimationFrame(render);

    const parentEl = canvas.parentElement;

    parentEl?.addEventListener('pointermove', onPointerMove);
    parentEl?.addEventListener('pointerleave', onPointerLeave);

    return () => {
      cancelAnimationFrame(animationId);

      observer.disconnect();

      parentEl?.removeEventListener(
        'pointermove',
        onPointerMove
      );

      parentEl?.removeEventListener(
        'pointerleave',
        onPointerLeave
      );
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full"
    />
  );
};

// Contact Section

const ContactSection = () => {

  const [copied, setCopied] = useState(false);

  const [senderName, setSenderName] = useState('');

  const [senderEmail, setSenderEmail] = useState('');

  const [message, setMessage] = useState('');

  const [sending, setSending] = useState(false);

  const [status, setStatus] = useState({
    type: '',
    message: '',
  });

  // Copy Email

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);

      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);

    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  // Send Email Using Node.js API

  const handleComposeMail = async (e) => {
    e.preventDefault();

    if (sending) return;

    setStatus({
      type: '',
      message: '',
    });

    // Form Validation

    if (
      !senderName.trim() ||
      !senderEmail.trim() ||
      !message.trim()
    ) {
      setStatus({
        type: 'error',
        message: 'Please fill in all fields.',
      });

      return;
    }

    setSending(true);

    try {

      const apiUrl = (
        import.meta.env.VITE_API_URL || ''
      ).replace(/\/+$/, '');

      const response = await fetch(
        `${apiUrl}/api/send-mail`,
        {
          method: 'POST',

          headers: {
            'Content-Type': 'application/json',
          },

          body: JSON.stringify({
            to: PROFILE.email,

            subject: `Portfolio Inquiry from ${senderName.trim()}`,

            message: `
Name: ${senderName.trim()}
Email: ${senderEmail.trim()}

Message:
${message.trim()}
            `.trim(),

            replyTo: senderEmail.trim(),
          }),
        }
      );

      const result = await response.json().catch(() => null);

      if (!response.ok || !result?.success) {
        throw new Error(
          result?.message ||
          'Unable to send message. Please try again.'
        );
      }

      // Success Message

      setStatus({
        type: 'success',
        message: 'Message sent successfully!',
      });

      // Clear Form

      setSenderName('');
      setSenderEmail('');
      setMessage('');

    } catch (error) {

      setStatus({
        type: 'error',

        message:
          error.message === 'Failed to fetch'
            ? 'Could not connect to the mail server. Please try again.'
            : error.message || 'Something went wrong.',
      });

    } finally {
      setSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-20 px-4 sm:px-6 lg:px-8 border-t border-white/5 bg-black"
    >
      <div className="max-w-7xl mx-auto">

        <div className="relative overflow-hidden rounded-3xl border border-zinc-800/90 bg-[#050507] p-6 sm:p-10 lg:p-14">

          <ParticleBackdrop />

          <div className="relative z-10 grid lg:grid-cols-12 gap-10 items-start">

            {/* Left: Direct Channels */}

            <div className="lg:col-span-6 min-w-0 space-y-6">

              <div>

                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3.5 py-1 font-mono text-xs font-medium text-emerald-400 mb-4">
                  04 // CONNECT
                </span>

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
                  Let&apos;s Build Something Reliable.
                </h2>

                <p className="text-zinc-400 mt-4 text-base sm:text-lg leading-relaxed">
                  I&apos;m open to Java backend internships,
                  full-time software engineering roles,
                  and distributed-systems collaborations.
                </p>

              </div>

              <div className="space-y-3 pt-2">

                {/* Email Card */}

                <div className="flex items-center justify-between gap-3 rounded-2xl border border-zinc-800 bg-black/85 px-5 py-4 backdrop-blur-sm">

                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="flex items-center gap-3 min-w-0 group"
                  >

                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">

                      <Mail size={18} />

                    </span>

                    <div className="min-w-0">

                      <div className="font-mono text-xs text-zinc-500">
                        Email
                      </div>

                      <div className="text-sm sm:text-base font-medium text-zinc-200 truncate group-hover:text-emerald-400 transition-colors">
                        {PROFILE.email}
                      </div>

                    </div>

                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="shrink-0 inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-1.5 font-mono text-xs text-zinc-300 hover:border-emerald-500/50 hover:text-emerald-300 transition-colors"
                  >

                    {copied ? (
                      <Check
                        size={13}
                        className="text-emerald-400"
                      />
                    ) : (
                      <Copy size={13} />
                    )}

                    <span>
                      {copied ? 'Copied' : 'Copy'}
                    </span>

                  </button>

                </div>

                {/* Social Links */}

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-3">

                  {/* LinkedIn */}

                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-2xl border border-zinc-800 bg-black/85 px-5 py-4 group transition-colors hover:border-emerald-500/40 backdrop-blur-sm"
                  >

                    <div className="flex items-center gap-3">

                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-900 text-zinc-300 group-hover:text-emerald-400">

                        <Linkedin size={18} />

                      </span>

                      <div>

                        <div className="font-mono text-xs text-zinc-500">
                          LinkedIn
                        </div>

                        <div className="text-sm font-medium text-zinc-200">
                          Connect
                        </div>

                      </div>

                    </div>

                    <ArrowUpRight
                      size={16}
                      className="text-zinc-500 group-hover:text-emerald-400"
                    />

                  </a>

                  {/* GitHub */}

                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-2xl border border-zinc-800 bg-black/85 px-5 py-4 group transition-colors hover:border-emerald-500/40 backdrop-blur-sm"
                  >

                    <div className="flex items-center gap-3">

                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-900 text-zinc-300 group-hover:text-emerald-400">

                        <Github size={18} />

                      </span>

                      <div>

                        <div className="font-mono text-xs text-zinc-500">
                          GitHub
                        </div>

                        <div className="text-sm font-medium text-zinc-200">
                          @pratikdholakiya0
                        </div>

                      </div>

                    </div>

                    <ArrowUpRight
                      size={16}
                      className="text-zinc-500 group-hover:text-emerald-400"
                    />

                  </a>

                </div>

              </div>

            </div>

            {/* Right: Email Composer */}

            <form
              onSubmit={handleComposeMail}
              className="lg:col-span-6 min-w-0 rounded-2xl border border-zinc-800 bg-black/90 p-6 sm:p-8 space-y-4 backdrop-blur-sm"
            >

              {/* Form Header */}

              <div className="font-mono text-xs text-zinc-400 flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800/80 pb-3">

                <span>new_message.sh</span>

                <span className="text-emerald-400 truncate max-w-full">
                  SMTP CONNECT
                </span>

              </div>

              {/* Name */}

              <div>

                <label
                  htmlFor="contact-name"
                  className="block font-mono text-xs text-zinc-400 mb-2"
                >
                  Your Name
                </label>

                <input
                  id="contact-name"
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Alex Mercer"
                  required
                  disabled={sending}
                  maxLength={100}
                  className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:border-emerald-500 focus:outline-none disabled:opacity-50"
                />

              </div>

              {/* Email */}

              <div>

                <label
                  htmlFor="contact-email"
                  className="block font-mono text-xs text-zinc-400 mb-2"
                >
                  Your Email
                </label>

                <input
                  id="contact-email"
                  type="email"
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="alex@example.com"
                  required
                  disabled={sending}
                  maxLength={254}
                  className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:border-emerald-500 focus:outline-none disabled:opacity-50"
                />

              </div>

              {/* Message */}

              <div>

                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs text-zinc-400 mb-2"
                >
                  Message
                </label>

                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Hi Pratik, let's talk about a Java backend opportunity..."
                  required
                  disabled={sending}
                  maxLength={5000}
                  className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:border-emerald-500 focus:outline-none resize-none disabled:opacity-50"
                />

              </div>

              {/* Send Button */}

              <button
                type="submit"
                disabled={sending}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-semibold text-black transition-all hover:bg-emerald-400 disabled:opacity-50 disabled:cursor-not-allowed"
              >

                {sending ? (
                  <Loader2
                    size={16}
                    className="animate-spin"
                  />
                ) : (
                  <Send size={16} />
                )}

                <span>
                  {sending ? 'Sending...' : 'Send Message'}
                </span>

              </button>

              {/* Success and Error Messages */}

              <div role="status" aria-live="polite">

                {status.message && (

                  <div
                    className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-mono ${
                      status.type === 'success'
                        ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400'
                        : 'border-rose-500/30 bg-rose-500/10 text-rose-400'
                    }`}
                  >

                    {status.type === 'success' && (
                      <Check size={16} />
                    )}

                    {status.message}

                  </div>

                )}

              </div>

            </form>

          </div>

        </div>

      </div>

    </section>
  );
};

export default ContactSection;