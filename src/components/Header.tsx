import React, {useEffect, useRef, useState} from 'react';
import {Link, NavLink, useLocation} from 'react-router-dom';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {Clock, MapPin, Menu, Phone, X} from 'lucide-react';
import {
  CLINIC_INFO,
  WHATSAPP_MESSAGES,
  buildWhatsAppUrl,
} from '../config/clinic';
import {ClinicLogo} from './ClinicLogo';
import {EASE_CLINICAL} from './MotionPrimitives';
import {WhatsAppIcon} from './WhatsAppIcon';

const NAV_ITEMS = [
  {label: 'Home', to: '/'},
  {label: 'About Us', to: '/about'},
  {label: 'Our Services', to: '/services'},
  {label: 'Gallery', to: '/gallery'},
  {label: 'Contact Us', to: '/contact'},
];

export const Header: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);
  const [placeholderHeight, setPlaceholderHeight] = useState<number>(80);

  const topBarRef = useRef<HTMLDivElement | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);
  const location = useLocation();
  const prefersReduced = useReducedMotion();

  const appointmentUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.generalAppointment());
  const generalWhatsAppUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.generalEnquiry());

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const updateMeasuredHeight = () => {
      if (headerRef.current && !isSticky) {
        setPlaceholderHeight(headerRef.current.offsetHeight);
      }
    };

    updateMeasuredHeight();
    window.addEventListener('resize', updateMeasuredHeight, {passive: true});
    return () => window.removeEventListener('resize', updateMeasuredHeight);
  }, [isSticky]);

  useEffect(() => {
    let rafId = 0;

    const evaluateScroll = () => {
      rafId = 0;
      const topBarHeight = topBarRef.current?.offsetHeight ?? 0;
      // Enter sticky once visitor scrolls past the top bar (or 40px on mobile where top bar is hidden)
      const enterThreshold = Math.max(topBarHeight, 40);
      // Small hysteresis band prevents flicker or rapid toggling near the threshold
      const exitThreshold = Math.max(topBarHeight - 20, 12);
      const y = window.scrollY;

      setIsSticky((prev) => {
        if (!prev && y >= enterThreshold) {
          if (headerRef.current) {
            setPlaceholderHeight(headerRef.current.offsetHeight);
          }
          return true;
        }
        if (prev && y <= exitThreshold) {
          return false;
        }
        return prev;
      });
    };

    const onScroll = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(evaluateScroll);
      }
    };

    evaluateScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <>
      {/* Top Information Bar (Normal flow at page top) */}
      <div
        ref={topBarRef}
        className="hidden md:block bg-[#092B4C] text-white text-xs py-2 border-b border-white/10"
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <a
              href={CLINIC_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 text-white/90 hover:text-white transition-colors whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-[#C9A45C]" aria-hidden="true" />
              <span className="tabular-nums">{CLINIC_INFO.phoneDisplay}</span>
            </a>
            <a
              href={generalWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-white/90 hover:text-white transition-colors whitespace-nowrap"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366]" />
              <span>WhatsApp: {CLINIC_INFO.whatsappDisplay}</span>
            </a>
          </div>
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-1.5 text-white/85 whitespace-nowrap">
              <Clock className="w-3.5 h-3.5 text-[#C9A45C]" aria-hidden="true" />
              <span>{CLINIC_INFO.openingHoursSummary}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-white/85 whitespace-nowrap">
              <MapPin className="w-3.5 h-3.5 text-[#159A9C]" aria-hidden="true" />
              <span>{CLINIC_INFO.location}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Zero-layout-shift placeholder wrapper when header switches to position: fixed */}
      <div style={{minHeight: isSticky ? `${placeholderHeight}px` : undefined}}>
        <header
          ref={headerRef}
          className={`site-nav border-b ${
            isSticky ? 'is-sticky border-slate-200' : 'border-slate-200/80'
          }`}
        >
          <div
            className={`max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-8 transition-[height] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isSticky ? 'h-14 md:h-16' : 'h-16 md:h-20'
            }`}
          >
            {/* Zone 1: Clinic Brand Mark */}
            <Link
              to="/"
              className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1261A0] rounded group"
            >
              <span
                className={`transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isSticky ? 'scale-90' : 'scale-100'
                }`}
              >
                <ClinicLogo />
              </span>
              <span className="font-[Poppins] font-semibold text-base sm:text-lg tracking-tight text-[#092B4C] group-hover:text-[#1261A0] transition-colors truncate max-w-[195px] sm:max-w-none">
                {CLINIC_INFO.name}
              </span>
            </Link>

            {/* Zone 2: 5 Primary Navigation Links */}
            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center gap-7"
            >
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className="relative py-2 text-sm font-medium whitespace-nowrap shrink-0 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1261A0]"
                >
                  {({isActive}) => (
                    <>
                      <span
                        className={`transition-colors duration-200 ${
                          isActive
                            ? 'text-[#1261A0] font-semibold'
                            : 'text-[#333333] group-hover:text-[#1261A0]'
                        }`}
                      >
                        {item.label}
                      </span>
                      {isActive ? (
                        <motion.span
                          layoutId="nav-active-underline"
                          transition={{duration: 0.3, ease: EASE_CLINICAL}}
                          className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#159A9C]"
                        />
                      ) : (
                        <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#159A9C] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out" />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
            <div className="flex items-center gap-3 shrink-0">
              <a
                href={appointmentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#1261A0] hover:bg-[#092B4C] text-white text-xs sm:text-sm font-semibold tracking-wide transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1261A0]"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>BOOK AN APPOINTMENT</span>
              </a>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-slate-200 text-[#092B4C] hover:bg-[#F4F7FA] transition-colors focus-visible:outline-2 focus-visible:outline-[#1261A0]"
              >
                {mobileOpen ? (
                  <X className="w-5 h-5" aria-hidden="true" />
                ) : (
                  <Menu className="w-5 h-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Drawer — works identically in both normal and fixed sticky states */}
          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                initial={prefersReduced ? {opacity: 1} : {opacity: 0, height: 0}}
                animate={{opacity: 1, height: 'auto'}}
                exit={prefersReduced ? {opacity: 0} : {opacity: 0, height: 0}}
                transition={{duration: 0.28, ease: EASE_CLINICAL}}
                className="lg:hidden overflow-hidden border-t border-slate-200 bg-white max-h-[calc(100vh-4rem)] overflow-y-auto"
              >
                <nav
                  aria-label="Mobile Navigation"
                  className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1"
                >
                  {NAV_ITEMS.map((item, idx) => (
                    <motion.div
                      key={item.to}
                      initial={prefersReduced ? false : {opacity: 0, x: -10}}
                      animate={{opacity: 1, x: 0}}
                      transition={{
                        duration: 0.24,
                        delay: prefersReduced ? 0 : idx * 0.04,
                        ease: EASE_CLINICAL,
                      }}
                    >
                      <NavLink
                        to={item.to}
                        end={item.to === '/'}
                        className={({isActive}) =>
                          `px-3 py-3 rounded-md text-base font-medium min-h-[44px] flex items-center transition-colors ${
                            isActive
                              ? 'bg-[#F4F7FA] text-[#1261A0] font-semibold'
                              : 'text-[#333333] hover:bg-[#F4F7FA] hover:text-[#092B4C]'
                          }`
                        }
                      >
                        {item.label}
                      </NavLink>
                    </motion.div>
                  ))}

                  <div className="pt-3 mt-2 border-t border-slate-100 flex flex-col gap-3">
                    <a
                      href={appointmentUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 w-full px-5 py-3.5 rounded-md bg-[#1261A0] hover:bg-[#092B4C] text-white text-sm font-semibold transition-colors min-h-[44px]"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                      <span>BOOK AN APPOINTMENT</span>
                    </a>
                    <div className="flex flex-col gap-2 px-2 py-2 text-xs text-[#333333]/80">
                      <a
                        href={CLINIC_INFO.phoneHref}
                        className="inline-flex items-center gap-2 text-[#092B4C] font-medium min-h-[36px]"
                      >
                        <Phone className="w-4 h-4 text-[#1261A0]" aria-hidden="true" />
                        <span className="tabular-nums">{CLINIC_INFO.phoneDisplay}</span>
                      </a>
                      <span className="inline-flex items-center gap-2">
                        <Clock className="w-4 h-4 text-[#159A9C]" aria-hidden="true" />
                        <span>{CLINIC_INFO.openingHoursSummary}</span>
                      </span>
                      <span className="inline-flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-[#C9A45C]" aria-hidden="true" />
                        <span>{CLINIC_INFO.location}</span>
                      </span>
                    </div>
                  </div>
                </nav>
              </motion.div>
            )}
          </AnimatePresence>
        </header>
      </div>
    </>
  );
};
