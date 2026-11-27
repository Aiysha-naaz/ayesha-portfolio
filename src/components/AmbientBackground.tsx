export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Atmospheric plum-violet-pink lighting */}
      <div className="blob-drift-a absolute -top-44 -left-36 w-[40rem] h-[40rem] rounded-full bg-[#8b5cf6]/18 blur-[150px]" />
      <div className="blob-drift-b absolute top-[20%] -right-40 w-[36rem] h-[36rem] rounded-full bg-[#f472b6]/14 blur-[150px]" />
      <div className="blob-drift-a absolute bottom-[-14rem] left-[25%] w-[38rem] h-[38rem] rounded-full bg-[#8b5cf6]/14 blur-[160px]" />

      {/* Interactive pointer spotlight */}
      <div
        className="hidden md:block absolute inset-0"
        style={{
          background:
            'radial-gradient(560px circle at var(--cursor-x) var(--cursor-y), rgba(139, 92, 246, 0.16), rgba(244, 114, 182, 0.08) 40%, transparent 70%)',
        }}
      />

      {/* Fine surface grain */}
      <div className="bg-noise-overlay absolute inset-0 opacity-[0.035] mix-blend-overlay" />
    </div>
  );
}
