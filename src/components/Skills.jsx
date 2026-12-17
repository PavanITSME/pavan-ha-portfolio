import { useState } from 'react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import { CodeIcon, MessageSquareIcon, TerminalIcon } from './Icons';

export default function Skills() {
  const { ref, isVisible } = useReveal();
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleCategories =
    activeFilter === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeFilter);

  const getCategoryIcon = (id) => {
    if (id === 'frontend') return <CodeIcon className="h-4 w-4 text-[#60A5FA]" />;
    if (id === 'languages') return <TerminalIcon className="h-4 w-4 text-[#EF4444]" />;
    return <MessageSquareIcon className="h-4 w-4 text-white" />;
  };

  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`reveal ${isVisible ? 'is-visible' : ''}`}
        >
          {/* Section Header + Category Filter */}
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="flex flex-col gap-3">
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#EF4444]">
                03 // Technical &amp; Core Strengths
              </span>
              <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
                SKILLS &amp; STRENGTHS
              </h2>
              <p className="max-w-xl text-sm text-[#94A3B8] sm:text-base">
                Foundational technologies and strong communication skills I bring to every project and team.
              </p>
            </div>

            {/* Interactive Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter skills by category"
              className="inline-flex w-fit flex-wrap gap-1.5 rounded-2xl border border-white/15 bg-[#0D1220]/85 p-1.5"
            >
              {[
                { id: 'all', label: 'All Skills' },
                { id: 'frontend', label: 'Frontend' },
                { id: 'languages', label: 'Languages' },
                { id: 'communication', label: 'Communication' },
              ].map((tab) => {
                const selected = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveFilter(tab.id)}
                    className={`rounded-xl px-4 py-2 text-xs font-semibold tracking-wide transition-all duration-200 sm:text-sm ${
                      selected
                        ? 'bg-gradient-to-r from-[#2563EB] to-[#EF4444] text-white shadow-[0_0_20px_rgba(37,99,235,0.45)]'
                        : 'text-[#94A3B8] hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Categorized Interactive Skill Cards */}
          <div className="space-y-10">
            {visibleCategories.map((category) => (
              <div key={category.id} className="space-y-5">
                <div
                  className={`flex flex-col gap-1 border-l-2 pl-4 ${
                    category.id === 'languages'
                      ? 'border-[#EF4444]'
                      : category.id === 'communication'
                        ? 'border-white'
                        : 'border-[#3B82F6]'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    {getCategoryIcon(category.id)}
                    <h3 className="font-display text-xl font-semibold text-white sm:text-2xl">
                      {category.label}
                    </h3>
                  </div>
                  <p className="text-sm text-[#94A3B8]">{category.description}</p>
                </div>

                <div
                  className={`grid gap-5 ${
                    category.skills.length === 1
                      ? 'sm:grid-cols-1'
                      : 'sm:grid-cols-2 lg:grid-cols-3'
                  }`}
                >
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="glass-panel glass-panel-hover group relative overflow-hidden rounded-3xl p-6"
                    >
                      {/* Subtle hover corner glow */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#3B82F6]/0 blur-2xl transition-all duration-300 group-hover:bg-[#EF4444]/25"
                      />

                      <div className="relative z-10 flex flex-col justify-between gap-5">
                        <div className="flex items-center justify-between gap-3">
                          <span className="font-mono text-xs uppercase tracking-wider text-[#60A5FA]">
                            {skill.tag}
                          </span>
                          <span className="flex h-2.5 w-2.5 rounded-full bg-[#EF4444]/80 ring-4 ring-[#EF4444]/20 transition-all duration-300 group-hover:bg-[#3B82F6] group-hover:ring-[#3B82F6]/25" />
                        </div>

                        <div>
                          <h4 className="font-display text-2xl font-bold tracking-tight text-white">
                            {skill.name}
                          </h4>
                          <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                            {skill.summary}
                          </p>
                        </div>

                        {/* Visual Orbit Indicator (non-percentage) */}
                        <div className="flex items-center gap-1.5 pt-1" aria-hidden="true">
                          <span className="h-1 flex-1 rounded-full bg-gradient-to-r from-[#2563EB] via-white/70 to-[#EF4444]" />
                          <span className="h-1 w-6 rounded-full bg-white/15 transition-colors group-hover:bg-[#EF4444]/70" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
