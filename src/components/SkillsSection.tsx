import { useState } from 'react';
import { BookOpen, Bot, Code2, Layers, Server, Sparkles, Wrench } from 'lucide-react';
import { PORTFOLIO_DATA, type SkillCategoryId } from '../data/portfolioData';
import { countVisibleSkills, filterSkillCategories } from '../utils/portfolioLogic';

const CATEGORY_ICONS = {
  'languages-core': Code2,
  frontend: Layers,
  'backend-databases': Server,
  'ai-genai': Sparkles,
  'ai-dev': Bot,
  'tools-deployment': Wrench,
  familiar: BookOpen,
} as const;

const FILTER_TABS: Array<{ id: SkillCategoryId; label: string }> = [
  { id: 'all', label: 'All Domains' },
  { id: 'languages-core', label: 'Languages & Core' },
  { id: 'frontend', label: 'Frontend Development' },
  { id: 'backend-databases', label: 'Backend & Databases' },
  { id: 'ai-genai', label: 'AI & GenAI Integration' },
  { id: 'ai-dev', label: 'AI-Powered Development' },
  { id: 'tools-deployment', label: 'Tools & Deployment' },
  { id: 'familiar', label: 'Familiar (Basics)' },
];

export function SkillsSection() {
  const [activeFilter, setActiveFilter] = useState<SkillCategoryId>('all');

  const visibleCategories = filterSkillCategories(
    PORTFOLIO_DATA.skillCategories,
    activeFilter,
  );
  const visibleCount = countVisibleSkills(visibleCategories);

  return (
    <section id="skills" className="relative py-20 lg:py-24">
      <div className="max-w-[1140px] mx-auto px-5 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-mono-code text-xs uppercase tracking-[0.2em] text-[#f472b6] mb-2">
              Technical Capabilities
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-[#f4edfa]">
              Tools &amp;{' '}
              <span className="font-editorial-serif text-pink-violet-grad">
                technologies
              </span>
            </h2>
          </div>

          <p className="text-sm text-[#a99bbd] max-w-md">
            Showing{' '}
            <span className="font-semibold text-[#f4edfa] tabular-nums">
              {visibleCount}
            </span>{' '}
            technologies across full-stack engineering, AI/ML, and deployment.
          </p>
        </div>

        {/* Filter bar */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="flex flex-wrap gap-2 mb-8"
        >
          {FILTER_TABS.map((tab) => {
            const isSelected = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-label={`Filter skills by ${tab.label}`}
                onClick={() => setActiveFilter(tab.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer whitespace-nowrap ${
                  isSelected
                    ? 'btn-plum-primary text-white border border-transparent'
                    : 'border border-white/12 bg-white/[0.04] text-[#a99bbd] hover:text-[#f4edfa] hover:border-[#f472b6]/45'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Structured domain grid */}
        <div
          className={`grid gap-5 ${
            visibleCategories.length === 1
              ? 'grid-cols-1 max-w-2xl'
              : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {visibleCategories.map((category) => {
            const Icon = CATEGORY_ICONS[category.id];

            return (
              <div
                key={category.id}
                className="plum-glass-card rounded-3xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-[#f4edfa]">
                        {category.title}
                      </h3>
                      <p className="text-xs text-[#a99bbd] mt-1">
                        {category.subtitle}
                      </p>
                    </div>
                    <span className="w-10 h-10 rounded-2xl border border-white/12 bg-white/[0.05] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-[#f472b6]" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2.5 mt-4">
                    {category.items.map((skill) => (
                      <div
                        key={skill}
                        className="group rounded-2xl border border-white/10 bg-[#120a1c]/55 px-3.5 py-2 flex items-center gap-2 hover:border-[#f472b6]/50 hover:bg-white/[0.06] transition-colors"
                      >
                        <span
                          aria-hidden="true"
                          className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#f472b6] to-[#8b5cf6] shrink-0"
                        />
                        <span className="text-sm font-medium text-[#f4edfa] whitespace-nowrap">
                          {skill}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
