import React, {useRef, useState} from 'react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {ChevronLeft, ChevronRight, Quote, Star} from 'lucide-react';
import {PATIENT_TESTIMONIALS} from '../config/clinic';
import {EASE_CLINICAL} from './MotionPrimitives';

export const TestimonialCarousel: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const touchStartX = useRef<number | null>(null);
  const prefersReduced = useReducedMotion();

  const total = PATIENT_TESTIMONIALS.length;
  const current = PATIENT_TESTIMONIALS[activeIndex];

  const goTo = (nextIdx: number, dir: 1 | -1) => {
    setDirection(dir);
    setActiveIndex((nextIdx + total) % total);
  };

  const handleNext = () => goTo(activeIndex + 1, 1);
  const handlePrev = () => goTo(activeIndex - 1, -1);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) handleNext();
      else handlePrev();
    }
    touchStartX.current = null;
  };

  return (
    <div
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="bg-white rounded-2xl border border-slate-200 p-7 sm:p-10 shadow-sm"
    >
      <div className="flex items-center justify-between gap-4 mb-6">
        <div className="w-11 h-11 rounded-lg bg-[#F4F7FA] border border-slate-200/80 flex items-center justify-center text-[#159A9C]">
          <Quote className="w-5 h-5" aria-hidden="true" />
        </div>
        <div
          className="flex items-center gap-1"
          aria-label={`${current.rating} out of 5 stars`}
        >
          {Array.from({length: current.rating}).map((_, idx) => (
            <Star
              key={idx}
              className="w-4 h-4 fill-[#C9A45C] text-[#C9A45C]"
              aria-hidden="true"
            />
          ))}
        </div>
      </div>

      <div className="min-h-[155px] flex items-center overflow-hidden">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={current.id}
            custom={direction}
            initial={
              prefersReduced ? {opacity: 0} : {opacity: 0, x: direction * 24}
            }
            animate={{opacity: 1, x: 0}}
            exit={
              prefersReduced ? {opacity: 0} : {opacity: 0, x: direction * -24}
            }
            transition={{duration: 0.32, ease: EASE_CLINICAL}}
            className="space-y-5 w-full"
          >
            <p className="text-base sm:text-lg text-[#092B4C] leading-relaxed font-normal">
              &ldquo;{current.quote}&rdquo;
            </p>
            <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <p className="font-[Poppins] text-sm font-semibold text-[#092B4C]">
                  {current.patientName}
                </p>
                <p className="text-xs text-[#333333]/75">
                  {current.location} &middot; {current.service}
                </p>
              </div>
              <span className="text-xs font-medium text-[#159A9C] tabular-nums">
                {activeIndex + 1} / {total}
              </span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-8 pt-5 border-t border-slate-100 flex items-center justify-between gap-4">
        <div
          className="flex items-center gap-2"
          role="tablist"
          aria-label="Patient testimonials"
        >
          {PATIENT_TESTIMONIALS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-label={`View testimonial from ${item.patientName}`}
              onClick={() => goTo(idx, idx >= activeIndex ? 1 : -1)}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === activeIndex
                  ? 'w-7 bg-[#1261A0]'
                  : 'w-2 bg-slate-300 hover:bg-slate-400'
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous testimonial"
            className="w-10 h-10 rounded-md border border-slate-200 hover:border-[#1261A0] text-[#092B4C] hover:text-[#1261A0] flex items-center justify-center transition-colors"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next testimonial"
            className="w-10 h-10 rounded-md border border-slate-200 hover:border-[#1261A0] text-[#092B4C] hover:text-[#1261A0] flex items-center justify-center transition-colors"
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
};
