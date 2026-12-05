import React from 'react';
import {Link} from 'react-router-dom';
import {motion, useReducedMotion} from 'motion/react';
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Clock,
  Eye,
  Glasses,
  MapPin,
  Phone,
  ScanEye,
  Smile,
  Sun,
} from 'lucide-react';
import {
  APPROACH_STEPS,
  CLINIC_HIGHLIGHTS,
  CLINIC_INFO,
  FEATURED_SERVICES,
  FeaturedServiceItem,
  PAGE_MEDIA,
  WHATSAPP_MESSAGES,
  WHY_CHOOSE_US,
  buildWhatsAppUrl,
} from '../config/clinic';
import {useDocumentTitle} from '../hooks/useDocumentTitle';
import {ClinicImage} from '../components/ClinicImage';
import {MedicalTeamSection} from '../components/MedicalTeamSection';
import {
  AnimatedCounter,
  EASE_CLINICAL,
  ImageReveal,
  Reveal,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';
import {TamaleClinicMap} from '../components/TamaleClinicMap';
import {TestimonialCarousel} from '../components/TestimonialCarousel';
import {WhatsAppIcon} from '../components/WhatsAppIcon';

function renderServiceIcon(iconKey: FeaturedServiceItem['iconKey']) {
  const iconClass =
    'w-6 h-6 text-[#1261A0] transition-transform duration-300 group-hover:scale-110';
  switch (iconKey) {
    case 'eye':
      return <Eye className={iconClass} aria-hidden="true" />;
    case 'sun':
      return <Sun className={iconClass} aria-hidden="true" />;
    case 'activity':
      return <Activity className={iconClass} aria-hidden="true" />;
    case 'scan':
      return <ScanEye className={iconClass} aria-hidden="true" />;
    case 'smile':
      return <Smile className={iconClass} aria-hidden="true" />;
    case 'glasses':
      return <Glasses className={iconClass} aria-hidden="true" />;
  }
}

interface HomePageProps {
  mapsQuotaExceeded?: boolean;
}

export const HomePage: React.FC<HomePageProps> = ({mapsQuotaExceeded = false}) => {
  const prefersReduced = useReducedMotion();

  useDocumentTitle({
    title: `${CLINIC_INFO.name} | Specialist Eye Care in Tamale, Ghana`,
    description: `${CLINIC_INFO.name} (${CLINIC_INFO.tagline}) in Tamale, Northern Region, Ghana. Comprehensive eye examinations, cataract and glaucoma care, children's eye care, and optical services. Book via WhatsApp.`,
  });

  const appointmentUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.generalAppointment());

  return (
    <div>
      {/* Hero Banner */}
      <section className="relative bg-[#092B4C] text-white overflow-hidden">
        <motion.div
          initial={prefersReduced ? false : {opacity: 0.35, scale: 1.05}}
          animate={{opacity: 1, scale: 1}}
          transition={{duration: 1.15, ease: EASE_CLINICAL}}
          className="absolute inset-0"
        >
          <ClinicImage
            src={PAGE_MEDIA.homeHero}
            alt="Modern ophthalmic examination suite at Northern Vision Eye Centre in Tamale"
            loading="eager"
            className="w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#092B4C]/92 via-[#092B4C]/78 to-[#092B4C]/35"
          />
        </motion.div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-28 lg:py-36">
          <div className="max-w-2xl space-y-6">
            <motion.div
              initial={prefersReduced ? false : {opacity: 0, y: 12}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.6, delay: 0.1, ease: EASE_CLINICAL}}
              className="flex items-center gap-3"
            >
              <span className="h-0.5 w-8 bg-[#C9A45C]" aria-hidden="true" />
              <span className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#C9A45C]">
                QUALITY EYE CARE &bull; PATIENT-CENTRED SERVICE
              </span>
            </motion.div>

            <motion.h1
              initial={prefersReduced ? false : {opacity: 0, y: 20}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.8, delay: 0.2, ease: EASE_CLINICAL}}
              className="font-[Poppins] text-3xl sm:text-4xl lg:text-[3.1rem] font-bold leading-tight text-white"
            >
              Specialist Eye Care in Tamale: Protecting Your Vision, Improving Your Life.
            </motion.h1>

            <motion.p
              initial={prefersReduced ? false : {opacity: 0, y: 16}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.75, delay: 0.35, ease: EASE_CLINICAL}}
              className="text-base sm:text-lg text-white/90 leading-relaxed max-w-xl"
            >
              Comprehensive eye examinations, diagnostic services and professional eye care
              for individuals and families. Your vision deserves expert attention.
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : {opacity: 0, y: 14}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.65, delay: 0.5, ease: EASE_CLINICAL}}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
            >
              <a
                href={appointmentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-md bg-[#1261A0] hover:bg-[#159A9C] text-white text-sm font-semibold tracking-wide transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg active:scale-[0.98] whitespace-nowrap"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>BOOK AN APPOINTMENT</span>
              </a>

              <Link
                to="/services"
                className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-white/10 hover:bg-white/20 border border-white/30 text-white text-sm font-semibold tracking-wide transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] whitespace-nowrap"
              >
                <span>EXPLORE OUR SERVICES</span>
                <ArrowRight
                  className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Welcome to Northern Vision + Highlights Strip */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <Reveal direction="right" className="lg:col-span-6 flex flex-col justify-center space-y-5">
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#159A9C]">
                  Welcome to {CLINIC_INFO.shortName} &middot; {CLINIC_INFO.tagline}
                </p>
                <h2 className="font-[Poppins] text-2xl sm:text-3xl font-bold text-[#092B4C]">
                  Your Vision Is Our Priority.
                </h2>
                <div className="h-0.5 w-12 bg-[#C9A45C]" aria-hidden="true" />
              </div>

              <p className="text-base text-[#333333] leading-relaxed">
                {CLINIC_INFO.name} is a modern, patient-centred eye-care facility
                dedicated to improving access to reliable eye health services in Tamale
                and surrounding communities in Northern Ghana.
              </p>

              <p className="text-base text-[#333333]/85 leading-relaxed">
                Our mission is to provide accessible, quality and compassionate eye care
                through professional services, appropriate technology, early detection of
                eye conditions, and clear guidance that helps individuals and families
                protect their sight.
              </p>

              <div className="pt-2">
                <Link
                  to="/about"
                  className="group inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#092B4C] hover:bg-[#1261A0] text-white text-sm font-semibold tracking-wide transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
                >
                  <span>LEARN MORE ABOUT US</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </Reveal>

            <ImageReveal className="lg:col-span-6">
              <div className="h-full min-h-[300px] rounded-xl overflow-hidden border border-slate-200 shadow-sm group">
                <ClinicImage
                  src={PAGE_MEDIA.homeWelcome}
                  alt="Welcoming reception desk at Northern Vision Eye Centre in Tamale"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </ImageReveal>
          </div>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-4 border-t border-slate-200">
            {CLINIC_HIGHLIGHTS.map((item) => (
              <StaggerItem key={item.id}>
                <div className="p-5 rounded-xl bg-[#F4F7FA] border border-slate-200/80 h-full space-y-1.5">
                  {item.verifiedStat ? (
                    <p className="font-[Poppins] text-2xl font-bold text-[#1261A0]">
                      <AnimatedCounter
                        value={item.verifiedStat.value}
                        suffix={item.verifiedStat.suffix}
                      />
                    </p>
                  ) : (
                    <span className="block w-8 h-0.5 bg-[#159A9C] mb-2" aria-hidden="true" />
                  )}
                  <h3 className="font-[Poppins] text-base font-semibold text-[#092B4C]">
                    {item.label}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#333333]/80 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Our Eye Care Services */}
      <section className="bg-[#F4F7FA] py-16 sm:py-20 border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl space-y-3">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#159A9C]">
                  Specialist Ophthalmology &amp; Optometry
                </p>
                <h2 className="font-[Poppins] text-2xl sm:text-3xl font-bold text-[#092B4C]">
                  Our Eye Care Services
                </h2>
                <p className="text-base text-[#333333]/85 leading-relaxed">
                  Comprehensive care across preventive examinations, medical and surgical
                  eye conditions, paediatric eye checks, and optical dispensing.
                </p>
              </div>
              <Link
                to="/services"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-[#1261A0] hover:text-[#092B4C] transition-colors whitespace-nowrap shrink-0"
              >
                <span>View Full Service Catalogue</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURED_SERVICES.map((service) => {
              const serviceWhatsAppUrl = buildWhatsAppUrl(
                WHATSAPP_MESSAGES.serviceEnquiry(service.title),
              );

              return (
                <StaggerItem key={service.id}>
                  <article className="group bg-white rounded-xl border border-slate-200/90 p-7 h-full flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#092B4C]/8 hover:border-[#159A9C]/60">
                    <div>
                      <div className="w-12 h-12 rounded-lg bg-[#F4F7FA] border border-slate-200/70 flex items-center justify-center mb-5">
                        {renderServiceIcon(service.iconKey)}
                      </div>
                      <h3 className="font-[Poppins] text-lg font-semibold text-[#092B4C] leading-snug mb-2.5">
                        {service.title}
                      </h3>
                      <p className="text-sm text-[#333333]/85 leading-relaxed">
                        {service.description}
                      </p>
                    </div>

                    <div className="pt-6 mt-6 border-t border-slate-100 flex flex-col gap-3">
                      <Link
                        to={`/services#${service.targetCategoryId}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#1261A0] hover:text-[#092B4C] transition-colors"
                      >
                        <span>LEARN MORE</span>
                        <ArrowRight
                          className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                      <a
                        href={serviceWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-[#1261A0] hover:bg-[#092B4C] text-white text-xs font-semibold tracking-wide transition-colors duration-200 active:scale-[0.98] whitespace-nowrap"
                      >
                        <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
                        <span>ENQUIRE ON WHATSAPP</span>
                      </a>
                    </div>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* Why Choose Northern Vision? */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <Reveal direction="left" className="lg:col-span-5 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#159A9C]">
                Our Standard of Care
              </p>
              <h2 className="font-[Poppins] text-2xl sm:text-3xl font-bold text-[#092B4C]">
                Why Choose {CLINIC_INFO.shortName}?
              </h2>
              <div className="h-0.5 w-12 bg-[#C9A45C]" aria-hidden="true" />
              <p className="text-base text-[#333333]/85 leading-relaxed">
                From the moment you reach us on WhatsApp to your eye examination and
                follow-up guidance, our focus is respectful, thorough vision care.
              </p>

              <ImageReveal delay={0.1}>
                <div className="rounded-xl overflow-hidden border border-slate-200 aspect-[4/3] group">
                  <ClinicImage
                    src={PAGE_MEDIA.homeWhyChoose}
                    alt="Ophthalmic diagnostic and eye examination equipment at Northern Vision Eye Centre"
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </ImageReveal>
            </Reveal>

            <StaggerGrid className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {WHY_CHOOSE_US.map((item) => (
                <StaggerItem key={item.title}>
                  <div className="p-6 rounded-xl bg-[#F4F7FA] border border-slate-200/80 h-full space-y-2.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#159A9C]/50">
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="w-5 h-5 text-[#159A9C] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <h3 className="font-[Poppins] text-base font-semibold text-[#092B4C]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-sm text-[#333333]/85 leading-relaxed pl-8">
                      {item.description}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </div>
      </section>

      {/* Our Approach to Eye Care */}
      <section className="bg-[#F4F7FA] py-16 sm:py-20 border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#159A9C]">
                Three Simple Steps
              </p>
              <h2 className="font-[Poppins] text-2xl sm:text-3xl font-bold text-[#092B4C]">
                Our Approach to Eye Care
              </h2>
              <p className="text-base text-[#333333]/85">
                Requesting an eye examination in Tamale is straightforward and personal.
              </p>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {APPROACH_STEPS.map((step) => (
              <StaggerItem key={step.step}>
                <div className="bg-white rounded-xl border border-slate-200 p-8 h-full flex flex-col justify-between space-y-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                  <div className="flex items-center justify-between">
                    <span className="font-[Poppins] text-3xl font-bold text-[#159A9C] tabular-nums">
                      {step.step}
                    </span>
                    <span className="h-px flex-1 mx-4 bg-slate-200" aria-hidden="true" />
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#C9A45C]">
                      Step
                    </span>
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-[Poppins] text-lg font-semibold text-[#092B4C] uppercase tracking-wide">
                      {step.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#333333]/85 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Independent Medical Team Section Preview (first 3 professionals) */}
      <MedicalTeamSection
        id="team-preview"
        background="white"
        cardVariant="full"
        maxItems={3}
        showDirectoryLink
        eyebrow="Clinical Specialists"
        description={`Meet the eye care specialists and ophthalmic clinicians dedicated to supporting your vision at ${CLINIC_INFO.name}.`}
      />

      {/* Patient Testimonials Section */}
      <section className="bg-[#F4F7FA] py-16 sm:py-20 border-y border-slate-200/70">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-10">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#159A9C]">
                Patient Testimonials
              </p>
              <h2 className="font-[Poppins] text-2xl sm:text-3xl font-bold text-[#092B4C]">
                What Our Patients Say
              </h2>
              <p className="text-sm sm:text-base text-[#333333]/85">
                Stories from patients and families across Tamale who trust{' '}
                {CLINIC_INFO.name} with their eye health.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <TestimonialCarousel />
          </Reveal>
        </div>
      </section>

      {/* Appointment CTA Banner */}
      <section className="bg-[#092B4C] text-white py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-6">
          <Reveal>
            <div className="space-y-5">
              <div className="w-12 h-0.5 bg-[#C9A45C] mx-auto" aria-hidden="true" />
              <h2 className="font-[Poppins] text-2xl sm:text-4xl font-bold text-white">
                See the World More Clearly.
              </h2>
              <p className="text-base sm:text-lg text-white/85 max-w-2xl mx-auto leading-relaxed">
                Your eye health deserves attention. Contact {CLINIC_INFO.name} today to
                request an appointment.
              </p>
              <div className="pt-2">
                <a
                  href={appointmentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-md bg-[#159A9C] hover:bg-[#1261A0] text-white text-sm font-semibold tracking-wide transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg active:scale-[0.98]"
                >
                  <WhatsAppIcon className="w-5 h-5 shrink-0" />
                  <span>BOOK THROUGH WHATSAPP</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Location Preview */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5 space-y-6">
                <div className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#159A9C]">
                    Visit Us in Tamale
                  </p>
                  <h2 className="font-[Poppins] text-2xl sm:text-3xl font-bold text-[#092B4C]">
                    Location &amp; Opening Hours
                  </h2>
                  <div className="h-0.5 w-12 bg-[#C9A45C]" aria-hidden="true" />
                </div>

                <div className="p-6 rounded-xl bg-[#F4F7FA] border border-slate-200 space-y-5 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="w-5 h-5 text-[#159A9C] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-[#092B4C]">Clinic Address</p>
                      <p className="text-[#333333] mt-0.5">{CLINIC_INFO.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock
                      className="w-5 h-5 text-[#C9A45C] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-[#092B4C]">Opening Hours</p>
                      <ul className="text-[#333333]/85 mt-1 space-y-0.5 tabular-nums">
                        <li>Monday–Friday: 8:00 AM–5:00 PM</li>
                        <li>Saturday: 8:30 AM–1:30 PM</li>
                        <li>Sunday: Closed</li>
                      </ul>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone
                      className="w-5 h-5 text-[#1261A0] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-[#092B4C]">Phone &amp; WhatsApp</p>
                      <a
                        href={CLINIC_INFO.phoneHref}
                        className="inline-block text-[#1261A0] hover:underline font-semibold tabular-nums mt-0.5"
                      >
                        {CLINIC_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>
                </div>

                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-[#1261A0] hover:text-[#092B4C] transition-colors"
                >
                  <span>Full Contact &amp; Emergency Details</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>

              <div className="lg:col-span-7">
                <TamaleClinicMap quotaExceeded={mapsQuotaExceeded} />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
