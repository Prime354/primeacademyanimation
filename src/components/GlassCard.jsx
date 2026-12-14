import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';

function canUseFinePointer() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
}

/**
 * Interactive 3D hover-tilt variant — mounted only on cards that request tilt
 * on fine-pointer desktop devices with motion enabled.
 */
function TiltGlassCard({
  children,
  classes,
  as = 'div',
  onClick,
  ...rest
}) {
  const cardRef = useRef(null);
  const rafRef = useRef(0);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 200, damping: 26 });
  const springY = useSpring(mouseY, { stiffness: 200, damping: 26 });

  const rotateX = useTransform(springY, [-0.5, 0.5], [3.5, -3.5]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-3.5, 3.5]);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleMouseMove = (event) => {
    if (!cardRef.current) return;
    const { clientX, clientY } = event;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      if (!cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      mouseX.set((clientX - rect.left) / rect.width - 0.5);
      mouseY.set((clientY - rect.top) / rect.height - 0.5);
    });
  };

  const handleMouseLeave = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    mouseX.set(0);
    mouseY.set(0);
  };

  const MotionTag = motion[as] || motion.div;

  return (
    <MotionTag
      ref={cardRef}
      className={classes}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 900,
      }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}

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
  const [finePointer, setFinePointer] = useState(canUseFinePointer);

  useEffect(() => {
    if (!tilt || typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined;
    }
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const onChange = () => setFinePointer(mq.matches);
    setFinePointer(mq.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, [tilt]);

  const baseClass = variant === 'dark' ? 'glass-dark' : 'glass-light';
  const classes = `${baseClass} ${className}`.trim();

  if (tilt && finePointer && !shouldReduceMotion) {
    return (
      <TiltGlassCard classes={classes} as={as} onClick={onClick} {...rest}>
        {children}
      </TiltGlassCard>
    );
  }

  const Tag = as || 'div';
  return (
    <Tag className={classes} onClick={onClick} {...rest}>
      {children}
    </Tag>
  );
}
