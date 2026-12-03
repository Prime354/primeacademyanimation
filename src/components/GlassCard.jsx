import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';

/**
 * Glassmorphic container card with optional subtle 3D hover tilt.
 * Supports "light" (for yellow background) and "dark" (navbar/stats/footer).
 */
export default function GlassCard({
  children,
  variant = 'light',
  className = '',
  tilt = false,
  as = 'div',
  onClick,
  ...rest
}) {
  const shouldReduceMotion = useReducedMotion();
  const cardRef = useRef(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 220, damping: 24 });
  const springY = useSpring(mouseY, { stiffness: 220, damping: 24 });

  const rotateX = useTransform(springY, [-0.5, 0.5], [4, -4]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-4, 4]);

  const handleMouseMove = (event) => {
    if (!tilt || shouldReduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xPct = (event.clientX - rect.left) / rect.width - 0.5;
    const yPct = (event.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const MotionTag = motion[as] || motion.div;
  const baseClass = variant === 'dark' ? 'glass-dark' : 'glass-light';

  return (
    <MotionTag
      ref={cardRef}
      className={`${baseClass} ${className}`.trim()}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={
        tilt && !shouldReduceMotion
          ? {
              rotateX,
              rotateY,
              transformPerspective: 900,
            }
          : undefined
      }
      whileHover={tilt && !shouldReduceMotion ? { y: -4 } : undefined}
      transition={{ duration: 0.25 }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}
