import { useEffect, useState } from 'react';
import { HERO_TITLES, PERSONAL_INFO } from '../data/portfolioData';
import { ArrowUpRightIcon, CodeIcon, GraduationCapIcon, MessageSquareIcon } from './Icons';

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % HERO_TITLES.length);
    }, 2600);

    return () => clearInterval(interval);
  }, []);

  const handleMouseMove = (event) => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * -10;
    setTilt({ x, y });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden pb-16 pt-28 sm:pt-32"
    >
      {/* Animated Ambient Background Elements (Blue, Red, Black) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="bg-grid-obsidian absolute inset-0 opacity-65 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_78%)]" />
        <div className="animate-pulse-soft absolute -left-24 top-20 h-80 w-80 rounded-full bg-[#2563EB]/25 blur-[120px]" />
        <div className="animate-pulse-soft absolute -right-24 bottom-16 h-96 w-96 rounded-full bg-[#EF4444]/20 blur-[130px]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy & CTAs */}
          <div className="space-y-7 text-center lg:col-span-7 lg:text-left">
            {/* Status & Role Pill */}
            <div className="animate-fade-up inline-flex flex-wrap items-center justify-center gap-2.5 rounded-full border border-[#3B82F6]/40 bg-[#0D1220]/85 px-4 py-1.5 backdrop-blur-md lg:justify-start">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#EF4444] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#EF4444]" />
              </span>
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-white/85">
                {PERSONAL_INFO.education.year} • {PERSONAL_INFO.education.institution}
              </span>
            </div>

            {/* Main Heading */}
            <div className="animate-fade-up space-y-4 [animation-delay:120ms]">
              <h1 className="font-display text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-6xl lg:text-[4.1rem]">
                HEY, I&apos;M{' '}
                <span className="animate-gradient-x bg-gradient-to-r from-[#FFFFFF] via-[#3B82F6] to-[#EF4444] bg-clip-text text-transparent">
                  PAVAN HA.
                </span>
              </h1>

              {/* Animated Role Switcher */}
              <div className="flex min-h-[2.5rem] items-center justify-center gap-2.5 lg:justify-start">
                <span className="font-mono text-sm text-[#EF4444]" aria-hidden="true">
                  &gt;_
                </span>
                <p className="sr-only">{HERO_TITLES.join(' • ')}</p>
                <p
                  key={HERO_TITLES[roleIndex]}
                  aria-hidden="true"
                  className="animate-role-in font-display text-lg font-semibold tracking-wide text-[#60A5FA] sm:text-2xl"
                >
                  {HERO_TITLES[roleIndex]}
                </p>
              </div>
            </div>

            {/* Supporting Text */}
            <p className="animate-fade-up mx-auto max-w-2xl text-base leading-relaxed text-[#94A3B8] [animation-delay:220ms] sm:text-lg lg:mx-0">
              An MCA student exploring the world of technology, building ideas into reality, and constantly
              learning something new.
            </p>

            {/* Primary CTAs */}
            <div className="animate-fade-up flex flex-col items-center justify-center gap-3.5 pt-2 [animation-delay:320ms] sm:flex-row lg:justify-start">
              <a
                href="#projects"
                className="group inline-flex w-full items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#2563EB] to-[#EF4444] px-7 py-3.5 text-sm font-semibold tracking-wide text-white shadow-[0_0_32px_rgba(37,99,235,0.45)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_42px_rgba(239,68,68,0.55)] sm:w-auto"
              >
                <span>View My Projects</span>
                <ArrowUpRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="#contact"
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/20 bg-[#0D1220]/85 px-7 py-3.5 text-sm font-semibold tracking-wide text-white backdrop-blur-md transition-all duration-300 hover:border-[#3B82F6] hover:bg-[#2563EB]/20 sm:w-auto"
              >
                <span>Let&apos;s Connect</span>
              </a>
            </div>
          </div>

          {/* Right Animated Developer Identity Console (No Avatar) */}
          <div className="flex justify-center lg:col-span-5">
            <div
              onMouseMove={handleMouseMove}
              onMouseLeave={resetTilt}
              className="relative w-full max-w-[420px]"
            >
              {/* Outer Ambient Glow */}
              <div
                aria-hidden="true"
                className="animate-pulse-soft absolute -inset-4 rounded-[2.2rem] bg-gradient-to-tr from-[#2563EB]/30 via-transparent to-[#EF4444]/30 blur-2xl"
              />

              {/* Subtle Rotating Accent Ring */}
              <div
                aria-hidden="true"
                className="animate-spin-slow pointer-events-none absolute -inset-3 rounded-3xl border border-dashed border-[#3B82F6]/25"
              />

              {/* Interactive 3D Tilt Terminal Card */}
              <div
                style={{
                  transform: `perspective(950px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
                  transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
                className="glass-panel animate-float-slow relative overflow-hidden rounded-3xl p-6 shadow-[0_24px_60px_-15px_rgba(37,99,235,0.4)] sm:p-7"
              >
                {/* Animated Scan Beam */}
                <div
                  aria-hidden="true"
                  className="animate-scan-beam pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-transparent via-[#3B82F6]/10 to-transparent"
                />

                {/* Top Window Controls */}
                <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#EF4444]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#3B82F6]" />
                  </div>
                  <span className="font-mono text-[11px] uppercase tracking-widest text-[#94A3B8]">
                    pavan.identity.ts
                  </span>
                </div>

                {/* Live Identity Specs */}
                <div className="relative z-10 mt-5 space-y-3.5 font-mono text-xs sm:text-[13px]">
                  <div className="rounded-2xl border border-white/10 bg-[#06070B]/80 p-3.5">
                    <p className="text-[#94A3B8]">
                      <span className="text-[#EF4444]">const</span>{' '}
                      <span className="text-white">developer</span>{' '}
                      <span className="text-[#3B82F6]">=</span> {'{'}
                    </p>
                    <p className="mt-1 pl-4 text-white">
                      name: <span className="text-[#60A5FA]">&quot;Pavan HA&quot;</span>,
                    </p>
                    <p className="pl-4 text-white">
                      current: <span className="text-[#60A5FA]">&quot;MCA • Chanakya University&quot;</span>,
                    </p>
                    <p className="pl-4 text-white">
                      bca: <span className="text-[#60A5FA]">&quot;BGS Science Academy (8.2 CGPA)&quot;</span>,
                    </p>
                    <p className="pl-4 text-white">
                      pu: <span className="text-[#60A5FA]">&quot;Golden Gleams (88%)&quot;</span>,
                    </p>
                    <p className="text-[#94A3B8]">{'}'}</p>
                  </div>

                  {/* Highlight Pills */}
                  <div className="grid grid-cols-3 gap-2.5 pt-1 font-sans">
                    <div className="rounded-2xl border border-[#3B82F6]/30 bg-[#2563EB]/10 p-3 text-center transition-colors hover:border-[#3B82F6]">
                      <CodeIcon className="mx-auto h-4 w-4 text-[#60A5FA]" />
                      <p className="mt-1.5 text-[11px] font-semibold text-white">5 Core Tech</p>
                    </div>
                    <div className="rounded-2xl border border-white/15 bg-white/5 p-3 text-center transition-colors hover:border-white/40">
                      <GraduationCapIcon className="mx-auto h-4 w-4 text-white" />
                      <p className="mt-1.5 text-[11px] font-semibold text-white">MCA 1st Yr</p>
                    </div>
                    <div className="rounded-2xl border border-[#EF4444]/30 bg-[#EF4444]/10 p-3 text-center transition-colors hover:border-[#EF4444]">
                      <MessageSquareIcon className="mx-auto h-4 w-4 text-[#EF4444]" />
                      <p className="mt-1.5 text-[11px] font-semibold text-white">Communicator</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-12 flex justify-center lg:mt-16">
          <a
            href="#about"
            aria-label="Scroll to About section"
            className="group inline-flex flex-col items-center gap-2 text-[#94A3B8] transition-colors hover:text-white"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.26em]">
              Scroll to explore
            </span>
            <span className="flex h-8 w-5 justify-center rounded-full border border-[#3B82F6]/50 p-1">
              <span className="animate-scroll-dot h-1.5 w-1.5 rounded-full bg-[#EF4444]" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
