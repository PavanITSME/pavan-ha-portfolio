import { JOURNEY_STEPS } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

export default function Journey() {
  const { ref, isVisible } = useReveal();

  return (
    <section id="journey" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`reveal ${isVisible ? 'is-visible' : ''}`}
        >
          {/* Section Header */}
          <div className="mb-12 flex flex-col gap-3 sm:mb-16">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#EF4444]">
              05 // Mindset &amp; Growth
            </span>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              LEARNING. BUILDING. EVOLVING.
            </h2>
          </div>

          {/* Asymmetrical Multi-Card Grid */}
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {JOURNEY_STEPS.map((step, idx) => (
              <article
                key={step.index}
                className={`glass-panel glass-panel-hover relative overflow-hidden rounded-3xl p-6 sm:p-7 ${
                  idx === 4 ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#60A5FA]">
                    {step.label}
                  </span>
                  <span className="font-display text-2xl font-bold text-[#EF4444]/35">
                    {step.index}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold text-white">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
