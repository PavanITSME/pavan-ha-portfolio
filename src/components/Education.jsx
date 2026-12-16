import { PERSONAL_INFO } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import { GraduationCapIcon } from './Icons';

export default function Education() {
  const { ref, isVisible } = useReveal();
  const { degree, institution, year } = PERSONAL_INFO.education;

  return (
    <section id="education" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`reveal ${isVisible ? 'is-visible' : ''}`}
        >
          {/* Section Header */}
          <div className="mb-12 flex flex-col gap-3 sm:mb-14">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#C084FC]">
              02 // Academic Path
            </span>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              EDUCATION
            </h2>
          </div>

          {/* Timeline Wrapper */}
          <div className="relative pl-6 sm:pl-10">
            {/* Vertical Glowing Timeline Rail */}
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-2 top-2 w-px bg-gradient-to-b from-[#9B5CFF] via-[#C084FC]/50 to-transparent sm:left-3.5"
            />

            {/* Active Node */}
            <div
              aria-hidden="true"
              className="absolute left-0 top-7 flex h-4 w-4 items-center justify-center rounded-full border border-[#C084FC] bg-[#08070D] shadow-[0_0_16px_rgba(155,92,255,0.8)] sm:left-1.5"
            >
              <span className="h-2 w-2 rounded-full bg-[#9B5CFF]" />
            </div>

            {/* Education Card */}
            <article className="glass-panel glass-panel-hover relative overflow-hidden rounded-3xl p-7 sm:p-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-0 h-48 w-48 translate-x-12 -translate-y-12 rounded-full bg-[#9B5CFF]/15 blur-3xl"
              />

              <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#9B5CFF]/35 bg-[#9B5CFF]/15 px-3.5 py-1 text-xs font-medium text-[#C084FC]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#C084FC]" />
                    {year}
                  </div>

                  <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                    {degree}
                  </h3>

                  <p className="flex items-center gap-2.5 text-base font-medium text-[#A1A1AA] sm:text-lg">
                    <GraduationCapIcon className="h-5 w-5 text-[#9B5CFF]" />
                    <span>{institution}</span>
                  </p>
                </div>

                {/* Minimal Status Badge */}
                <div className="shrink-0 rounded-2xl border border-white/10 bg-[#08070D]/60 px-5 py-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A1A1AA]">
                    Program Status
                  </p>
                  <p className="mt-1 font-display text-sm font-semibold text-white">
                    Currently Pursuing
                  </p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
