import { PORTFOLIO_DATA } from '../data/portfolioData';

export function AboutSection() {
  const { about } = PORTFOLIO_DATA;

  return (
    <section id="about" className="relative py-20 lg:py-24">
      <div className="max-w-[1140px] mx-auto px-5 sm:px-6 grid grid-cols-1 lg:grid-cols-[0.82fr_1.18fr] gap-10 lg:gap-14 items-center">
        {/* Left: Portrait card */}
        <div className="relative aspect-square max-w-[360px] w-full mx-auto lg:mx-0 rounded-[28px] border border-white/12 bg-[#1c102e]/85 overflow-hidden shadow-[0_24px_65px_rgba(8,4,15,0.55),0_0_40px_rgba(244,114,182,0.16)]">
          <img
            src="/portrait.jpg"
            alt="Ayesha Naaz portrait"
            width={900}
            height={900}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover object-top"
          />
        </div>

        {/* Right: Narrative + 3 crisp stat tiles */}
        <div>
          <p className="font-mono-code text-xs uppercase tracking-[0.2em] text-[#f472b6] mb-2">
            About Me
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-[#f4edfa] leading-[1.15]">
            {about.headingStart}
            <span className="font-editorial-serif text-pink-violet-grad">
              {about.headingAccent}
            </span>
            {about.headingEnd}
          </h2>

          <div className="mt-5 space-y-4 text-base text-[#a99bbd] leading-relaxed max-w-[580px]">
            {about.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            {about.stats.map((stat) => (
              <div
                key={stat.value}
                className="plum-glass-card rounded-2xl p-4"
              >
                <b className="block text-2xl font-bold text-[#f4edfa]">{stat.value}</b>
                <span className="text-xs text-[#a99bbd] mt-0.5 block">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
