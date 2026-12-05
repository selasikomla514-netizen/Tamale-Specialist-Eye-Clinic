import React from 'react';
import {Link} from 'react-router-dom';
import {Clock, Mail, MapPin, Phone} from 'lucide-react';
import {
  CLINIC_INFO,
  FEATURED_SERVICES,
  WHATSAPP_MESSAGES,
  buildWhatsAppUrl,
} from '../config/clinic';
import {ClinicLogo} from './ClinicLogo';
import {Reveal} from './MotionPrimitives';
import {WhatsAppIcon} from './WhatsAppIcon';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();
  const whatsappUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.generalAppointment());

  return (
    <footer className="bg-[#092B4C] text-white border-t-4 border-[#C9A45C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Brand & Introduction */}
            <div className="space-y-4">
              <Link to="/" className="inline-flex items-center gap-3">
                <ClinicLogo inverted />
                <div>
                  <span className="block font-[Poppins] font-semibold text-base text-white">
                    {CLINIC_INFO.name}
                  </span>
                  <span className="block text-xs text-[#C9A45C]">
                    {CLINIC_INFO.tagline}
                  </span>
                </div>
              </Link>
              <p className="text-sm text-white/80 leading-relaxed">
                A modern, patient-centred specialist eye-care facility serving Tamale
                and communities across Northern Ghana with comprehensive eye
                examinations and ophthalmic care.
              </p>
              {CLINIC_INFO.socialLinks.length > 0 && (
                <div className="flex items-center gap-4 pt-2">
                  {CLINIC_INFO.socialLinks.map((social) => (
                    <a
                      key={social.platform}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium text-white/80 hover:text-[#C9A45C] underline underline-offset-4 transition-colors"
                    >
                      {social.platform}
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Quick Navigation */}
            <div>
              <h3 className="font-[Poppins] text-sm font-semibold uppercase tracking-wider text-[#C9A45C] mb-4">
                Quick Links
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link to="/" className="text-white/80 hover:text-white transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="text-white/80 hover:text-white transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/services" className="text-white/80 hover:text-white transition-colors">
                    Our Services
                  </Link>
                </li>
                <li>
                  <Link to="/gallery" className="text-white/80 hover:text-white transition-colors">
                    Gallery
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="text-white/80 hover:text-white transition-colors">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            {/* Featured Services */}
            <div>
              <h3 className="font-[Poppins] text-sm font-semibold uppercase tracking-wider text-[#C9A45C] mb-4">
                Eye Care Services
              </h3>
              <ul className="space-y-2.5 text-sm">
                {FEATURED_SERVICES.map((service) => (
                  <li key={service.id}>
                    <Link
                      to={`/services#${service.targetCategoryId}`}
                      className="text-white/80 hover:text-white transition-colors"
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Details */}
            <div>
              <h3 className="font-[Poppins] text-sm font-semibold uppercase tracking-wider text-[#C9A45C] mb-4">
                Contact &amp; Hours
              </h3>
              <ul className="space-y-3 text-sm text-white/85">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#159A9C] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{CLINIC_INFO.address}</span>
                </li>
                <li>
                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#159A9C] shrink-0" aria-hidden="true" />
                    <span className="tabular-nums">{CLINIC_INFO.phoneDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-[#25D366] shrink-0" />
                    <span>WhatsApp Appointments</span>
                  </a>
                </li>
                <li>
                  <a
                    href={CLINIC_INFO.emailHref}
                    className="inline-flex items-center gap-2.5 hover:text-white transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 text-[#159A9C] shrink-0" aria-hidden="true" />
                    <span>{CLINIC_INFO.email}</span>
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#C9A45C] shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="text-xs leading-relaxed">
                    Mon–Fri: 8:00 AM–5:00 PM
                    <br />
                    Sat: 8:30 AM–1:30 PM · Sun: Closed
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </Reveal>

        {/* Medical Disclaimer */}
        <div className="mt-12 pt-8 border-t border-white/15 space-y-4">
          <p className="text-xs text-white/75 leading-relaxed max-w-4xl">
            <strong className="font-semibold text-white">Medical Disclaimer:</strong>{' '}
            {CLINIC_INFO.medicalDisclaimer}
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-white/65">
            <p>
              &copy; {year} {CLINIC_INFO.name}. All rights reserved.
            </p>
            <p>Website Designer: {CLINIC_INFO.designerName}</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
