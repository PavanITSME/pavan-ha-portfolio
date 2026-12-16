import { useEffect } from 'react';
import { CloseIcon, InfoIcon } from './Icons';

export default function ProjectModal({ project, imageSrc, onClose }) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby={`project-modal-title-${project.id}`}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[#08070D]/85 backdrop-blur-md"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Panel */}
      <div className="glass-panel relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 shadow-[0_25px_70px_-15px_rgba(155,92,255,0.45)] sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#C084FC]">
              Project {project.number} • {project.category}
            </span>
            <h3
              id={`project-modal-title-${project.id}`}
              className="mt-1.5 font-display text-2xl font-bold text-white sm:text-3xl"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[#A1A1AA] transition-colors hover:border-[#9B5CFF]/50 hover:text-white"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        {/* Visual Preview */}
        <div className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-[#08070D]">
          <img
            src={imageSrc}
            alt={project.imageAlt}
            className="aspect-video w-full object-cover"
          />
        </div>

        {/* Overview */}
        <div className="mt-6 space-y-4">
          <p className="text-base leading-relaxed text-[#E4E4E7]">{project.description}</p>

          <ul className="space-y-2 text-sm text-[#A1A1AA]">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C084FC]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tech Stack (Placeholder Disclosure) */}
        <div className="mt-6 rounded-2xl border border-white/10 bg-[#08070D]/60 p-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A1A1AA]">
            Technology Stack (Placeholder Slots)
          </p>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
            {project.techStack.map((tech) => (
              <div
                key={tech.label}
                className="rounded-xl border border-[#9B5CFF]/25 bg-[#12101C] px-3.5 py-2.5"
              >
                <p className="text-xs font-semibold text-white">{tech.label}</p>
                <p className="mt-0.5 font-mono text-[11px] text-[#C084FC]">{tech.status}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Honest Status Note */}
        <div className="mt-5 flex items-start gap-3 rounded-2xl border border-[#9B5CFF]/25 bg-[#9B5CFF]/10 p-4 text-xs leading-relaxed text-[#E4E4E7]">
          <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#C084FC]" />
          <p>{project.statusNote}</p>
        </div>
      </div>
    </div>
  );
}
