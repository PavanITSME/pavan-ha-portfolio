import { EDUCATION_LIST } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import { GraduationCapIcon } from './Icons';

export default function Education() {
  const { ref, isVisible } = useReveal();

  return (
    <section id="education" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`reveal ${isVisible ? 'is-visible' : ''}`}
        >
          {/* Section Header */}
          <div className="mb-12 flex flex-col gap-3 sm:mb-14">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#EF4444]">
              02 // Academic Path
            </span>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              EDUCATION
            </h2>
          </div>

          {/* Multi-Stage Education Timeline */}
          <div className="relative space-y-6 pl-6 sm:pl-10">
            {/* Vertical Glowing Timeline Rail */}
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-2 top-2 w-px bg-gradient-to-b from-[#EF4444] via-[#3B82F6] to-transparent sm:left-3.5"
            />

            {EDUCATION_LIST.map((edu, index) => (
              <div key={edu.id} className="relative">
                {/* Timeline Node */}
                <div
                  aria-hidden="true"
                  className={`absolute -left-6 top-8 flex h-4 w-4 items-center justify-center rounded-full border bg-[#06070B] sm:-left-8.5 ${
                    edu.active
                      ? 'border-[#EF4444] shadow-[0_0_16px_rgba(239,68,68,0.85)]'
                      : 'border-[#3B82F6] shadow-[0_0_14px_rgba(59,130,246,0.65)]'
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      edu.active ? 'bg-[#EF4444] animate-pulse' : 'bg-[#3B82F6]'
                    }`}
                  />
                </div>

                {/* Education Card */}
                <article
                  style={{ transitionDelay: `${index * 90}ms` }}
                  className="glass-panel glass-panel-hover relative overflow-hidden rounded-3xl p-6 sm:p-8"
                >
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute right-0 top-0 h-44 w-44 translate-x-10 -translate-y-10 rounded-full blur-3xl ${
                      edu.active ? 'bg-[#EF4444]/15' : 'bg-[#2563EB]/15'
                    }`}
                  />

                  <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">
                    <div className="space-y-2.5">
                      <div
                        className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-medium ${
                          edu.active
                            ? 'border-[#EF4444]/40 bg-[#EF4444]/15 text-white'
                            : 'border-[#3B82F6]/35 bg-[#2563EB]/15 text-[#60A5FA]'
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            edu.active ? 'bg-[#EF4444]' : 'bg-[#3B82F6]'
                          }`}
                        />
                        {edu.period}
                      </div>

                      <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                        {edu.degree}
                      </h3>

                      <p className="flex items-center gap-2.5 text-sm font-medium text-[#94A3B8] sm:text-base">
                        <GraduationCapIcon
                          className={`h-5 w-5 ${edu.active ? 'text-[#EF4444]' : 'text-[#3B82F6]'}`}
                        />
                        <span>{edu.institution}</span>
                      </p>
                    </div>

                    {/* Score / Status Badge */}
                    <div className="shrink-0 rounded-2xl border border-white/15 bg-[#06070B]/70 px-5 py-3.5">
                      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#94A3B8]">
                        {edu.scoreLabel}
                      </p>
                      <p className="mt-1 font-display text-base font-bold text-white">
                        {edu.scoreValue}
                      </p>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
