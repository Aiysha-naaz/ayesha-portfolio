import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export function Footer() {
  const { profile, contact } = PORTFOLIO_DATA;

  return (
    <footer className="no-print relative z-10 border-t border-white/10 py-8">
      <div className="max-w-[1140px] mx-auto px-5 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-[#a99bbd]">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
          <span className="font-semibold text-[#f4edfa]">© 2026 {profile.name}</span>
          <span aria-hidden="true">·</span>
          <span>{profile.title}</span>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={contact.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="w-8 h-8 rounded-full border border-white/12 bg-white/[0.04] flex items-center justify-center text-[#a99bbd] hover:text-[#f4edfa] hover:border-[#f472b6]/55 transition-colors"
          >
            <Github className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
          <a
            href={contact.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="w-8 h-8 rounded-full border border-white/12 bg-white/[0.04] flex items-center justify-center text-[#a99bbd] hover:text-[#f4edfa] hover:border-[#f472b6]/55 transition-colors"
          >
            <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
          <a
            href="#contact"
            aria-label="Email contact"
            className="w-8 h-8 rounded-full border border-white/12 bg-white/[0.04] flex items-center justify-center text-[#a99bbd] hover:text-[#f4edfa] hover:border-[#f472b6]/55 transition-colors"
          >
            <Mail className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
          <a
            href="#top"
            aria-label="Back to top"
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-white/12 bg-white/[0.04] text-xs font-medium text-[#f4edfa] hover:border-[#f472b6]/55 transition-colors ml-1"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#f472b6]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
