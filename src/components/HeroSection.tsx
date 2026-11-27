import { useRef, useState, type MouseEvent } from 'react';
import { ArrowRight, FileText, Github, Linkedin, Mail } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { HeroNetworkCanvas } from './HeroNetworkCanvas';
import { MagneticWrapper } from './MagneticWrapper';

interface HeroSectionProps {
  onOpenResume: () => void;
}

const ORBIT_ICONS = [
  { name: 'React.js', color: '#61DAFB', item: PORTFOLIO_DATA.marqueeRowOne[0] },
  { name: 'Python', color: '#4B8BBE', item: PORTFOLIO_DATA.marqueeRowOne[1] },
  { name: 'TypeScript', color: '#3178C6', item: PORTFOLIO_DATA.marqueeRowOne[2] },
  { name: 'Node.js', color: '#5FA04E', item: PORTFOLIO_DATA.marqueeRowOne[3] },
  { name: 'MongoDB', color: '#47A248', item: PORTFOLIO_DATA.marqueeRowOne[4] },
  { name: 'LangGraph', color: '#2dd4bf', item: PORTFOLIO_DATA.marqueeRowOne[5] },
];

export function HeroSection({ onOpenResume }: HeroSectionProps) {
  const reducedMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [parallax, setParallax] = useState({ px: 0, py: 0 });

  const handleStageMove = (event: MouseEvent<HTMLElement>) => {
    if (reducedMotion || !stageRef.current) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const px = event.clientX / window.innerWidth - 0.5;
    const py = event.clientY / window.innerHeight - 0.5;
    setParallax({ px, py });
  };

  const { profile, contact } = PORTFOLIO_DATA;

  return (
    <section
      id="top"
      onMouseMove={handleStageMove}
      onMouseLeave={() => setParallax({ px: 0, py: 0 })}
      className="relative overflow-hidden min-h-[min(780px,90svh)] flex items-center py-12 lg:py-16"
    >
      <HeroNetworkCanvas />

      <div className="relative z-10 max-w-[1140px] mx-auto px-5 sm:px-6 w-full grid grid-cols-1 lg:grid-cols-[1.12fr_0.88fr] gap-12 lg:gap-10 items-center">
        {/* Left: Editorial headline + CTAs */}
        <div>
          <motion.div
            initial={reducedMotion ? undefined : { opacity: 0, y: 12 }}
            animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/12 bg-white/[0.05] text-xs sm:text-[13px] font-medium text-[#f472b6] mb-6"
          >
            <span>{profile.heroTag}</span>
          </motion.div>

          <motion.h1
            initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
            animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="text-balance-headline text-[42px] sm:text-6xl xl:text-[72px] font-bold leading-[1.06] tracking-[-0.025em] text-[#f4edfa]"
          >
            I turn my ideas
            <br />
            into{' '}
            <span
              className={`font-editorial-serif inline-block pr-2 ${
                reducedMotion ? 'text-pink-violet-grad' : 'text-shimmer-plum'
              }`}
            >
              intelligent
            </span>
            <br />
            experiences.
          </motion.h1>

          <motion.p
            initial={reducedMotion ? undefined : { opacity: 0, y: 16 }}
            animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-6 max-w-[490px] text-base sm:text-[17px] leading-relaxed text-[#a99bbd]"
          >
            {profile.heroIntro}
          </motion.p>

          <motion.div
            initial={reducedMotion ? undefined : { opacity: 0, y: 16 }}
            animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <MagneticWrapper strength={0.22}>
              <a
                href="#projects"
                className="btn-plum-primary inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white whitespace-nowrap"
              >
                <span>View my work</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </MagneticWrapper>

            <MagneticWrapper strength={0.22}>
              <button
                type="button"
                onClick={onOpenResume}
                aria-label="Open resume summary"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/14 bg-white/[0.05] text-sm font-semibold text-[#f4edfa] hover:border-[#f472b6]/55 hover:bg-white/[0.08] transition-colors cursor-pointer whitespace-nowrap"
              >
                <FileText className="w-4 h-4 text-[#f472b6]" aria-hidden="true" />
                <span>Resume</span>
              </button>
            </MagneticWrapper>
          </motion.div>

          <motion.div
            initial={reducedMotion ? undefined : { opacity: 0, y: 16 }}
            animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24 }}
            className="mt-7 flex flex-wrap items-center gap-2.5"
          >
            <a
              href={contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="w-10 h-10 rounded-full border border-white/12 bg-white/[0.04] flex items-center justify-center text-[#a99bbd] hover:text-[#f4edfa] hover:border-[#f472b6]/60 transition-colors"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="w-10 h-10 rounded-full border border-white/12 bg-white/[0.04] flex items-center justify-center text-[#a99bbd] hover:text-[#f4edfa] hover:border-[#f472b6]/60 transition-colors"
            >
              <Linkedin className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              aria-label="Jump to contact section"
              className="w-10 h-10 rounded-full border border-white/12 bg-white/[0.04] flex items-center justify-center text-[#a99bbd] hover:text-[#f4edfa] hover:border-[#f472b6]/60 transition-colors"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
            </a>

            <span className="ml-2 inline-flex items-center gap-2 text-[13px] text-[#a99bbd]">
              <span
                aria-hidden="true"
                className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_0_4px_rgba(74,222,128,0.18)]"
              />
              <span>{profile.availability}</span>
            </span>
          </motion.div>
        </div>

        {/* Right: 3D-inspired orbital portrait composition */}
        <motion.div
          ref={stageRef}
          initial={reducedMotion ? undefined : { opacity: 0, scale: 0.94 }}
          animate={reducedMotion ? undefined : { opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="relative aspect-square w-full max-w-[340px] sm:max-w-[430px] mx-auto lg:ml-auto lg:mr-0"
        >
          {/* Drifting atmospheric blur blobs */}
          <div
            aria-hidden="true"
            className={`${reducedMotion ? '' : 'blob-drift-a '}absolute inset-[8%_4%_4%_12%] rounded-full bg-[#8b5cf6] blur-[54px] opacity-50`}
          />
          <div
            aria-hidden="true"
            className={`${reducedMotion ? '' : 'blob-drift-b '}absolute right-0 bottom-0 w-[55%] h-[55%] rounded-full bg-[#f472b6] blur-[54px] opacity-50`}
          />

          {/* Outer parallax ring */}
          <div
            aria-hidden="true"
            className="absolute inset-[8%] rounded-full border border-[#f472b6]/45 transition-transform duration-150"
            style={
              reducedMotion
                ? undefined
                : {
                    transform: `translate3d(${(parallax.px * -12).toFixed(1)}px, ${(parallax.py * -12).toFixed(1)}px, 0)`,
                  }
            }
          />

          {/* Circular portrait frame with soft glowing pink-violet ring */}
          <div
            className="absolute inset-[12%] rounded-full p-[2px] bg-gradient-to-br from-[#f472b6]/80 via-[#c084fc]/60 to-[#8b5cf6]/80 shadow-[0_0_45px_rgba(244,114,182,0.38),0_0_80px_rgba(139,92,246,0.3)] transition-transform duration-150"
            style={
              reducedMotion
                ? undefined
                : {
                    transform: `translate3d(${(parallax.px * 14).toFixed(1)}px, ${(parallax.py * 14).toFixed(1)}px, 0)`,
                  }
            }
          >
            <div className="relative w-full h-full rounded-full overflow-hidden bg-[#1d102b]">
              <img
                src="/portrait.jpg"
                alt="Ayesha Naaz portrait"
                width={900}
                height={900}
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          {/* Rotating 6-icon technology orbit */}
          <div
            aria-hidden="true"
            className={`${reducedMotion ? '' : 'orbit-rotate '}pointer-events-none absolute inset-0 hidden sm:block`}
          >
            {ORBIT_ICONS.map((entry, idx) => {
              const angle = idx * 60;
              return (
                <div
                  key={entry.name}
                  className="absolute top-1/2 left-1/2 w-11 h-11 -ml-[22px] -mt-[22px] rounded-2xl bg-[#1a0f29]/85 border border-white/14 backdrop-blur-md flex items-center justify-center shadow-[0_10px_25px_rgba(8,4,15,0.5)]"
                  style={{
                    transform: `rotate(${angle}deg) translateY(-185px) rotate(${-angle}deg)`,
                  }}
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="21"
                    height="21"
                    fill={entry.color}
                    className={reducedMotion ? '' : 'orbit-counter-rotate'}
                  >
                    <path d={entry.item.path} />
                  </svg>
                </div>
              );
            })}
          </div>

          {/* Floating glass chips */}
          <div
            className={`${reducedMotion ? '' : 'chip-bob '}absolute top-[5%] right-1 sm:right-[-2%] px-3.5 py-2 rounded-2xl text-xs font-semibold text-[#f4edfa] bg-[#1a0f29]/85 border border-white/15 backdrop-blur-md shadow-lg`}
            style={
              reducedMotion
                ? undefined
                : {
                    transform: `translate3d(${(parallax.px * 22).toFixed(1)}px, ${(parallax.py * 22).toFixed(1)}px, 0)`,
                  }
            }
          >
            Full-stack
          </div>

          <div
            className={`${reducedMotion ? '' : 'chip-bob '}absolute left-1 top-[10%] sm:left-[-3%] sm:top-[48%] px-3.5 py-2 rounded-2xl text-xs font-semibold text-[#f4edfa] bg-[#1a0f29]/85 border border-white/15 backdrop-blur-md shadow-lg`}
            style={
              reducedMotion
                ? undefined
                : {
                    animationDelay: '-2s',
                    transform: `translate3d(${(parallax.px * 22).toFixed(1)}px, ${(parallax.py * 22).toFixed(1)}px, 0)`,
                  }
            }
          >
            GenAI &amp; Agents
          </div>

          <div
            className={`${reducedMotion ? '' : 'chip-bob '}absolute right-2 sm:right-[4%] bottom-[6%] px-3.5 py-2 rounded-2xl text-xs font-semibold text-[#f4edfa] bg-[#1a0f29]/85 border border-white/15 backdrop-blur-md shadow-lg`}
            style={
              reducedMotion
                ? undefined
                : {
                    animationDelay: '-3.5s',
                    transform: `translate3d(${(parallax.px * 22).toFixed(1)}px, ${(parallax.py * 22).toFixed(1)}px, 0)`,
                  }
            }
          >
            9.92 CGPA
          </div>
        </motion.div>
      </div>
    </section>
  );
}
