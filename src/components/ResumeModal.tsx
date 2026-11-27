import { useEffect } from 'react';
import { Download, Printer, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  const { profile, contact, about, education, experiences, projects, skillCategories } =
    PORTFOLIO_DATA;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0b0513]/85 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-3xl rounded-3xl border border-white/14 bg-[#180d26] overflow-hidden shadow-[0_32px_90px_rgba(6,2,12,0.92)] max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="no-print flex flex-wrap items-center justify-between gap-4 px-6 py-4 border-b border-white/10 bg-[#120a1c]">
              <div>
                <h3 id="resume-modal-title" className="text-lg font-bold text-[#f4edfa]">
                  Resume Summary — {profile.name}
                </h3>
                <p className="text-xs text-[#a99bbd]">{profile.title}</p>
              </div>

              <div className="flex items-center gap-2.5">
                <a
                  href="/Ayesha_Naaz_Resume.pdf"
                  download="Ayesha_Naaz_Resume.pdf"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-white/15 bg-white/[0.05] text-xs font-semibold text-[#f4edfa] hover:border-[#f472b6]/50 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5 text-[#f472b6]" aria-hidden="true" />
                  <span>Download PDF</span>
                </a>

                <button
                  type="button"
                  onClick={() => window.print()}
                  aria-label="Print or save resume as PDF"
                  className="btn-plum-primary inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold text-white cursor-pointer whitespace-nowrap"
                >
                  <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Print / PDF</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume modal"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-white/15 text-[#a99bbd] hover:text-white hover:border-[#f472b6]/55 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto space-y-6 bg-[#120a1c]/80 text-sm text-[#a99bbd]">
              <div className="pb-4 border-b border-white/10">
                <h4 className="text-2xl font-extrabold text-[#f4edfa]">{profile.name}</h4>
                <p className="text-base font-semibold text-[#f472b6] mt-0.5">
                  {profile.title}
                </p>
                <p className="text-xs text-[#a99bbd] mt-2">
                  {contact.email} · {contact.githubHandle} · {contact.linkedinHandle} · {contact.location}
                </p>
              </div>

              <div>
                <h5 className="text-xs font-bold tracking-wider text-[#f472b6] uppercase mb-2">
                  Summary
                </h5>
                <p className="leading-relaxed text-[#a99bbd]">
                  {about.paragraphs.join(' ')}
                </p>
              </div>

              <div>
                <h5 className="text-xs font-bold tracking-wider text-[#f472b6] uppercase mb-2">
                  Technical Skills
                </h5>
                <div className="space-y-1.5">
                  {skillCategories.map((cat) => (
                    <p key={cat.id} className="text-[#a99bbd]">
                      <span className="font-semibold text-[#f4edfa]">{cat.title}:</span>{' '}
                      {cat.items.join(', ')}
                    </p>
                  ))}
                </div>
              </div>

              <div>
                <h5 className="text-xs font-bold tracking-wider text-[#f472b6] uppercase mb-2">
                  Experience
                </h5>
                <div className="space-y-4">
                  {experiences.map((exp) => (
                    <div key={exp.id} className="space-y-1.5">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                        <p className="font-semibold text-[#f4edfa]">
                          {exp.organization} — {exp.role} ({exp.projectTitle})
                        </p>
                        <p className="text-xs text-[#a99bbd] tabular-nums">{exp.period}</p>
                      </div>
                      <ul className="list-disc list-inside space-y-1 text-[#a99bbd]">
                        {exp.highlights.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h5 className="text-xs font-bold tracking-wider text-[#f472b6] uppercase mb-2">
                  Projects
                </h5>
                <div className="space-y-3">
                  {projects.map((proj) => (
                    <div key={proj.id}>
                      <p className="font-semibold text-[#f4edfa]">
                        {proj.title}{' '}
                        <span className="font-mono-code text-xs font-normal text-[#f472b6]">
                          ({proj.technologies.join(' · ')})
                        </span>
                      </p>
                      <p className="text-[#a99bbd] mt-0.5">{proj.summary}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h5 className="text-xs font-bold tracking-wider text-[#f472b6] uppercase mb-2">
                  Education
                </h5>
                <div className="space-y-2">
                  {education.map((edu) => (
                    <div
                      key={edu.id}
                      className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1"
                    >
                      <p className="font-semibold text-[#f4edfa]">
                        {edu.degree} — {edu.institution}
                      </p>
                      <p className="text-[#f4edfa] tabular-nums">
                        {edu.period} · {edu.scoreLabel}: {edu.score}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
