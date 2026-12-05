import React from 'react';
import {motion, useReducedMotion} from 'motion/react';
import {
  Award,
  CheckCircle2,
  Eye,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  CLINIC_INFO,
  PAGE_MEDIA,
  WHATSAPP_MESSAGES,
  buildWhatsAppUrl,
} from '../config/clinic';
import {useDocumentTitle} from '../hooks/useDocumentTitle';
import {ClinicImage} from '../components/ClinicImage';
import {FacilitiesSection} from '../components/FacilitiesSection';
import {MedicalTeamSection} from '../components/MedicalTeamSection';
import {
  EASE_CLINICAL,
  ImageReveal,
  Reveal,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';
import {TestimonialCarousel} from '../components/TestimonialCarousel';
import {WhatsAppIcon} from '../components/WhatsAppIcon';

const CORE_VALUES = [
  {
    title: 'Professionalism',
    description:
      'Maintaining clear clinical standards, ethical practice, and respectful conduct in every consultation.',
    icon: Award,
  },
  {
    title: 'Compassion',
    description:
      'Listening patiently and supporting every visitor with warmth, empathy, and reassurance.',
    icon: HeartHandshake,
  },
  {
    title: 'Integrity',
    description:
      'Providing honest clinical guidance and transparent recommendations tailored to your eye health.',
    icon: ShieldCheck,
  },
  {
    title: 'Patient Safety',
    description:
      'Prioritising clinical hygiene, careful diagnostic assessment, and safe follow-up practices.',
    icon: CheckCircle2,
  },
  {
    title: 'Excellence',
    description:
      'Striving for attentive, thorough eye care supported by modern examination methods.',
    icon: Sparkles,
  },
  {
    title: 'Accessibility',
    description:
      'Making quality eye care approachable and easy to arrange for families across Tamale and Northern Ghana.',
    icon: Users,
  },
];


export const AboutPage: React.FC = () => {
  const prefersReduced = useReducedMotion();

  useDocumentTitle({
    title: `About Us | ${CLINIC_INFO.name} – Tamale, Ghana`,
    description: `Learn about ${CLINIC_INFO.name} (${CLINIC_INFO.tagline}) in Tamale, Northern Region, Ghana — our story, mission, vision, core values, medical team, and facilities.`,
  });

  const appointmentUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.generalAppointment());

  return (
    <div>
      {/* 1. Large Page Banner */}
      <section className="relative bg-[#092B4C] text-white overflow-hidden">
        <motion.div
          initial={prefersReduced ? false : {opacity: 0.4, scale: 1.04}}
          animate={{opacity: 1, scale: 1}}
          transition={{duration: 1.05, ease: EASE_CLINICAL}}
          className="absolute inset-0"
        >
          <ClinicImage
            src={PAGE_MEDIA.aboutBanner}
            alt="Northern Vision Eye Centre exterior in Tamale, Ghana"
            loading="eager"
            className="w-full h-full object-cover object-center"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-[#092B4C]/82" />
        </motion.div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-28">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#C9A45C]">
              {CLINIC_INFO.tagline} &middot; {CLINIC_INFO.fullLocation}
            </p>
            <h1 className="font-[Poppins] text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              About {CLINIC_INFO.name}
            </h1>
            <p className="text-base sm:text-lg text-white/90 leading-relaxed max-w-2xl">
              Committed to improving access to quality, specialist-led and compassionate
              eye care in Tamale and Northern Ghana.
            </p>
          </div>
        </div>
      </section>

      {/* 2 & 3. Clinic Introduction & Our Story */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal direction="left" className="lg:col-span-6 space-y-5">
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#159A9C]">
                  Clinic Introduction &amp; Story
                </p>
                <h2 className="font-[Poppins] text-2xl sm:text-3xl font-bold text-[#092B4C]">
                  Improving Access to Specialist Eye Care in Northern Ghana
                </h2>
                <div className="h-0.5 w-12 bg-[#C9A45C]" aria-hidden="true" />
              </div>

              <div className="space-y-4 text-base text-[#333333] leading-relaxed">
                <p>
                  {CLINIC_INFO.name} is a modern, patient-centred eye-care facility
                  established to improve access to quality eye care in Tamale and
                  surrounding communities across Northern Ghana.
                </p>
                <p>
                  Located at {CLINIC_INFO.address}, the clinic focuses on comprehensive
                  eye examinations, assessment and management of eye conditions, vision
                  correction, and specialist ophthalmic care in a calm, welcoming clinical
                  setting.
                </p>
              </div>
            </Reveal>

            <ImageReveal className="lg:col-span-6">
              <div className="rounded-xl overflow-hidden border border-slate-200 aspect-[4/3] group">
                <ClinicImage
                  src={PAGE_MEDIA.aboutStory}
                  alt="Northern Vision Eye Centre reception desk and welcome area"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </ImageReveal>
          </div>
        </div>
      </section>

      {/* 4. Mission and Vision */}
      <section className="bg-[#F4F7FA] py-16 sm:py-20 border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <StaggerItem>
              <div className="bg-white rounded-xl border border-slate-200 p-8 sm:p-10 h-full space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#1261A0]/10 text-[#1261A0] flex items-center justify-center">
                    <Eye className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h2 className="font-[Poppins] text-2xl font-bold text-[#092B4C]">
                    Our Mission
                  </h2>
                </div>
                <p className="text-base text-[#333333] leading-relaxed">
                  {CLINIC_INFO.mission}
                </p>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="bg-white rounded-xl border border-slate-200 p-8 sm:p-10 h-full space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#159A9C]/10 text-[#159A9C] flex items-center justify-center">
                    <Sparkles className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h2 className="font-[Poppins] text-2xl font-bold text-[#092B4C]">
                    Our Vision
                  </h2>
                </div>
                <p className="text-base text-[#333333] leading-relaxed">
                  {CLINIC_INFO.vision}
                </p>
              </div>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      {/* 5. Core Values */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal>
            <div className="max-w-2xl mb-12 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#159A9C]">
                How We Serve
              </p>
              <h2 className="font-[Poppins] text-2xl sm:text-3xl font-bold text-[#092B4C]">
                Our Core Values
              </h2>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CORE_VALUES.map((value) => {
              const Icon = value.icon;
              return (
                <StaggerItem key={value.title}>
                  <div className="p-6 rounded-xl bg-[#F4F7FA] border border-slate-200/80 h-full space-y-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#159A9C]/50">
                    <div className="w-11 h-11 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-[#1261A0]">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-[Poppins] text-lg font-semibold text-[#092B4C]">
                      {value.title}
                    </h3>
                    <p className="text-sm text-[#333333]/85 leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* 6. Independent Medical Team Section (all 6 professionals) */}
      <MedicalTeamSection
        id="clinical-professionals"
        background="surface"
        cardVariant="full"
      />

      {/* 7. Independent Our Facilities Section */}
      <FacilitiesSection />

      {/* 8. Our Commitment to Patient Care */}
      <section className="bg-[#F4F7FA] py-16 sm:py-20 border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <ImageReveal className="lg:col-span-6">
              <div className="rounded-xl overflow-hidden border border-slate-200 aspect-[4/3] group">
                <ClinicImage
                  src={PAGE_MEDIA.aboutCommitment}
                  alt="Northern Vision Eye Centre clinical specialists reviewing diagnostic eye scans together"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </ImageReveal>

            <Reveal direction="right" className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#159A9C]">
                Informed Vision Decisions
              </p>
              <h2 className="font-[Poppins] text-2xl sm:text-3xl font-bold text-[#092B4C]">
                Our Commitment to Patient Care
              </h2>
              <div className="h-0.5 w-12 bg-[#C9A45C]" aria-hidden="true" />
              <p className="text-base text-[#333333]/85 leading-relaxed">
                Our approach is built around professional service, compassionate patient
                relationships, early detection of eye conditions, and helping individuals
                and families make informed decisions about their vision.
              </p>
              <ul className="space-y-2.5 text-sm text-[#333333]">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 text-[#159A9C] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>Clear, respectful explanation of examination findings</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 text-[#159A9C] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>Focus on early detection for glaucoma, cataract, and diabetic eye changes</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 text-[#159A9C] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>Direct WhatsApp appointment coordination without complicated forms</span>
                </li>
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 9. Patient Testimonials on About Us */}
      <section className="bg-white py-16 sm:py-20 border-t border-slate-200/70">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6">
          <Reveal>
            <div className="text-center space-y-2">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#159A9C]">
                Patient Voices
              </p>
              <h2 className="font-[Poppins] text-2xl sm:text-3xl font-bold text-[#092B4C]">
                Trusted by Families Across Tamale
              </h2>
            </div>
          </Reveal>
          <TestimonialCarousel />
        </div>
      </section>

      {/* 9. WhatsApp Appointment CTA */}
      <section className="bg-[#092B4C] text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-5">
          <Reveal>
            <div className="space-y-5">
              <h2 className="font-[Poppins] text-2xl sm:text-3xl font-bold text-white">
                Looking for professional eye care in Tamale?
              </h2>
              <p className="text-base text-white/85 max-w-xl mx-auto">
                Message {CLINIC_INFO.name} directly on WhatsApp to request an eye
                examination or speak with our reception team.
              </p>
              <div className="pt-2">
                <a
                  href={appointmentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-md bg-[#159A9C] hover:bg-[#1261A0] text-white text-sm font-semibold tracking-wide transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
                >
                  <WhatsAppIcon className="w-5 h-5 shrink-0" />
                  <span>BOOK AN APPOINTMENT ON WHATSAPP</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
