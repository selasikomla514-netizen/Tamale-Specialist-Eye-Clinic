import React from 'react';
import {CLINIC_FACILITIES} from '../config/facilityImages';
import {FacilityCard} from './FacilityCard';
import {Reveal, StaggerGrid, StaggerItem} from './MotionPrimitives';

interface FacilitiesSectionProps {
  id?: string;
}

export const FacilitiesSection: React.FC<FacilitiesSectionProps> = ({
  id = 'facilities',
}) => {
  return (
    <section
      id={id}
      className="facilities-section scroll-mt-24 bg-white py-16 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal>
          <div className="max-w-2xl mb-10 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#159A9C]">
              Patient Environment
            </p>
            <h2 className="font-[Poppins] text-2xl sm:text-3xl font-bold text-[#092B4C]">
              Our Facilities
            </h2>
            <p className="text-base text-[#333333]/85 leading-relaxed">
              Designed around comfort, cleanliness, and smooth patient flow from check-in
              to diagnostic screening and optical dispensing.
            </p>
          </div>
        </Reveal>

        <StaggerGrid className="facilities-grid grid grid-cols-1 sm:grid-cols-2 gap-8">
          {CLINIC_FACILITIES.map((facility) => (
            <StaggerItem key={facility.id} className="h-full">
              <FacilityCard facility={facility} />
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
};
