import { useRef, type ReactNode, type MouseEvent } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { computeTiltAngles } from '../utils/portfolioLogic';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  maxDeg?: number;
  cursorMode?: 'project' | 'pointer';
}

export function TiltCard({
  children,
  className = '',
  maxDeg = 6,
  cursorMode,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const springRotateX = useSpring(rotateX, { stiffness: 220, damping: 22 });
  const springRotateY = useSpring(rotateY, { stiffness: 220, damping: 22 });

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !ref.current) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const rect = ref.current.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width - 0.5;
    const relY = (event.clientY - rect.top) / rect.height - 0.5;
    const angles = computeTiltAngles(relX, relY, maxDeg);
    rotateX.set(angles.rotateX);
    rotateY.set(angles.rotateY);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <div style={{ perspective: '1100px' }} className="h-full">
      <motion.div
        ref={ref}
        data-cursor={cursorMode}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          reducedMotion
            ? undefined
            : {
                rotateX: springRotateX,
                rotateY: springRotateY,
                transformStyle: 'preserve-3d',
              }
        }
        className={className}
      >
        {children}
      </motion.div>
    </div>
  );
}
