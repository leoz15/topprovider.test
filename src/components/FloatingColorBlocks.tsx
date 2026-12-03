import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface ColorBlockSpec {
  id: string;
  color: string;
  width: number;
  height: number;
  left: string;
  top: string;
  delay: number;
  duration: number;
  driftY: number;
  rotate?: number;
}

// Signature Jack & Jill accent palette matching reference video frame 00:08
const BANNER_BLOCKS: ColorBlockSpec[] = [
  { id: 'b1', color: '#ffd862', width: 9, height: 22, left: '6%', top: '20%', delay: 0, duration: 5.2, driftY: -10 },
  { id: 'b2', color: '#ffa66b', width: 8, height: 20, left: '12%', top: '68%', delay: 0.6, duration: 6.0, driftY: -12 },
  { id: 'b3', color: '#00ccfa', width: 8, height: 8, left: '19%', top: '32%', delay: 1.1, duration: 4.8, driftY: -8 },
  { id: 'b4', color: '#27d271', width: 9, height: 24, left: '26%', top: '78%', delay: 0.3, duration: 5.8, driftY: -11 },
  { id: 'b5', color: '#ff83e4', width: 9, height: 20, left: '72%', top: '74%', delay: 0.9, duration: 5.5, driftY: -10 },
  { id: 'b6', color: '#92adfe', width: 9, height: 26, left: '82%', top: '64%', delay: 0.2, duration: 6.2, driftY: -13 },
  { id: 'b7', color: '#ffd862', width: 8, height: 18, left: '89%', top: '24%', delay: 1.4, duration: 5.0, driftY: -9 },
  { id: 'b8', color: '#00ccfa', width: 8, height: 22, left: '94%', top: '60%', delay: 0.7, duration: 5.6, driftY: -11 },
  { id: 'b9', color: '#27d271', width: 7, height: 7, left: '78%', top: '18%', delay: 1.6, duration: 4.6, driftY: -8 },
  { id: 'b10', color: '#ff83e4', width: 7, height: 7, left: '15%', top: '14%', delay: 0.5, duration: 5.1, driftY: -7 },
];

const SUBTLE_BLOCKS: ColorBlockSpec[] = [
  { id: 's1', color: '#00ccfa', width: 8, height: 20, left: '3%', top: '24%', delay: 0.2, duration: 5.4, driftY: -9 },
  { id: 's2', color: '#ffd862', width: 8, height: 8, left: '9%', top: '72%', delay: 0.9, duration: 4.9, driftY: -8 },
  { id: 's3', color: '#ff83e4', width: 8, height: 18, left: '92%', top: '22%', delay: 0.4, duration: 5.8, driftY: -10 },
  { id: 's4', color: '#27d271', width: 8, height: 22, left: '95%', top: '68%', delay: 1.1, duration: 5.2, driftY: -9 },
  { id: 's5', color: '#92adfe', width: 7, height: 7, left: '86%', top: '80%', delay: 0.7, duration: 4.7, driftY: -7 },
  { id: 's6', color: '#ffa66b', width: 8, height: 16, left: '13%', top: '18%', delay: 1.3, duration: 5.6, driftY: -8 },
];

interface FloatingColorBlocksProps {
  variant?: 'banner' | 'subtle';
  className?: string;
}

export const FloatingColorBlocks: React.FC<FloatingColorBlocksProps> = ({
  variant = 'banner',
  className = '',
}) => {
  const prefersReducedMotion = useReducedMotion();
  const blocks = variant === 'banner' ? BANNER_BLOCKS : SUBTLE_BLOCKS;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none absolute inset-0 overflow-hidden ${className}`}
    >
      {blocks.map((block) => (
        <motion.span
          key={block.id}
          style={{
            backgroundColor: block.color,
            width: `${block.width}px`,
            height: `${block.height}px`,
            left: block.left,
            top: block.top,
          }}
          className="absolute rounded-[2px] opacity-80"
          initial={{ y: 0, opacity: 0.65 }}
          animate={
            prefersReducedMotion
              ? { opacity: 0.75 }
              : {
                  y: [0, block.driftY, 0],
                  opacity: [0.65, 0.95, 0.65],
                }
          }
          transition={{
            duration: block.duration,
            delay: block.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
};

export default FloatingColorBlocks;

