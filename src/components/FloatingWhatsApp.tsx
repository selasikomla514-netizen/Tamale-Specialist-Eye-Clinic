import React from 'react';
import {useReducedMotion} from 'motion/react';
import {WHATSAPP_MESSAGES, buildWhatsAppUrl} from '../config/clinic';
import {WhatsAppIcon} from './WhatsAppIcon';

export const FloatingWhatsApp: React.FC = () => {
  const url = buildWhatsAppUrl(WHATSAPP_MESSAGES.generalAppointment());
  const prefersReduced = useReducedMotion();

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Northern Vision Eye Centre on WhatsApp"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 group inline-flex items-center gap-2.5 bg-[#25D366] hover:bg-[#1EB954] text-white font-semibold text-sm px-3.5 py-3.5 sm:px-5 sm:py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#092B4C]"
    >
      {!prefersReduced && (
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#25D366]/35 animate-ping pointer-events-none"
          style={{animationDuration: '3.2s'}}
        />
      )}
      <WhatsAppIcon className="relative w-6 h-6 shrink-0" />
      <span className="relative hidden sm:inline whitespace-nowrap">Chat with us</span>
    </a>
  );
};
