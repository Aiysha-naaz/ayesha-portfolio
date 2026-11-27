import { useEffect, useState } from 'react';
import { FileText, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { MagneticWrapper } from './MagneticWrapper';

interface NavbarProps {
  activeSection: string;
}

export function Navbar({ activeSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const visibleNavLinks = PORTFOLIO_DATA.navLinks.filter(
    (link) =>
      link.id !== 'built-with-ai' || PORTFOLIO_DATA.aiBuiltProjects.length > 0,
  );

  useEffect(() => {
    const updateProgress = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / maxScroll)));
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    return () => window.removeEventListener('scroll', updateProgress);
  }, []);

  return (
    <header className="no-print sticky top-0 z-40">
      {/* Top gradient scroll progress hairline */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[3px] z-50 origin-left pointer-events-none"
        style={{
          background: 'linear-gradient(135deg, #f472b6, #8b5cf6)',
          transform: `scaleX(${scrollProgress})`,
        }}
      />

      <nav aria-label="Primary navigation" className="plum-glass-nav">
        <div className="max-w-[1140px] mx-auto px-5 sm:px-6 h-16 flex items-center justify-between gap-4">
          {/* Brand identity */}
          <a
            href="#top"
            className="flex items-center gap-2.5 shrink-0 whitespace-nowrap group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f472b6] rounded-lg px-1 py-1"
          >
            <span
              className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white shadow-[0_6px_20px_rgba(244,114,182,0.35)]"
              style={{ background: 'linear-gradient(135deg, #f472b6, #8b5cf6)' }}
            >
              {PORTFOLIO_DATA.profile.monogram}
            </span>
            <span className="text-sm font-semibold tracking-tight text-[#f4edfa] group-hover:text-white transition-colors">
              {PORTFOLIO_DATA.profile.name}
            </span>
          </a>

          {/* Desktop links */}
          <ul className="hidden lg:flex items-center gap-0.5 xl:gap-1 list-none m-0 p-0">
            {visibleNavLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className={`relative px-2 xl:px-2.5 py-1.5 rounded-full text-[13px] xl:text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f472b6] ${
                      isActive
                        ? 'text-[#f4edfa]'
                        : 'text-[#a99bbd] hover:text-[#f4edfa]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="plum-nav-active"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-white/[0.08] border border-white/15 -z-10"
                      />
                    )}
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Actions */}
          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href="/Ayesha_Naaz_Resume.pdf"
              download="Ayesha_Naaz_Resume.pdf"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-white/12 bg-white/[0.05] text-xs font-semibold text-[#f4edfa] hover:border-[#f472b6]/50 transition-colors cursor-pointer whitespace-nowrap"
            >
              <FileText className="w-3.5 h-3.5 text-[#f472b6]" aria-hidden="true" />
              <span>Resume</span>
            </a>

            <MagneticWrapper strength={0.2}>
              <a
                href="#contact"
                className="btn-plum-primary hidden sm:inline-flex items-center px-4 py-2 rounded-full text-xs font-semibold text-white whitespace-nowrap"
              >
                Let&apos;s connect
              </a>
            </MagneticWrapper>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-white/15 bg-white/[0.05] text-[#f4edfa] hover:border-[#f472b6]/50 transition-colors cursor-pointer"
            >
              {mobileOpen ? (
                <X className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Menu className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden border-t border-white/10 bg-[#120a1c]/95 backdrop-blur-xl px-5 py-4 overflow-hidden"
            >
              <div className="flex flex-col gap-1.5">
                {visibleNavLinks.map((link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <a
                      key={link.id}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-white/[0.08] text-[#f4edfa] border border-white/15'
                          : 'text-[#a99bbd] hover:text-[#f4edfa] hover:bg-white/[0.04]'
                      }`}
                    >
                      {link.label}
                    </a>
                  );
                })}
                <div className="pt-2 mt-1 border-t border-white/10 flex flex-wrap gap-2">
                  <a
                    href="/Ayesha_Naaz_Resume.pdf"
                    download="Ayesha_Naaz_Resume.pdf"
                    onClick={() => setMobileOpen(false)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full border border-white/15 bg-white/[0.05] text-sm font-semibold text-[#f4edfa] cursor-pointer"
                  >
                    <FileText className="w-4 h-4 text-[#f472b6]" aria-hidden="true" />
                    <span>Resume</span>
                  </a>
                  <a
                    href="#contact"
                    onClick={() => setMobileOpen(false)}
                    className="btn-plum-primary flex-1 inline-flex items-center justify-center px-4 py-2.5 rounded-full text-sm font-semibold text-white"
                  >
                    Let&apos;s connect
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
