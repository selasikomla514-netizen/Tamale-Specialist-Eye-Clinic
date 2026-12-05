import React from 'react';
import {AlertTriangle, Clock, Mail, MapPin, MessageSquare, Phone} from 'lucide-react';
import {
  CLINIC_INFO,
  OPENING_HOURS_TABLE,
  WHATSAPP_MESSAGES,
  buildWhatsAppUrl,
} from '../config/clinic';
import {useDocumentTitle} from '../hooks/useDocumentTitle';
import {Reveal} from '../components/MotionPrimitives';
import {TamaleClinicMap} from '../components/TamaleClinicMap';
import {WhatsAppIcon} from '../components/WhatsAppIcon';

interface ContactPageProps {
  mapsQuotaExceeded?: boolean;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  mapsQuotaExceeded = false,
}) => {
  useDocumentTitle({
    title: `Contact Us | ${CLINIC_INFO.name} – Tamale, Ghana`,
    description: `Contact ${CLINIC_INFO.name} in Tamale, Northern Region, Ghana. Book an eye care appointment on WhatsApp, call ${CLINIC_INFO.phoneDisplay}, or view directions.`,
  });

  const bookAppointmentUrl = buildWhatsAppUrl(
    WHATSAPP_MESSAGES.generalAppointment(),
  );
  const generalEnquiryUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.generalEnquiry());
  const emergencyWhatsAppUrl = buildWhatsAppUrl(
    WHATSAPP_MESSAGES.emergencyContact(),
  );

  return (
    <div>
      {/* Page Banner */}
      <section className="bg-[#092B4C] text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#C9A45C]">
            {CLINIC_INFO.fullLocation} &middot; {CLINIC_INFO.tagline}
          </p>
          <h1 className="font-[Poppins] text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Contact Us
          </h1>
          <p className="text-base sm:text-lg text-white/85 max-w-2xl leading-relaxed">
            Reach {CLINIC_INFO.name} directly on WhatsApp, by telephone, or by email to
            book your eye care appointment or make an enquiry.
          </p>
        </div>
      </section>

      {/* Contact Information + WhatsApp Booking & General Enquiries */}
      <section className="bg-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Clinic Contact Card */}
          <Reveal direction="left" className="lg:col-span-5">
            <div className="bg-[#F4F7FA] rounded-xl border border-slate-200 p-7 sm:p-8 space-y-6">
              <div className="space-y-1.5">
                <h2 className="font-[Poppins] text-2xl font-bold text-[#092B4C]">
                  {CLINIC_INFO.name}
                </h2>
                <p className="text-xs font-medium text-[#159A9C]">
                  {CLINIC_INFO.tagline}
                </p>
              </div>

              <ul className="space-y-5 text-sm text-[#333333]">
                <li className="flex items-start gap-3.5">
                  <MapPin
                    className="w-5 h-5 text-[#159A9C] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-[#092B4C]">Physical Address</p>
                    <p className="text-[#333333]/90 mt-0.5">{CLINIC_INFO.address}</p>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <Phone
                    className="w-5 h-5 text-[#1261A0] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-[#092B4C]">Telephone</p>
                    <a
                      href={CLINIC_INFO.phoneHref}
                      className="inline-block text-[#1261A0] hover:text-[#092B4C] font-semibold tabular-nums mt-0.5 underline underline-offset-4"
                    >
                      {CLINIC_INFO.phoneDisplay}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <WhatsAppIcon className="w-5 h-5 text-[#25D366] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#092B4C]">WhatsApp</p>
                    <a
                      href={bookAppointmentUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block text-[#1261A0] hover:text-[#092B4C] font-semibold tabular-nums mt-0.5 underline underline-offset-4"
                    >
                      {CLINIC_INFO.whatsappDisplay}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <Mail
                    className="w-5 h-5 text-[#1261A0] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-[#092B4C]">Email</p>
                    <a
                      href={CLINIC_INFO.emailHref}
                      className="inline-block text-[#1261A0] hover:text-[#092B4C] font-medium mt-0.5 break-all underline underline-offset-4"
                    >
                      {CLINIC_INFO.email}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <Clock
                    className="w-5 h-5 text-[#C9A45C] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-[#092B4C]">Opening Hours</p>
                    <p className="text-[#333333]/85 mt-0.5">
                      Mon–Fri: 8:00 AM–5:00 PM
                      <br />
                      Sat: 8:30 AM–1:30 PM · Sun: Closed
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </Reveal>

          {/* Appointment Booking & General Enquiries */}
          <Reveal direction="right" className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-xl border border-slate-200 p-7 sm:p-8 space-y-5 shadow-sm">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#159A9C]">
                  WhatsApp Appointment Request
                </p>
                <h2 className="font-[Poppins] text-2xl sm:text-3xl font-bold text-[#092B4C]">
                  Book Your Eye Care Appointment.
                </h2>
              </div>
              <p className="text-base text-[#333333]/85 leading-relaxed">
                Contact our team directly through WhatsApp to request an appointment. We
                will assist you with available appointment dates and times.
              </p>
              <div className="pt-1">
                <a
                  href={bookAppointmentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-md bg-[#1261A0] hover:bg-[#092B4C] text-white text-sm font-semibold tracking-wide transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:scale-[0.98] w-full sm:w-auto"
                >
                  <WhatsAppIcon className="w-5 h-5 shrink-0" />
                  <span>BOOK AN APPOINTMENT ON WHATSAPP</span>
                </a>
              </div>
            </div>

            <div className="bg-[#F4F7FA] rounded-xl border border-slate-200 p-7 sm:p-8 space-y-4">
              <div className="flex items-center gap-3">
                <MessageSquare
                  className="w-5 h-5 text-[#159A9C] shrink-0"
                  aria-hidden="true"
                />
                <h3 className="font-[Poppins] text-xl font-semibold text-[#092B4C]">
                  General Enquiries
                </h3>
              </div>
              <p className="text-sm sm:text-base text-[#333333]/85 leading-relaxed">
                Need information about eye examinations, cataract or glaucoma screening,
                children&apos;s eye care, or optical services? Send us a WhatsApp message.
              </p>
              <div className="pt-1">
                <a
                  href={generalEnquiryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#159A9C] hover:bg-[#092B4C] text-white text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>MAKE A GENERAL ENQUIRY ON WHATSAPP</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Emergency Eye Care */}
      <section className="bg-white pb-14 sm:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal>
            <div className="rounded-xl border border-[#C0392B]/30 bg-[#C0392B]/[0.04] p-7 sm:p-9">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8 space-y-3">
                  <div className="inline-flex items-center gap-2 text-[#C0392B] font-semibold text-xs uppercase tracking-wider">
                    <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Emergency Eye Care</span>
                  </div>
                  <h2 className="font-[Poppins] text-2xl sm:text-3xl font-bold text-[#092B4C]">
                    Need Urgent Eye Care?
                  </h2>
                  <p className="text-base text-[#333333] leading-relaxed">
                    For urgent eye-related concerns, please contact the clinic directly by
                    telephone or WhatsApp.
                  </p>
                  <p className="text-sm text-[#C0392B] font-medium leading-relaxed">
                    Important Medical Notice: For sudden vision loss, serious eye
                    injuries, chemical splashes, or other potentially sight-threatening
                    symptoms, please seek immediate in-person professional medical
                    assessment rather than waiting for a WhatsApp reply.
                  </p>
                  <p className="text-sm text-[#092B4C] font-semibold pt-1">
                    Emergency Telephone:{' '}
                    <a
                      href={CLINIC_INFO.emergencyPhoneHref}
                      className="tabular-nums text-[#C0392B] hover:underline"
                    >
                      {CLINIC_INFO.emergencyPhoneDisplay}
                    </a>
                  </p>
                </div>

                <div className="lg:col-span-4 flex flex-col gap-3">
                  <a
                    href={CLINIC_INFO.emergencyPhoneHref}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-md bg-[#C0392B] hover:bg-[#A32F23] text-white text-sm font-semibold transition-colors"
                  >
                    <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>CALL CLINIC DIRECTLY</span>
                  </a>
                  <a
                    href={emergencyWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-md border border-[#C0392B] text-[#C0392B] hover:bg-[#C0392B] hover:text-white text-sm font-semibold transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>URGENT WHATSAPP CONTACT</span>
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Google Map & Opening Hours Table */}
      <section className="bg-[#F4F7FA] py-16 sm:py-20 border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <Reveal direction="left" className="lg:col-span-7 space-y-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#159A9C]">
                Directions to {CLINIC_INFO.shortName}
              </p>
              <h2 className="font-[Poppins] text-2xl font-bold text-[#092B4C]">
                Find Us in Tamale, Ghana
              </h2>
            </div>
            <TamaleClinicMap quotaExceeded={mapsQuotaExceeded} />
          </Reveal>

          <Reveal direction="right" className="lg:col-span-5 space-y-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#159A9C]">
                Clinic Schedule
              </p>
              <h2 className="font-[Poppins] text-2xl font-bold text-[#092B4C]">
                Opening Hours
              </h2>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#092B4C] text-white">
                  <tr>
                    <th className="py-3.5 px-5 font-[Poppins] font-semibold">Day</th>
                    <th className="py-3.5 px-5 font-[Poppins] font-semibold">Hours</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {OPENING_HOURS_TABLE.map((row) => (
                    <tr key={row.day} className="hover:bg-[#F4F7FA]/60">
                      <td className="py-3.5 px-5 font-medium text-[#092B4C]">
                        {row.day}
                      </td>
                      <td className="py-3.5 px-5 text-[#333333]/85 tabular-nums">
                        {row.hours}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="bg-[#092B4C] text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-5">
          <Reveal>
            <div className="space-y-5">
              <h2 className="font-[Poppins] text-2xl sm:text-3xl font-bold text-white">
                Your Eye Health Matters. We Are Here to Help.
              </h2>
              <div className="pt-2">
                <a
                  href={generalEnquiryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-md bg-[#159A9C] hover:bg-[#1261A0] text-white text-sm font-semibold tracking-wide transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
                >
                  <WhatsAppIcon className="w-5 h-5 shrink-0" />
                  <span>CONTACT US ON WHATSAPP</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
