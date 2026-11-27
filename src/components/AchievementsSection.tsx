import { Award, Trophy, Users } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

const ACHIEVEMENT_ICONS = {
  certifications: Award,
  hackathons: Trophy,
  leadership: Users,
} as const;

export function AchievementsSection() {
  return (
    <section id="achievements" className="relative py-20 lg:py-24">
      <div className="max-w-[1140px] mx-auto px-5 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="font-mono-code text-xs uppercase tracking-[0.2em] text-[#f472b6] mb-2">
              Recognition &amp; Community
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-[#f4edfa]">
              Milestones &amp;{' '}
              <span className="font-editorial-serif text-pink-violet-grad">
                achievements
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#a99bbd]">
            Industry certifications, national hackathons, and technical event leadership.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PORTFOLIO_DATA.achievements.map((group) => {
            const Icon =
              ACHIEVEMENT_ICONS[
                group.id as keyof typeof ACHIEVEMENT_ICONS
              ] ?? Award;

            return (
              <div
                key={group.id}
                className="plum-glass-card rounded-3xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <h3 className="text-lg font-semibold text-[#f4edfa]">
                      {group.category}
                    </h3>
                    <span className="w-10 h-10 rounded-2xl border border-white/12 bg-white/[0.05] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-[#f472b6]" aria-hidden="true" />
                    </span>
                  </div>

                  <ul className="space-y-3 text-sm text-[#a99bbd] leading-relaxed">
                    {group.items.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#f472b6] to-[#8b5cf6] shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
