import React, {useCallback, useEffect, useState} from 'react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {ChevronLeft, ChevronRight, Maximize2, X} from 'lucide-react';
import {
  CLINIC_INFO,
  WHATSAPP_MESSAGES,
  buildWhatsAppUrl,
} from '../config/clinic';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  GalleryCategory,
} from '../config/galleryImages';
import {useDocumentTitle} from '../hooks/useDocumentTitle';
import {ClinicImage} from '../components/ClinicImage';
import {EASE_CLINICAL, Reveal, StaggerGrid, StaggerItem} from '../components/MotionPrimitives';
import {WhatsAppIcon} from '../components/WhatsAppIcon';

export const GalleryPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const prefersReduced = useReducedMotion();

  useDocumentTitle({
    title: `Gallery | ${CLINIC_INFO.name} – Tamale, Ghana`,
    description: `Explore the clinic exterior, reception, waiting area, eye examination rooms, medical equipment, medical team, and optical section at ${CLINIC_INFO.name}.`,
  });

  const filteredItems =
    selectedCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length,
    );
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredItems.length,
    );
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activeItem =
    lightboxIndex !== null && filteredItems[lightboxIndex]
      ? filteredItems[lightboxIndex]
      : null;

  const appointmentUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.generalAppointment());

  return (
    <div>
      {/* Banner */}
      <section className="bg-[#092B4C] text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#C9A45C]">
            {CLINIC_INFO.name} &middot; {CLINIC_INFO.location}
          </p>
          <h1 className="font-[Poppins] text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Clinic Gallery
          </h1>
          <p className="text-base sm:text-lg text-white/85 max-w-2xl leading-relaxed">
            Explore our clinic exterior, reception, waiting area, eye examination rooms,
            diagnostic equipment, medical team, and optical section.
          </p>
        </div>
      </section>

      {/* Category Filter Tabs & Image Grid */}
      <section className="bg-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div
            role="tablist"
            aria-label="Filter gallery by area"
            className="flex flex-wrap gap-2 p-1.5 bg-[#F4F7FA] rounded-lg border border-slate-200"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'All'}
              onClick={() => {
                setSelectedCategory('All');
                setLightboxIndex(null);
              }}
              className={`px-4 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors whitespace-nowrap min-h-[40px] ${
                selectedCategory === 'All'
                  ? 'bg-[#1261A0] text-white shadow-sm'
                  : 'text-[#333333] hover:bg-white hover:text-[#092B4C]'
              }`}
            >
              All Areas
            </button>
            {GALLERY_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                onClick={() => {
                  setSelectedCategory(category);
                  setLightboxIndex(null);
                }}
                className={`px-4 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors whitespace-nowrap min-h-[40px] ${
                  selectedCategory === category
                    ? 'bg-[#1261A0] text-white shadow-sm'
                    : 'text-[#333333] hover:bg-white hover:text-[#092B4C]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <StaggerGrid
            key={selectedCategory}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7"
          >
            {filteredItems.map((item, idx) => (
              <StaggerItem key={item.id}>
                <article className="group rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#092B4C]/8">
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`Open larger view of ${item.title}`}
                    className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 focus-visible:outline-2 focus-visible:outline-[#1261A0] text-left"
                  >
                    <ClinicImage
                      src={item.image}
                      alt={item.alt}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute bottom-3 right-3 w-9 h-9 rounded-md bg-[#092B4C]/85 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </span>
                  </button>
                  <div className="p-5 space-y-1.5">
                    <p className="text-xs font-medium text-[#159A9C]">{item.category}</p>
                    <h2 className="font-[Poppins] text-base font-semibold text-[#092B4C]">
                      {item.title}
                    </h2>
                    <p className="text-xs text-[#333333]/75 leading-relaxed">
                      {item.caption}
                    </p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#F4F7FA] border-t border-slate-200 py-14">
        <Reveal>
          <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center space-y-5">
            <h2 className="font-[Poppins] text-2xl font-bold text-[#092B4C]">
              Ready to Visit {CLINIC_INFO.name}?
            </h2>
            <p className="text-base text-[#333333]/85">
              Message our team on WhatsApp to request an appointment in Tamale.
            </p>
            <a
              href={appointmentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-md bg-[#1261A0] hover:bg-[#092B4C] text-white text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>BOOK AN APPOINTMENT ON WHATSAPP</span>
            </a>
          </div>
        </Reveal>
      </section>

      {/* Animated Lightbox Modal */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            initial={prefersReduced ? {opacity: 1} : {opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.25, ease: EASE_CLINICAL}}
            className="fixed inset-0 z-50 bg-[#092B4C]/92 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            <motion.div
              initial={prefersReduced ? {opacity: 1} : {opacity: 0, scale: 0.96, y: 12}}
              animate={{opacity: 1, scale: 1, y: 0}}
              exit={prefersReduced ? {opacity: 0} : {opacity: 0, scale: 0.97, y: 8}}
              transition={{duration: 0.28, ease: EASE_CLINICAL}}
              className="relative max-w-4xl w-full bg-white rounded-xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200">
                <div>
                  <p className="text-xs font-medium text-[#159A9C]">
                    {activeItem.category}
                  </p>
                  <h3 className="font-[Poppins] text-base font-semibold text-[#092B4C]">
                    {activeItem.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close image lightbox"
                  className="w-10 h-10 rounded-md flex items-center justify-center text-[#092B4C] hover:bg-[#F4F7FA] transition-colors"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <div className="relative bg-slate-950 flex items-center justify-center max-h-[70vh] overflow-hidden">
                <ClinicImage
                  src={activeItem.image}
                  alt={activeItem.alt}
                  loading="eager"
                  className="max-h-[70vh] w-auto object-contain"
                />

                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label="Previous image"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 hover:bg-white text-[#092B4C] flex items-center justify-center shadow-md transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next image"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 hover:bg-white text-[#092B4C] flex items-center justify-center shadow-md transition-colors"
                    >
                      <ChevronRight className="w-5 h-5" aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>

              <div className="px-5 py-3 bg-[#F4F7FA] border-t border-slate-200 flex items-center justify-between gap-4 text-xs text-[#333333]/80">
                <span>{activeItem.caption}</span>
                <span className="tabular-nums font-medium shrink-0">
                  {(lightboxIndex ?? 0) + 1} / {filteredItems.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
