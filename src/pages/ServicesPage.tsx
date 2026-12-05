import React, {useEffect} from 'react';
import {useLocation} from 'react-router-dom';
import {
  Activity,
  Baby,
  Eye,
  Glasses,
  Info,
  Microscope,
  ScanEye,
  ShieldAlert,
  Sun,
} from 'lucide-react';
import {
  CLINIC_INFO,
  SERVICE_CATEGORIES,
  WHATSAPP_MESSAGES,
  buildWhatsAppUrl,
} from '../config/clinic';
import {useDocumentTitle} from '../hooks/useDocumentTitle';
import {Reveal, StaggerGrid, StaggerItem} from '../components/MotionPrimitives';
import {WhatsAppIcon} from '../components/WhatsAppIcon';

function getCategoryIcon(categoryId: string) {
  const cls =
    'w-5 h-5 text-[#1261A0] shrink-0 transition-transform duration-300 group-hover:scale-110';
  switch (categoryId) {
    case 'consultations':
      return <Eye className={cls} aria-hidden="true" />;
    case 'cataract':
      return <Sun className={cls} aria-hidden="true" />;
    case 'glaucoma':
      return <Activity className={cls} aria-hidden="true" />;
    case 'retina':
      return <ScanEye className={cls} aria-hidden="true" />;
    case 'diagnostics':
      return <Microscope className={cls} aria-hidden="true" />;
    case 'childrens-care':
      return <Baby className={cls} aria-hidden="true" />;
    case 'optical':
      return <Glasses className={cls} aria-hidden="true" />;
    case 'other-conditions':
      return <ShieldAlert className={cls} aria-hidden="true" />;
    default:
      return <Eye className={cls} aria-hidden="true" />;
  }
}

export const ServicesPage: React.FC = () => {
  const {hash} = useLocation();

  useDocumentTitle({
    title: `Our Services | ${CLINIC_INFO.name} – Eye Care in Tamale`,
    description: `Explore eye examinations, cataract care, glaucoma care, retina care, diagnostic services, children's eye care, and optical services at ${CLINIC_INFO.name} in Tamale.`,
  });

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace('#', '');
      const el = document.getElementById(targetId);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({behavior: 'smooth', block: 'start'});
        }, 80);
      }
    }
  }, [hash]);

  const generalChatUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.generalEnquiry());

  return (
    <div>
      {/* Page Banner */}
      <section className="bg-[#092B4C] text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#C9A45C]">
            {CLINIC_INFO.name} &middot; {CLINIC_INFO.location}
          </p>
          <h1 className="font-[Poppins] text-3xl sm:text-4xl lg:text-5xl font-bold text-white max-w-3xl">
            Our Eye Care Services
          </h1>
          <p className="text-base sm:text-lg text-white/85 max-w-2xl leading-relaxed">
            Clear, patient-friendly information on consultations, cataract and glaucoma
            care, retinal checks, diagnostic investigations, children&apos;s vision, and
            optical services.
          </p>

          {/* Category Jump Navigation */}
          <nav aria-label="Service Categories" className="pt-4">
            <div className="flex flex-wrap gap-2">
              {SERVICE_CATEGORIES.map((category) => (
                <a
                  key={category.id}
                  href={`#${category.id}`}
                  className="px-3.5 py-2 rounded-md bg-white/10 hover:bg-[#159A9C] text-white text-xs font-medium transition-colors whitespace-nowrap"
                >
                  {category.title}
                </a>
              ))}
            </div>
          </nav>
        </div>
      </section>

      {/* Verification Notice */}
      <section className="bg-[#F4F7FA] border-b border-slate-200 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-start gap-3 text-xs sm:text-sm text-[#333333]/85">
          <Info className="w-4 h-4 text-[#1261A0] shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            Only services confirmed by {CLINIC_INFO.name} will be offered publicly.
            Procedures marked <em>&ldquo;Verify availability&rdquo;</em> should be
            confirmed with our team on WhatsApp prior to your visit.
          </p>
        </div>
      </section>

      {/* 8 Organised Categories */}
      <div className="divide-y divide-slate-200">
        {SERVICE_CATEGORIES.map((category, catIdx) => {
          const isAltBg = catIdx % 2 === 1;

          return (
            <section
              key={category.id}
              id={category.id}
              className={`scroll-mt-24 py-14 sm:py-16 ${
                isAltBg ? 'bg-[#F4F7FA]' : 'bg-white'
              }`}
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <Reveal>
                  <div className="max-w-3xl mb-10 space-y-2.5">
                    <p className="text-xs font-semibold uppercase tracking-widest text-[#159A9C]">
                      {category.letter}. Service Category
                    </p>
                    <h2 className="font-[Poppins] text-2xl sm:text-3xl font-bold text-[#092B4C]">
                      {category.title}
                    </h2>
                    <p className="text-base text-[#333333]/85 leading-relaxed">
                      {category.summary}
                    </p>
                  </div>
                </Reveal>

                <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {category.services.map((service) => {
                    const whatsappUrl = buildWhatsAppUrl(
                      WHATSAPP_MESSAGES.serviceEnquiry(service.name),
                    );

                    return (
                      <StaggerItem key={service.name}>
                        <article className="group bg-white rounded-xl border border-slate-200 p-6 h-full flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#092B4C]/8 hover:border-[#159A9C]/60">
                          <div className="space-y-3">
                            <div className="flex items-start justify-between gap-3">
                              <div className="w-10 h-10 rounded-lg bg-[#F4F7FA] border border-slate-200/80 flex items-center justify-center shrink-0">
                                {getCategoryIcon(category.id)}
                              </div>
                              {service.verifyAvailability && (
                                <span className="text-xs font-medium text-[#159A9C] text-right">
                                  Verify availability
                                </span>
                              )}
                            </div>

                            <h3 className="font-[Poppins] text-lg font-semibold text-[#092B4C] leading-snug">
                              {service.name}
                            </h3>

                            <p className="text-sm text-[#333333]/85 leading-relaxed">
                              {service.description}
                            </p>
                          </div>

                          <div className="pt-5 mt-5 border-t border-slate-100">
                            <a
                              href={whatsappUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-md bg-[#1261A0] hover:bg-[#092B4C] text-white text-xs font-semibold tracking-wide transition-colors duration-200 active:scale-[0.98]"
                            >
                              <WhatsAppIcon className="w-4 h-4 shrink-0" />
                              <span>WHATSAPP ENQUIRY</span>
                            </a>
                          </div>
                        </article>
                      </StaggerItem>
                    );
                  })}
                </StaggerGrid>
              </div>
            </section>
          );
        })}
      </div>

      {/* Bottom Assistance CTA */}
      <section className="bg-[#092B4C] text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-5">
          <Reveal>
            <div className="space-y-5">
              <h2 className="font-[Poppins] text-2xl sm:text-3xl font-bold text-white">
                Not sure which eye care service you need?
              </h2>
              <p className="text-base text-white/85 max-w-2xl mx-auto leading-relaxed">
                Message our team on WhatsApp and we will assist you with general service
                information and available appointment times.
              </p>
              <div className="pt-2">
                <a
                  href={generalChatUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-md bg-[#159A9C] hover:bg-[#1261A0] text-white text-sm font-semibold tracking-wide transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
                >
                  <WhatsAppIcon className="w-5 h-5 shrink-0" />
                  <span>CHAT WITH US ON WHATSAPP</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
