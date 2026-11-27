import { useEffect } from 'react';
import { ExternalLink, Github, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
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
            className="w-full max-w-2xl rounded-3xl border border-white/14 bg-[#180d26] overflow-hidden shadow-[0_32px_90px_rgba(6,2,12,0.92)] max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-white/10 bg-[#120a1c]">
              <div>
                <p className="font-mono-code text-[11px] text-[#f472b6]">
                  PROJECT {project.index} · {project.categoryLabel}
                </p>
                <h3
                  id="project-modal-title"
                  className="text-lg sm:text-xl font-bold text-[#f4edfa]"
                >
                  {project.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project overview"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-white/15 text-[#a99bbd] hover:text-white hover:border-[#f472b6]/55 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-5">
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit live ${project.title} application (opens in a new tab)`}
                className="group/preview relative block aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#120a1c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f472b6]"
              >
                <img
                  src={project.previewImage}
                  alt={project.previewAlt}
                  width={project.previewWidth}
                  height={project.previewHeight}
                  className={`w-full h-full object-cover ${project.previewPosition} transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/preview:scale-[1.04] group-focus-visible/preview:scale-[1.04]`}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[#0b0514]/50 opacity-0 group-hover/preview:opacity-100 group-focus-visible/preview:opacity-100 transition-opacity duration-300 flex items-center justify-center"
                >
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#f472b6]/45 bg-[#1a0f2a]/90 backdrop-blur-md text-xs font-medium text-[#f4edfa] shadow-[0_10px_28px_rgba(8,4,15,0.75)]">
                    Visit Live App ↗
                  </span>
                </div>
              </a>

              <p className="text-base text-[#f4edfa] leading-relaxed">
                {project.summary}
              </p>

              <div>
                <h4 className="text-sm font-semibold text-[#f472b6] mb-2.5">
                  Architecture &amp; Implementation Highlights
                </h4>
                <ul className="space-y-2 text-sm text-[#a99bbd] leading-relaxed">
                  {project.details.map((detail, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1.5 h-1.5 rounded-full bg-[#f472b6] shrink-0"
                      />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 border-t border-white/10 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-mono-code px-2.5 py-1 rounded-full border border-white/12 bg-white/[0.04] text-[#f4edfa]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="px-6 py-4 border-t border-white/10 bg-[#120a1c] flex flex-wrap items-center justify-end gap-3">
              {project.githubUrl.startsWith('http') ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} GitHub repository (opens in a new tab)`}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 bg-white/[0.05] text-sm font-semibold text-[#f4edfa] hover:border-[#f472b6]/55 transition-colors whitespace-nowrap"
                >
                  <Github className="w-4 h-4" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  aria-label={`${project.title} GitHub repository link coming soon`}
                  title="Add repository URL in src/data/portfolioData.ts"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 bg-white/[0.05] text-sm font-semibold text-[#f4edfa]/70 opacity-75 cursor-not-allowed whitespace-nowrap"
                >
                  <Github className="w-4 h-4" aria-hidden="true" />
                  <span>GitHub</span>
                </button>
              )}

              {project.liveDemoUrl && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-plum-primary inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold text-white whitespace-nowrap"
                >
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  <span>Live Demo</span>
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
