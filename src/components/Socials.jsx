import { SOCIAL_LINKS } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import {
  ArrowUpRightIcon,
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  MailIcon,
} from './Icons';

const SOCIAL_ICONS = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  instagram: InstagramIcon,
  email: MailIcon,
};

export default function Socials() {
  const { ref, isVisible } = useReveal();

  return (
    <section id="socials" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`reveal ${isVisible ? 'is-visible' : ''}`}
        >
          {/* Section Header */}
          <div className="mb-12 flex flex-col gap-3 sm:mb-14">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#EF4444]">
              06 // Digital Presence
            </span>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              CONNECT WITH ME
            </h2>
            <p className="max-w-xl text-sm text-[#94A3B8] sm:text-base">
              Always open to connecting with fellow developers, students, and builders across platforms.
            </p>
          </div>

          {/* Social Grid */}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SOCIAL_LINKS.map((item) => {
              const Icon = SOCIAL_ICONS[item.id];
              return (
                <a
                  key={item.id}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  className="glass-panel glass-panel-hover group flex flex-col justify-between rounded-3xl p-6"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#3B82F6]/40 bg-[#2563EB]/15 text-[#60A5FA] transition-all duration-300 group-hover:scale-105 group-hover:border-[#EF4444] group-hover:bg-[#EF4444] group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </span>
                      <ArrowUpRightIcon className="h-4 w-4 text-[#94A3B8] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#EF4444]" />
                    </div>

                    <h3 className="mt-5 font-display text-xl font-bold text-white">
                      {item.name}
                    </h3>
                    <p className="mt-1 truncate font-mono text-xs text-[#60A5FA]">
                      {item.handle}
                    </p>
                  </div>

                  <p className="mt-4 text-xs leading-relaxed text-[#94A3B8]">
                    {item.description}
                  </p>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
