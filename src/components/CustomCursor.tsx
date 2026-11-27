import { useEffect, useRef, useState } from 'react';
import { lerp } from '../utils/portfolioLogic';

const TRAIL_COUNT = 8;

export function CustomCursor() {
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  );
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);
  const particlesRef = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleMotionChange = () => setReducedMotion(mediaQuery.matches);
    handleMotionChange();
    mediaQuery.addEventListener('change', handleMotionChange);
    return () => mediaQuery.removeEventListener('change', handleMotionChange);
  }, []);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!finePointer || reducedMotion) {
      document.body.classList.remove('custom-cursor-active');
      return;
    }

    document.body.classList.add('custom-cursor-active');

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.3;
    let ringX = targetX;
    let ringY = targetY;
    let isVisible = false;
    let cursorMode: 'default' | 'pointer' | 'project' = 'default';
    let rafId = 0;

    const trailPositions = Array.from({ length: TRAIL_COUNT }, () => ({
      x: targetX,
      y: targetY,
    }));

    const applyCursorMode = (nextMode: 'default' | 'pointer' | 'project') => {
      if (cursorMode === nextMode) return;
      cursorMode = nextMode;
      const ring = ringRef.current;
      const dot = dotRef.current;
      const label = labelRef.current;
      if (!ring || !dot || !label) return;

      if (nextMode === 'project') {
        ring.style.width = '66px';
        ring.style.height = '66px';
        ring.style.borderColor = 'rgba(244, 114, 182, 0.78)';
        ring.style.backgroundColor = 'rgba(244, 114, 182, 0.14)';
        dot.style.opacity = '0';
        label.style.opacity = '1';
      } else if (nextMode === 'pointer') {
        ring.style.width = '54px';
        ring.style.height = '54px';
        ring.style.borderColor = 'rgba(244, 114, 182, 0.75)';
        ring.style.backgroundColor = 'rgba(244, 114, 182, 0.1)';
        dot.style.opacity = '1';
        label.style.opacity = '0';
      } else {
        ring.style.width = '36px';
        ring.style.height = '36px';
        ring.style.borderColor = 'rgba(244, 114, 182, 0.55)';
        ring.style.backgroundColor = 'transparent';
        dot.style.opacity = '1';
        label.style.opacity = '0';
      }
    };

    const handleMouseMove = (event: MouseEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      if (!isVisible) {
        isVisible = true;
        if (dotRef.current) dotRef.current.style.opacity = '1';
        if (ringRef.current) ringRef.current.style.opacity = '1';
      }

      document.documentElement.style.setProperty('--cursor-x', `${targetX}px`);
      document.documentElement.style.setProperty('--cursor-y', `${targetY}px`);
    };

    const handleMouseOver = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target) return;

      if (
        target.closest(
          'a, button, [role="button"], input, textarea, select, [data-cursor="pointer"]',
        )
      ) {
        applyCursorMode('pointer');
        return;
      }

      if (target.closest('[data-cursor="project"]')) {
        applyCursorMode('project');
        return;
      }

      applyCursorMode('default');
    };

    const handleMouseLeave = () => {
      isVisible = false;
      if (dotRef.current) dotRef.current.style.opacity = '0';
      if (ringRef.current) ringRef.current.style.opacity = '0';
      particlesRef.current.forEach((node) => {
        if (node) node.style.opacity = '0';
      });
    };

    const tick = () => {
      ringX = lerp(ringX, targetX, 0.18);
      ringY = lerp(ringY, targetY, 0.18);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
      }

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }

      for (let i = 0; i < TRAIL_COUNT; i += 1) {
        const leader = i === 0 ? { x: targetX, y: targetY } : trailPositions[i - 1];
        const point = trailPositions[i];
        point.x = lerp(point.x, leader.x, 0.38);
        point.y = lerp(point.y, leader.y, 0.38);
        const node = particlesRef.current[i];
        if (node) {
          const scale = Math.max(0.25, 1 - i / TRAIL_COUNT);
          node.style.transform = `translate3d(${point.x}px, ${point.y}px, 0) translate(-50%, -50%) scale(${scale})`;
          node.style.opacity = isVisible ? String((1 - i / TRAIL_COUNT) * 0.34) : '0';
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseover', handleMouseOver, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  if (reducedMotion) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="custom-cursor-layer pointer-events-none fixed inset-0 z-[100] hidden md:block overflow-hidden"
    >
      {Array.from({ length: TRAIL_COUNT }).map((_, index) => (
        <div
          key={index}
          ref={(el) => {
            particlesRef.current[index] = el;
          }}
          className="fixed top-0 left-0 w-2 h-2 rounded-full opacity-0"
          style={{
            background:
              index % 2 === 0
                ? 'radial-gradient(circle, rgba(244,114,182,0.9) 0%, transparent 75%)'
                : 'radial-gradient(circle, rgba(139,92,246,0.9) 0%, transparent 75%)',
            willChange: 'transform, opacity',
          }}
        />
      ))}

      <div
        ref={ringRef}
        className="fixed top-0 left-0 flex items-center justify-center rounded-full border opacity-0"
        style={{
          width: '36px',
          height: '36px',
          borderColor: 'rgba(244, 114, 182, 0.55)',
          boxShadow: '0 0 22px rgba(244, 114, 182, 0.18)',
          backdropFilter: 'blur(2px)',
          transition:
            'width 180ms cubic-bezier(0.16, 1, 0.3, 1), height 180ms cubic-bezier(0.16, 1, 0.3, 1), border-color 180ms ease, background-color 180ms ease, opacity 180ms ease',
          willChange: 'transform',
        }}
      >
        <span
          ref={labelRef}
          className="text-[10px] font-semibold tracking-wider text-[#f4edfa] uppercase opacity-0 transition-opacity duration-150"
        >
          View
        </span>
      </div>

      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2 h-2 rounded-full opacity-0"
        style={{
          background: '#f472b6',
          boxShadow: '0 0 14px rgba(244, 114, 182, 0.9), 0 0 6px rgba(139, 92, 246, 0.85)',
          transition: 'opacity 140ms ease',
          willChange: 'transform',
        }}
      />
    </div>
  );
}
