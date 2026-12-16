import { useEffect, useState } from 'react';
import avatar3d from '../assets/avatar-3d.jpg';
import { HERO_TITLES, PERSONAL_INFO } from '../data/portfolioData';
import { ArrowUpRightIcon } from './Icons';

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
      {/* Animated Ambient Background Elements */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="bg-grid-obsidian absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_78%)]" />
        <div className="animate-pulse-soft absolute -left-24 top-20 h-80 w-80 rounded-full bg-[#9B5CFF]/20 blur-[110px]" />
        <div className="animate-pulse-soft absolute -right-24 bottom-16 h-96 w-96 rounded-full bg-[#C084FC]/15 blur-[130px]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy & CTAs */}
          <div className="order-2 space-y-7 text-center lg:order-1 lg:col-span-7 lg:text-left">
            {/* Status & Role Pill */}
            <div className="inline-flex flex-wrap items-center justify-center gap-2.5 rounded-full border border-[#9B5CFF]/35 bg-[#12101C]/80 px-4 py-1.5 backdrop-blur-md lg:justify-start">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C084FC] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#9B5CFF]" />
              </span>
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#A1A1AA]">
                {PERSONAL_INFO.education.year} • {PERSONAL_INFO.education.institution}
              </span>
            </div>

            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="font-display text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-6xl lg:text-[4.1rem]">
                HEY, I&apos;M{' '}
                <span className="bg-gradient-to-r from-white via-[#C084FC] to-[#9B5CFF] bg-clip-text text-transparent">
                  PAVAN HA.
                </span>
              </h1>

              {/* Animated Role Switcher */}
              <div className="flex min-h-[2.5rem] items-center justify-center gap-2.5 lg:justify-start">
                <span className="font-mono text-sm text-[#9B5CFF]" aria-hidden="true">
                  &gt;_
                </span>
                <p className="sr-only">{HERO_TITLES.join(' • ')}</p>
                <p
                  key={HERO_TITLES[roleIndex]}
                  aria-hidden="true"
                  className="animate-role-in font-display text-lg font-semibold tracking-wide text-[#C084FC] sm:text-2xl"
                >
                  {HERO_TITLES[roleIndex]}
                </p>
              </div>
            </div>

            {/* Supporting Text */}
            <p className="mx-auto max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg lg:mx-0">
              An MCA student exploring the world of technology, building ideas into reality, and constantly
              learning something new.
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-col items-center justify-center gap-3.5 pt-2 sm:flex-row lg:justify-start">
              <a
                href="#projects"
                className="group inline-flex w-full items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#9B5CFF] to-[#7C3AED] px-7 py-3.5 text-sm font-semibold tracking-wide text-white shadow-[0_0_32px_rgba(155,92,255,0.45)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_42px_rgba(192,132,252,0.65)] sm:w-auto"
              >
                <span>View My Projects</span>
                <ArrowUpRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="#contact"
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-[#9B5CFF]/40 bg-[#12101C]/80 px-7 py-3.5 text-sm font-semibold tracking-wide text-white backdrop-blur-md transition-all duration-300 hover:border-[#C084FC] hover:bg-[#9B5CFF]/15 sm:w-auto"
              >
                <span>Let&apos;s Connect</span>
              </a>
            </div>
          </div>

          {/* Right Futuristic 3D Avatar Showcase */}
          <div className="order-1 flex justify-center lg:order-2 lg:col-span-5">
            <div
              onMouseMove={handleMouseMove}
              onMouseLeave={resetTilt}
              className="relative flex w-full max-w-[340px] items-center justify-center sm:max-w-[390px]"
            >
              {/* Outer Ambient Glow */}
              <div
                aria-hidden="true"
                className="animate-pulse-soft absolute inset-4 rounded-full bg-gradient-to-tr from-[#9B5CFF]/35 via-[#C084FC]/20 to-transparent blur-3xl"
              />

              {/* Subtle Orbital Ring */}
              <div
                aria-hidden="true"
                className="animate-spin-slow pointer-events-none absolute -inset-3 rounded-full border border-dashed border-[#9B5CFF]/25"
              />

              {/* 3D Tilt Frame */}
              <div
                style={{
                  transform: `perspective(900px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
                  transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
                className="glass-panel animate-float-slow relative overflow-hidden rounded-[2rem] p-2.5 shadow-[0_24px_60px_-15px_rgba(155,92,255,0.45)]"
              >
                <div className="relative overflow-hidden rounded-[1.5rem] bg-[#08070D]">
                  <img
                    src={avatar3d}
                    alt="Futuristic 3D stylized avatar representing Pavan HA"
                    width="512"
                    height="512"
                    className="aspect-square w-full object-cover"
                  />

                  {/* Subtle Bottom Glass Tag */}
                  <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-xl border border-white/10 bg-[#08070D]/80 px-3.5 py-2 backdrop-blur-md">
                    <span className="font-mono text-[11px] uppercase tracking-widest text-[#C084FC]">
                      MCA // 1st Year
                    </span>
                    <span className="font-mono text-[11px] text-[#A1A1AA]">
                      Dev Identity
                    </span>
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
            className="group inline-flex flex-col items-center gap-2 text-[#A1A1AA] transition-colors hover:text-white"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.26em]">
              Scroll to explore
            </span>
            <span className="flex h-8 w-5 justify-center rounded-full border border-[#9B5CFF]/45 p-1">
              <span className="animate-scroll-dot h-1.5 w-1.5 rounded-full bg-[#C084FC]" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
