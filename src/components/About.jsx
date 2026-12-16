import { PERSONAL_INFO } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import { CodeIcon, GraduationCapIcon, MailIcon, SparklesIcon } from './Icons';

export default function About() {
  const { ref, isVisible } = useReveal();

  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`reveal ${isVisible ? 'is-visible' : ''}`}
        >
          {/* Section Header */}
          <div className="mb-12 flex flex-col gap-3 sm:mb-16">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#C084FC]">
              01 // Identity &amp; Vision
            </span>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              A LITTLE ABOUT ME
            </h2>
          </div>

          {/* Asymmetrical Editorial Layout */}
          <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
            {/* Left Narrative Panel */}
            <div className="glass-panel glass-panel-hover relative overflow-hidden rounded-3xl p-7 sm:p-10 lg:col-span-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#9B5CFF]/15 blur-3xl"
              />

              <div className="relative z-10 flex h-full flex-col justify-between gap-8">
                <div className="space-y-5 text-base leading-relaxed text-[#E4E4E7] sm:text-lg">
                  <p>
                    I&apos;m <span className="font-semibold text-white">Pavan HA</span>, currently pursuing my{' '}
                    <span className="text-[#C084FC]">Master of Computer Applications</span> at{' '}
                    <span className="font-medium text-white">Chanakya University</span>. I&apos;m passionate about
                    technology, software development and exploring new possibilities through code.
                  </p>
                  <p className="text-[#A1A1AA]">
                    I enjoy learning, experimenting with ideas and building projects that combine creativity with
                    technology. My goal is to continuously improve my skills and grow into a capable software
                    developer.
                  </p>
                </div>

                {/* Bottom Code-Inspired Signature Strip */}
                <div className="flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#9B5CFF]/30 bg-[#9B5CFF]/10 px-3.5 py-1.5 font-mono text-xs text-[#C084FC]">
                    <SparklesIcon className="h-3.5 w-3.5" />
                    Curiosity-Driven Builder
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 font-mono text-xs text-[#A1A1AA]">
                    MCA • 1st Year
                  </span>
                </div>
              </div>
            </div>

            {/* Right Bento Cards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              <div className="glass-panel glass-panel-hover rounded-3xl p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A1A1AA]">
                      Current Role
                    </p>
                    <h3 className="mt-2 font-display text-lg font-semibold text-white">
                      {PERSONAL_INFO.role}
                    </h3>
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-[#9B5CFF]/30 bg-[#9B5CFF]/15 text-[#C084FC]">
                    <CodeIcon className="h-5 w-5" />
                  </span>
                </div>
              </div>

              <div className="glass-panel glass-panel-hover rounded-3xl p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A1A1AA]">
                      University
                    </p>
                    <h3 className="mt-2 font-display text-lg font-semibold text-white">
                      {PERSONAL_INFO.education.institution}
                    </h3>
                    <p className="mt-1 text-sm text-[#C084FC]">
                      {PERSONAL_INFO.education.degree}
                    </p>
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-[#9B5CFF]/30 bg-[#9B5CFF]/15 text-[#C084FC]">
                    <GraduationCapIcon className="h-5 w-5" />
                  </span>
                </div>
              </div>

              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="glass-panel glass-panel-hover group rounded-3xl p-6 sm:col-span-2 lg:col-span-1"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A1A1AA]">
                      Direct Contact
                    </p>
                    <p className="mt-2 truncate font-display text-base font-semibold text-white transition-colors group-hover:text-[#C084FC] sm:text-lg">
                      {PERSONAL_INFO.email}
                    </p>
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-[#9B5CFF]/30 bg-[#9B5CFF]/15 text-[#C084FC] transition-transform duration-300 group-hover:scale-105">
                    <MailIcon className="h-5 w-5" />
                  </span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
