import React from 'react';
import {Link} from 'react-router-dom';
import {ArrowRight} from 'lucide-react';
import {CLINIC_INFO} from '../config/clinic';
import {MEDICAL_TEAM} from '../config/medicalTeamImages';
import {MedicalTeamCard} from './MedicalTeamCard';
import {Reveal, StaggerGrid, StaggerItem} from './MotionPrimitives';

interface MedicalTeamSectionProps {
  id?: string;
  background?: 'white' | 'surface';
  cardVariant?: 'full' | 'compact';
  maxItems?: number;
  showDirectoryLink?: boolean;
  eyebrow?: string;
  description?: string;
}

export const MedicalTeamSection: React.FC<MedicalTeamSectionProps> = ({
  id = 'clinical-professionals',
  background = 'surface',
  cardVariant = 'full',
  maxItems,
  showDirectoryLink = false,
  eyebrow = 'Clinical Professionals',
  description = `Dedicated ophthalmologists, optometrists, and ophthalmic nurses working together to deliver attentive, patient-centred eye care in Tamale.`,
}) => {
  const displayedMembers =
    typeof maxItems === 'number' ? MEDICAL_TEAM.slice(0, maxItems) : MEDICAL_TEAM;

  const sectionBgClass =
    background === 'surface'
      ? 'bg-[#F4F7FA] border-y border-slate-200/70'
      : 'bg-white';

  const gridColsClass =
    displayedMembers.length <= 3
      ? 'grid-cols-1 md:grid-cols-3'
      : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';

  return (
    <section
      id={id}
      className={`medical-team-section scroll-mt-[110px] py-16 sm:py-20 ${sectionBgClass}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#159A9C]">
                {eyebrow}
              </p>
              <h2 className="font-[Poppins] text-2xl sm:text-3xl font-bold text-[#092B4C]">
                Our Medical Team
              </h2>
              <p className="text-sm sm:text-base text-[#333333]/85 leading-relaxed">
                {description || `Meet the specialists at ${CLINIC_INFO.name}.`}
              </p>
            </div>

            {showDirectoryLink && (
              <Link
                to="/about#clinical-professionals"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-[#1261A0] hover:text-[#092B4C] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Meet Full Clinical Team</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            )}
          </div>
        </Reveal>

        <StaggerGrid className={`medical-team-grid grid ${gridColsClass} gap-8`}>
          {displayedMembers.map((member) => (
            <StaggerItem key={member.id} className="h-full">
              <MedicalTeamCard member={member} variant={cardVariant} />
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
};
