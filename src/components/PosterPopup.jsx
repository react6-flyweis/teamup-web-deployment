import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const POSTER_IMAGE = '/assets/poster.jpeg';
const SHOW_DELAY_MS = 3000;
const POSTER_END_DATE = new Date('2027-01-01T02:00:00');

const PosterPopup = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (Date.now() >= POSTER_END_DATE.getTime()) return;

    const timer = setTimeout(() => {
      if (Date.now() < POSTER_END_DATE.getTime()) {
        setIsVisible(true);
      }
    }, SHOW_DELAY_MS);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsVisible(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isVisible]);

  const handleClose = () => setIsVisible(false);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="New Year's Eve Celebration Poster"
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={handleClose}
        >
          <motion.div
            className="relative max-w-md max-h-[90vh] flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.9, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 12 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close popup"
              onClick={handleClose}
              className="absolute -top-3 -right-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/90 text-white text-2xl leading-none border border-white/30 shadow-lg hover:bg-[#E1017D] transition-colors"
            >
              ×
            </button>

            <img
              src={POSTER_IMAGE}
              alt="Team Up Pub & Play Zone New Year's Eve Celebration - $29.99 Limited Time Offer"
              className="block w-auto h-auto max-w-full max-h-[85vh] rounded-xl shadow-[0_25px_60px_rgba(0,0,0,0.65)] border border-white/15"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PosterPopup;
