import { PORTFOLIO_DATA, type MarqueeTechItem } from '../data/portfolioData';

function MarqueeTrack({
  items,
  reverse = false,
  ariaHidden = false,
}: {
  items: MarqueeTechItem[];
  reverse?: boolean;
  ariaHidden?: boolean;
}) {
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div
      aria-hidden={ariaHidden || undefined}
      className="marquee-row marquee-mask overflow-hidden py-3.5 border-y border-white/10 first:border-b-0 bg-white/[0.015]"
    >
      <div className={reverse ? 'marquee-track-slow gap-11' : 'marquee-track gap-11'}>
        {repeated.map((item, idx) => (
          <div
            key={`${item.name}-${idx}`}
            className="group flex items-center gap-2.5 text-sm font-medium text-[#a99bbd] opacity-75 grayscale hover:opacity-100 hover:grayscale-0 hover:text-[#f4edfa] transition-all duration-300 shrink-0"
          >
            <svg
              viewBox="0 0 24 24"
              width="24"
              height="24"
              fill={item.color}
              aria-hidden="true"
              className="shrink-0"
            >
              <path d={item.path} />
            </svg>
            <span className="whitespace-nowrap">{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function TechMarquee() {
  return (
    <section aria-label="Technologies I build with" className="py-2">
      <MarqueeTrack items={PORTFOLIO_DATA.marqueeRowOne} />
      <MarqueeTrack items={PORTFOLIO_DATA.marqueeRowTwo} reverse ariaHidden />
    </section>
  );
}
