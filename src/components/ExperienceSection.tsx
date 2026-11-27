import type { MouseEvent } from 'react';
import {
  Briefcase,
  Calendar,
  Cpu,
  GraduationCap,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

function BentoTile({
  id,
  className = '',
  children,
}: {
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`);
  };

  return (
    <div
      id={id}
      onMouseMove={handleMouseMove}
      className={`bento-tile rounded-3xl p-6 sm:p-7 ${className}`}
    >
      <div className="relative z-10 h-full flex flex-col justify-between">
        {children}
      </div>
    </div>
  );
}

export function ExperienceSection() {
  const reducedMotion = useReducedMotion();
  const { education, experiences } = PORTFOLIO_DATA;

  return (
    <section id="experience" className="relative py-20 lg:py-24">
      <div className="max-w-[1140px] mx-auto px-5 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="font-mono-code text-xs uppercase tracking-[0.2em] text-[#f472b6] mb-2">
              Background
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-[#f4edfa]">
              Professional{' '}
              <span className="font-editorial-serif text-pink-violet-grad">
                experience
              </span>{' '}
              &amp; education
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#a99bbd]">
            Current startup work in AI content &amp; prompt engineering alongside LLM agent engineering experience.
          </p>
        </div>

        {/* Vertical Professional Experience Timeline */}
        <div className="relative pl-6 sm:pl-9 space-y-6 mb-8">
          {/* Vertical gradient spine */}
          <div
            aria-hidden="true"
            className="absolute left-[11px] sm:left-[15px] top-3 bottom-3 w-[2px] bg-gradient-to-b from-[#f472b6]/80 via-[#8b5cf6]/50 to-white/10"
          />

          {experiences.map((exp, idx) => {
            const isProfessionalRole = exp.employmentType === 'Professional Experience';
            const RoleIcon = isProfessionalRole ? Sparkles : Cpu;

            return (
              <motion.article
                key={exp.id}
                initial={reducedMotion ? undefined : { opacity: 0, y: 16 }}
                whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative"
              >
                {/* Timeline node marker */}
                <div
                  aria-hidden="true"
                  className={`absolute -left-6 sm:-left-9 top-7 w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center border ${
                    isProfessionalRole
                      ? 'bg-[#241133] border-[#f472b6] shadow-[0_0_20px_rgba(244,114,182,0.5)]'
                      : 'bg-[#1a0f2b] border-[#8b5cf6]/80 shadow-[0_0_16px_rgba(139,92,246,0.35)]'
                  }`}
                >
                  <RoleIcon
                    className={`w-3 h-3 sm:w-3.5 sm:h-3.5 ${
                      isProfessionalRole ? 'text-[#f472b6]' : 'text-[#c084fc]'
                    }`}
                  />
                </div>

                <BentoTile
                  className={
                    isProfessionalRole
                      ? 'border-[#f472b6]/30 shadow-[0_20px_60px_rgba(244,114,182,0.08)]'
                      : 'border-white/12'
                  }
                >
                  {/* Top row: Organization, Role Type & Metadata */}
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-2.5">
                        <span
                          className={`inline-flex items-center gap-1.5 text-[11px] font-mono-code uppercase tracking-wider px-2.5 py-1 rounded-full border ${
                            isProfessionalRole
                              ? 'border-[#f472b6]/45 bg-[#f472b6]/12 text-[#f9a8d4]'
                              : 'border-[#8b5cf6]/45 bg-[#8b5cf6]/12 text-[#d8b4fe]'
                          }`}
                        >
                          {isProfessionalRole && (
                            <span
                              aria-hidden="true"
                              className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_0_3px_rgba(74,222,128,0.22)]"
                            />
                          )}
                          <span>{exp.employmentType}</span>
                        </span>

                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#d8cbe8]">
                          <Briefcase
                            className={`w-3.5 h-3.5 shrink-0 ${
                              isProfessionalRole ? 'text-[#f472b6]' : 'text-[#c084fc]'
                            }`}
                            aria-hidden="true"
                          />
                          <span>{exp.organization}</span>
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-semibold text-[#f4edfa] leading-snug">
                        {exp.role}
                      </h3>
                      <p
                        className={`text-sm font-medium mt-1 ${
                          isProfessionalRole ? 'text-[#f472b6]' : 'text-[#c084fc]'
                        }`}
                      >
                        {exp.projectTitle}
                      </p>
                    </div>

                    {/* Right metadata pills: Period + optional Location */}
                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <span className="inline-flex items-center gap-1.5 text-xs font-mono-code px-3 py-1.5 rounded-full border border-white/14 bg-white/[0.04] text-[#f4edfa]">
                        <Calendar
                          className="w-3.5 h-3.5 text-[#f472b6] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{exp.period}</span>
                      </span>
                      {exp.location && (
                        <span className="inline-flex items-center gap-1.5 text-xs font-mono-code px-3 py-1.5 rounded-full border border-white/12 bg-white/[0.03] text-[#c4b7d6]">
                          <MapPin
                            className="w-3.5 h-3.5 text-[#c084fc] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{exp.location}</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Concise summary */}
                  <p className="mt-4 text-sm sm:text-[15px] text-[#c4b7d6] leading-relaxed max-w-3xl">
                    {exp.summary}
                  </p>

                  {/* Scannable responsibilities */}
                  <ul className="mt-4 space-y-2 text-sm text-[#a99bbd] leading-relaxed">
                    {exp.highlights.map((highlight, hIdx) => (
                      <li key={hIdx} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className={`mt-2 w-1.5 h-1.5 rounded-full shrink-0 ${
                            isProfessionalRole ? 'bg-[#f472b6]' : 'bg-[#c084fc]'
                          }`}
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Focus / Technology tags */}
                  <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap gap-1.5">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-mono-code px-2.5 py-1 rounded-full border border-white/12 bg-white/[0.04] text-[#f4edfa]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </BentoTile>
              </motion.article>
            );
          })}
        </div>

        {/* Two Education Cards */}
        <div id="education" className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {education.map((edu, idx) => (
            <BentoTile key={edu.id}>
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono-code uppercase tracking-wider text-[#f472b6]">
                    <GraduationCap className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Education</span>
                  </span>
                  <span className="text-xs font-mono-code px-3 py-1 rounded-full border border-white/12 bg-white/[0.04] text-[#f4edfa]">
                    {edu.period}
                  </span>
                </div>

                <div className="mt-5 mb-2 flex items-baseline gap-2 flex-wrap">
                  <span className="text-4xl sm:text-5xl font-bold tracking-tight text-pink-violet-grad leading-none tabular-nums">
                    {edu.score}
                  </span>
                  <span className="text-sm font-medium text-[#a99bbd]">
                    {edu.scoreLabel}
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-semibold text-[#f4edfa] mt-2">
                  {edu.degree}
                </h3>
                <p
                  className={`text-sm mt-1 ${
                    idx === 0 ? 'text-[#f4edfa]/90 font-medium' : 'text-[#a99bbd]'
                  }`}
                >
                  {edu.institution}
                </p>
              </div>
            </BentoTile>
          ))}
        </div>
      </div>
    </section>
  );
}
