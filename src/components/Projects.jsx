import { useState } from 'react';
import projectBrainTumor from '../assets/project-brain-tumor.jpg';
import projectFyre from '../assets/project-fyre.jpg';
import { PROJECTS } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import { ArrowUpRightIcon, GitHubIcon } from './Icons';
import ProjectModal from './ProjectModal';

const PROJECT_IMAGES = {
  fyre: projectFyre,
  'brain-tumor-finder': projectBrainTumor,
};

export default function Projects() {
  const { ref, isVisible } = useReveal();
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`reveal ${isVisible ? 'is-visible' : ''}`}
        >
          {/* Section Header */}
          <div className="mb-12 flex flex-col gap-3 sm:mb-16">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#C084FC]">
              04 // Selected Builds
            </span>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              PROJECT SHOWCASE
            </h2>
            <p className="max-w-2xl text-sm text-[#A1A1AA] sm:text-base">
              Concepts and academic explorations where curiosity meets software craft. Select any project to inspect
              its overview and current build status.
            </p>
          </div>

          {/* Interactive Asymmetrical Project Showcase */}
          <div className="space-y-10">
            {PROJECTS.map((project, index) => {
              const isReversed = index % 2 === 1;
              const imageSrc = PROJECT_IMAGES[project.id];

              return (
                <article
                  key={project.id}
                  className="glass-panel glass-panel-hover group relative overflow-hidden rounded-3xl p-5 sm:p-8 lg:p-10"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#9B5CFF]/10 blur-[100px] transition-opacity duration-500 group-hover:opacity-100"
                  />

                  <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
                    {/* Project Visual Preview */}
                    <div
                      className={`lg:col-span-6 ${
                        isReversed ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        aria-label={`Open preview details for ${project.title}`}
                        className="relative block w-full overflow-hidden rounded-2xl border border-white/10 bg-[#08070D] text-left focus-visible:outline-none"
                      >
                        <img
                          src={imageSrc}
                          alt={project.imageAlt}
                          loading="lazy"
                          className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#08070D]/80 via-transparent to-transparent opacity-80" />
                        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                          <span className="rounded-lg border border-[#9B5CFF]/40 bg-[#08070D]/80 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[#C084FC] backdrop-blur-md">
                            Project {project.number}
                          </span>
                          <span className="rounded-lg border border-white/10 bg-[#08070D]/80 px-2.5 py-1 font-mono text-[11px] text-white/90 backdrop-blur-md">
                            Inspect Preview →
                          </span>
                        </div>
                      </button>
                    </div>

                    {/* Project Details */}
                    <div
                      className={`space-y-5 lg:col-span-6 ${
                        isReversed ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <div className="space-y-2">
                        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C084FC]">
                          {project.category}
                        </p>
                        <h3 className="font-display text-2xl font-bold tracking-tight text-white sm:text-4xl">
                          {project.title}
                        </h3>
                      </div>

                      <p className="text-base leading-relaxed text-[#E4E4E7]">
                        {project.description}
                      </p>

                      {/* Technology Stack Placeholders */}
                      <div className="space-y-2">
                        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A1A1AA]">
                          Technology Stack
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {project.techStack.map((tech) => (
                            <span
                              key={tech.label}
                              title={tech.status}
                              className="inline-flex items-center gap-1.5 rounded-xl border border-[#9B5CFF]/30 bg-[#9B5CFF]/10 px-3 py-1.5 font-mono text-xs text-[#E4E4E7]"
                            >
                              <span>{tech.label}</span>
                              <span className="text-[#C084FC]">[TBD]</span>
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex flex-wrap items-center gap-3 pt-2">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#9B5CFF] to-[#7C3AED] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(155,92,255,0.35)] transition-all duration-200 hover:scale-[1.02] hover:shadow-[0_0_32px_rgba(192,132,252,0.5)]"
                        >
                          <span>View Project</span>
                          <ArrowUpRightIcon className="h-4 w-4" />
                        </button>

                        {project.repoUrl ? (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#9B5CFF]/50"
                          >
                            <GitHubIcon className="h-4 w-4" />
                            <span>GitHub</span>
                          </a>
                        ) : (
                          <span
                            title="Repository not publicly linked yet"
                            className="inline-flex cursor-default items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs font-medium text-[#A1A1AA]"
                          >
                            <GitHubIcon className="h-4 w-4 opacity-60" />
                            <span>GitHub — Pending Publication</span>
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {/* Project Overview Modal */}
      <ProjectModal
        project={selectedProject}
        imageSrc={selectedProject ? PROJECT_IMAGES[selectedProject.id] : null}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
