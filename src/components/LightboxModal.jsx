import React, { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { HiXMark } from 'react-icons/hi2';

/**
 * Shared accessible lightbox modal with smooth backdrop/scale transitions,
 * Escape-to-close, and body scroll locking while open.
 */
export default function LightboxModal({
  isOpen,
  onClose,
  labelledBy,
  closeLabel,
  imageSrc,
  imageAlt,
  children,
}) {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby={labelledBy}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
          onClick={onClose}
        >
          <motion.div
            className="lightbox-modal glass-dark"
            initial={shouldReduceMotion ? false : { scale: 0.95, opacity: 0, y: 8 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { scale: 0.96, opacity: 0, y: 6 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="lightbox-modal__close"
              aria-label={closeLabel}
              onClick={onClose}
            >
              <HiXMark aria-hidden="true" />
            </button>

            <img
              src={imageSrc}
              alt={imageAlt}
              className="lightbox-modal__img"
              loading="eager"
              decoding="async"
            />

            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
