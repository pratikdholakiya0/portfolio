import React from 'react';
import { PROFILE } from '../data/portfolioData';

const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 border-t border-white/5 bg-zinc-950/60">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3.5 py-1 font-mono text-xs font-medium text-emerald-400 mb-4">
            01 // ABOUT ME
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Clean Architecture, Built to Scale
          </h2>
        </div>

        <div className="grid xl:grid-cols-12 gap-8 xl:gap-10 items-start">
          <div className="xl:col-span-7 min-w-0 space-y-5 text-base sm:text-lg text-zinc-400 leading-relaxed">
            {PROFILE.aboutParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}

            {/* Mini terminal spec card */}
            <div className="mt-6 rounded-2xl border border-zinc-800/90 bg-black/80 p-5 font-mono text-xs sm:text-sm overflow-hidden">
              <div className="flex items-center gap-2 pb-3 mb-3 border-b border-zinc-800/80 text-zinc-500">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-500/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/70" />
                <span className="ml-2 text-xs">pratik@dev:~/profile.json</span>
              </div>
              <pre className="text-zinc-300 overflow-x-auto leading-relaxed">
{`{
  "name": "${PROFILE.name}",
  "focus": ["Java 21", "Spring Boot", "Kafka", "Microservices"],
  "principles": ["Clean Code", "Event-Driven Design"],
  "location": "${PROFILE.location}"
}`}
              </pre>
            </div>
          </div>

          <div className="xl:col-span-5 min-w-0 grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] xl:grid-cols-2 gap-4">
            {PROFILE.highlights.map((item, index) => {
              const spanFullLast =
                PROFILE.highlights.length % 2 === 1 && index === PROFILE.highlights.length - 1;
              return (
                <div
                  key={item.label}
                  className={`group rounded-2xl border border-zinc-800/90 bg-black/70 p-6 transition-all hover:border-emerald-500/40 hover:-translate-y-1 ${
                    spanFullLast ? 'xl:col-span-2' : ''
                  }`}
                >
                  <div className="font-mono text-3xl sm:text-4xl font-bold text-emerald-400 mb-2">
                    {item.value}
                  </div>
                  <div className="font-semibold text-white text-sm sm:text-base">
                    {item.label}
                  </div>
                  <div className="text-xs text-zinc-500 mt-1">{item.detail}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
