import React from 'react';
import { Award, GraduationCap } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION } from '../data/portfolioData';

const EducationSection = () => {
  return (
    <section
      id="education"
      className="py-24 px-4 sm:px-6 lg:px-8 border-t border-white/5 bg-zinc-950/60"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3.5 py-1 font-mono text-xs font-medium text-emerald-400 mb-4">
            05 // CREDENTIALS
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Education
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          <div className={`${CERTIFICATIONS.length > 0 ? 'lg:col-span-7' : 'lg:col-span-12'} min-w-0 space-y-4`}>
            {EDUCATION.map((edu) => (
              <div
                key={edu.degree}
                className="h-full rounded-2xl border border-zinc-800/90 bg-black/80 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 transition-all hover:border-emerald-500/40"
              >
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 font-mono text-xs text-emerald-400">
                    <GraduationCap size={16} />
                    <span>{edu.period}</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white">{edu.degree}</h3>
                  <p className="text-zinc-400 font-medium">{edu.institution}</p>
                </div>

                <div className="shrink-0 rounded-2xl border border-zinc-800 bg-zinc-950 px-6 py-4 text-center">
                  <div className="font-mono text-xs uppercase tracking-wider text-zinc-500 mb-1">
                    CGPA
                  </div>
                  <div className="font-mono text-3xl font-bold text-emerald-400">{edu.gpa}</div>
                </div>
              </div>
            ))}
          </div>

          {CERTIFICATIONS.length > 0 && (
            <div className="lg:col-span-5 min-w-0 grid gap-4">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.title}
                  className="rounded-2xl border border-zinc-800/90 bg-black/80 p-6 flex items-center gap-4 transition-all hover:border-emerald-500/40"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-400">
                    <Award size={20} />
                  </span>
                  <div>
                    <h3 className="font-semibold text-white">{cert.title}</h3>
                    <p className="text-xs font-mono text-zinc-500 mt-0.5">{cert.issuer}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
