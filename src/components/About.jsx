import { PERSONAL_INFO } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import { CodeIcon, GraduationCapIcon, MailIcon, MessageSquareIcon, SparklesIcon } from './Icons';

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
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#EF4444]">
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
                className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#2563EB]/20 blur-3xl"
              />

              <div className="relative z-10 flex h-full flex-col justify-between gap-8">
                <div className="space-y-5 text-base leading-relaxed text-[#E4E4E7] sm:text-lg">
                  <p>
                    I&apos;m <span className="font-semibold text-white">Pavan HA</span>, currently pursuing my{' '}
                    <span className="text-[#60A5FA]">Master of Computer Applications</span> at{' '}
                    <span className="font-medium text-white">Chanakya University</span> after completing my{' '}
                    <span className="text-white">BCA at BGS Science Academy</span>. I&apos;m passionate about
                    technology, software development and exploring new possibilities through code.
                  </p>
                  <p className="text-[#94A3B8]">
                    I enjoy learning, experimenting with ideas and building projects that combine creativity with
                    technology. Alongside coding, I bring{' '}
                    <span className="font-medium text-white">good communication skills</span> that help me
                    collaborate clearly and express technical ideas effectively. My goal is to continuously improve
                    my skills and grow into a capable software developer.
                  </p>
                </div>

                {/* Bottom Code-Inspired Signature Strip */}
                <div className="flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#3B82F6]/35 bg-[#2563EB]/15 px-3.5 py-1.5 font-mono text-xs text-[#60A5FA]">
                    <SparklesIcon className="h-3.5 w-3.5" />
                    Curiosity-Driven Builder
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#EF4444]/35 bg-[#EF4444]/15 px-3.5 py-1.5 font-mono text-xs text-white">
                    <MessageSquareIcon className="h-3.5 w-3.5 text-[#EF4444]" />
                    Good Communication Skills
                  </span>
                </div>
              </div>
            </div>

            {/* Right Bento Cards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              <div className="glass-panel glass-panel-hover rounded-3xl p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#94A3B8]">
                      Current Role
                    </p>
                    <h3 className="mt-2 font-display text-lg font-semibold text-white">
                      {PERSONAL_INFO.role}
                    </h3>
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-[#3B82F6]/40 bg-[#2563EB]/15 text-[#60A5FA]">
                    <CodeIcon className="h-5 w-5" />
                  </span>
                </div>
              </div>

              <div className="glass-panel glass-panel-hover rounded-3xl p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#94A3B8]">
                      University
                    </p>
                    <h3 className="mt-2 font-display text-lg font-semibold text-white">
                      {PERSONAL_INFO.education.institution}
                    </h3>
                    <p className="mt-1 text-sm text-[#60A5FA]">
                      {PERSONAL_INFO.education.degree}
                    </p>
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-[#EF4444]/40 bg-[#EF4444]/15 text-[#EF4444]">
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
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#94A3B8]">
                      Direct Contact
                    </p>
                    <p className="mt-2 truncate font-display text-base font-semibold text-white transition-colors group-hover:text-[#60A5FA] sm:text-lg">
                      {PERSONAL_INFO.email}
                    </p>
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-white transition-transform duration-300 group-hover:scale-105">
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
