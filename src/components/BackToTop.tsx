import React, {useEffect, useState} from 'react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {ArrowUp} from 'lucide-react';
import {EASE_CLINICAL} from './MotionPrimitives';

export const BackToTop: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          initial={prefersReduced ? {opacity: 1} : {opacity: 0, y: 12}}
          animate={{opacity: 1, y: 0}}
          exit={prefersReduced ? {opacity: 0} : {opacity: 0, y: 12}}
          transition={{duration: 0.25, ease: EASE_CLINICAL}}
          className="fixed bottom-20 right-4 sm:bottom-24 sm:right-6 z-30 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#092B4C] hover:bg-[#1261A0] text-white shadow-md border border-white/15 flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1261A0]"
        >
          <ArrowUp className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};
