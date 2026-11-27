import { Clock, ExternalLink, Github, Sparkles, Wrench } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { TiltCard } from './TiltCard';

export function AiBuiltSection() {
  const items = PORTFOLIO_DATA.aiBuiltProjects;

  if (items.length === 0) {
    return null;
  }

  return (
    <section id="built-with-ai" className="relative py-20 lg:py-24">
      <div className="max-w-[1140px] mx-auto px-5 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="font-mono-code text-xs uppercase tracking-[0.2em] text-[#f472b6] mb-2">
              AI-Assisted Workflows
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-[#f4edfa]">
              Built with{' '}
              <span className="font-editorial-serif text-pink-violet-grad">AI</span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#b9abcc]">
            Focused experiments shipped with AI coding tools—paired with what I engineered and refined by hand.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => {
            const hasLiveUrl = item.liveDemoUrl.startsWith('http');
            const hasGithubUrl = item.githubUrl.startsWith('http');

            return (
              <div key={item.id} className="h-full">
                <TiltCard
                  maxDeg={5}
                  cursorMode="project"
                  className="rounded-[22px] border border-white/14 bg-[#1a0f2a]/90 hover:border-[#f472b6]/50 shadow-[0_22px_55px_rgba(8,4,15,0.55)] transition-colors p-5 h-full flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-mono-code uppercase tracking-wider px-2.5 py-1 rounded-full border border-[#f472b6]/45 bg-[#f472b6]/12 text-[#f9a8d4]">
                        <Sparkles className="w-3 h-3 text-[#f472b6]" aria-hidden="true" />
                        <span>{item.tag}</span>
                      </span>

                      <span className="inline-flex items-center gap-1 text-[11px] font-mono-code text-[#b9abcc]">
                        <Clock className="w-3 h-3 text-[#c084fc]" aria-hidden="true" />
                        <span>{item.buildTime}</span>
                      </span>
                    </div>

                    <h3 className="text-lg font-semibold text-[#f4edfa] leading-snug">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm text-[#c4b7d6] leading-relaxed">
                      {item.summary}
                    </p>

                    <dl className="mt-4 pt-4 border-t border-white/10 space-y-2.5 text-xs">
                      <div className="flex items-start gap-2">
                        <dt className="font-mono-code text-[#f472b6] shrink-0">
                          Tool used:
                        </dt>
                        <dd className="text-[#f4edfa]">{item.toolUsed}</dd>
                      </div>
                      <div className="flex items-start gap-2">
                        <dt className="font-mono-code text-[#c084fc] shrink-0 inline-flex items-center gap-1">
                          <Wrench className="w-3 h-3" aria-hidden="true" />
                          <span>Fixed by hand:</span>
                        </dt>
                        <dd className="text-[#c4b7d6]">{item.fixedByHand}</dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-5 pt-4 border-t border-white/10 space-y-3.5">
                    {item.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {item.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="text-[11px] px-2.5 py-0.5 rounded-full border border-white/12 bg-white/[0.05] text-[#dfd5ee]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}

                    {(hasGithubUrl || hasLiveUrl) && (
                      <div className="flex items-center gap-2">
                        {hasGithubUrl && (
                          <a
                            href={item.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${item.title} GitHub repository (opens in a new tab)`}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/15 bg-white/[0.05] text-xs font-medium text-[#f4edfa] hover:border-[#f472b6]/60 transition-colors whitespace-nowrap"
                          >
                            <Github className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>GitHub</span>
                          </a>
                        )}
                        {hasLiveUrl && (
                          <a
                            href={item.liveDemoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Visit live ${item.title} application (opens in a new tab)`}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.09] border border-white/15 text-xs font-medium text-[#f4edfa] hover:border-[#8b5cf6]/65 transition-colors whitespace-nowrap"
                          >
                            <ExternalLink className="w-3.5 h-3.5 text-[#f472b6]" aria-hidden="true" />
                            <span>Live Demo</span>
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </TiltCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
