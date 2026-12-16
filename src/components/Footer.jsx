import { PERSONAL_INFO, SOCIAL_LINKS } from '../data/portfolioData';
import {
  ArrowUpIcon,
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  MailIcon,
} from './Icons';

const FOOTER_ICONS = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  instagram: InstagramIcon,
  email: MailIcon,
};

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/10 bg-[#08070D]/90 py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          {/* Brand & Tagline */}
          <div className="space-y-1.5">
            <p className="font-display text-base font-bold tracking-wider text-white">
              {PERSONAL_INFO.copyright}
            </p>
            <p className="text-sm text-[#A1A1AA]">{PERSONAL_INFO.tagline}</p>
          </div>

          {/* Social Links & Back to Top */}
          <div className="flex flex-wrap items-center gap-3">
            {SOCIAL_LINKS.map((item) => {
              const Icon = FOOTER_ICONS[item.id];
              return (
                <a
                  key={item.id}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  aria-label={item.name}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#12101C] text-[#A1A1AA] transition-all duration-200 hover:border-[#9B5CFF]/60 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="ml-1 inline-flex items-center gap-2 rounded-xl border border-[#9B5CFF]/40 bg-[#9B5CFF]/15 px-4 py-2.5 text-xs font-semibold text-white transition-all duration-200 hover:border-[#C084FC] hover:bg-[#9B5CFF]/30"
            >
              <span>Back to Top</span>
              <ArrowUpIcon className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
