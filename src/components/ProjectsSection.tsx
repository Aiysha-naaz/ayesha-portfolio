import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { PORTFOLIO_DATA, type ProjectItem } from '../data/portfolioData';
import { TiltCard } from './TiltCard';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  return (
    <section id="projects" className="relative py-20 lg:py-24">
      <div className="max-w-[1140px] mx-auto px-5 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="font-mono-code text-xs uppercase tracking-[0.2em] text-[#f472b6] mb-2">
              Selected Work
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-[#f4edfa]">
              Things I&apos;ve{' '}
              <span className="font-editorial-serif text-pink-violet-grad">built</span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#b9abcc]">
            Full-stack platforms and intelligent workflows engineered from database schema to user interface.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PORTFOLIO_DATA.projects.map((project) => (
            <div key={project.id} className="h-full">
              <TiltCard
                maxDeg={5}
                cursorMode="project"
                className="rounded-[22px] border border-white/14 bg-[#1a0f2a]/90 hover:border-[#f472b6]/50 shadow-[0_22px_55px_rgba(8,4,15,0.55)] transition-colors p-4 h-full flex flex-col justify-between group"
              >
                <div>
                  {/* Clickable live application screenshot preview */}
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit live ${project.title} application (opens in a new tab)`}
                    className="group/preview relative block w-full aspect-[16/10] rounded-2xl overflow-hidden border border-white/12 mb-4 bg-[#120a1c] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f472b6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1a0f2a]"
                  >
                    <img
                      src={project.previewImage}
                      alt={project.previewAlt}
                      width={project.previewWidth}
                      height={project.previewHeight}
                      loading="lazy"
                      className={`w-full h-full object-cover ${project.previewPosition} transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/preview:scale-[1.05] group-focus-visible/preview:scale-[1.05]`}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[#0b0514]/55 opacity-0 group-hover/preview:opacity-100 group-focus-visible/preview:opacity-100 transition-opacity duration-300 flex items-center justify-center"
                    >
                      <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#f472b6]/45 bg-[#1a0f2a]/90 backdrop-blur-md text-xs font-medium text-[#f4edfa] shadow-[0_10px_28px_rgba(8,4,15,0.75)] translate-y-1.5 group-hover/preview:translate-y-0 group-focus-visible/preview:translate-y-0 transition-transform duration-300">
                        Visit Live App ↗
                      </span>
                    </div>
                  </a>

                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-mono-code text-[11px] text-[#f472b6]">
                      {project.index} · {project.categoryLabel}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      aria-label={`Inspect ${project.title}`}
                      className="text-[#b9abcc] group-hover:text-[#f472b6] transition-colors cursor-pointer"
                    >
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>

                  <h3 className="text-lg font-semibold text-[#f4edfa] leading-snug">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      aria-label={`Open details for ${project.title}`}
                      className="text-left hover:text-[#f472b6] transition-colors cursor-pointer"
                    >
                      {project.title}
                    </button>
                  </h3>

                  <p className="mt-2 text-sm text-[#c4b7d6] leading-relaxed">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-white/10 space-y-3.5">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] px-2.5 py-0.5 rounded-full border border-white/12 bg-white/[0.05] text-[#dfd5ee]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {project.githubUrl.startsWith('http') ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} GitHub repository (opens in a new tab)`}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/15 bg-white/[0.05] text-xs font-medium text-[#f4edfa] hover:border-[#f472b6]/60 transition-colors whitespace-nowrap"
                        >
                          <Github className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>GitHub</span>
                        </a>
                      ) : (
                        <button
                          type="button"
                          disabled
                          aria-label={`${project.title} GitHub repository link coming soon`}
                          title="Add repository URL in src/data/portfolioData.ts"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/15 bg-white/[0.05] text-xs font-medium text-[#f4edfa]/70 opacity-75 cursor-not-allowed whitespace-nowrap"
                        >
                          <Github className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>GitHub</span>
                        </button>
                      )}
                      {project.liveDemoUrl && (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Visit live ${project.title} demo (opens in a new tab)`}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.09] border border-white/15 text-xs font-medium text-[#f4edfa] hover:border-[#8b5cf6]/65 transition-colors whitespace-nowrap"
                        >
                          <ExternalLink className="w-3.5 h-3.5 text-[#f472b6]" aria-hidden="true" />
                          <span>Live Demo</span>
                        </a>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      aria-label={`View details for ${project.title}`}
                      className="text-xs font-semibold text-[#f472b6] hover:underline cursor-pointer whitespace-nowrap"
                    >
                      Details
                    </button>
                  </div>
                </div>
              </TiltCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
