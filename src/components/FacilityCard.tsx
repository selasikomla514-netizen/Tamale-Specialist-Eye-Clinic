import React from 'react';
import type {FacilityItem} from '../config/facilityImages';
import {ClinicImage} from './ClinicImage';

interface FacilityCardProps {
  facility: FacilityItem;
}

export const FacilityCard: React.FC<FacilityCardProps> = ({facility}) => {
  return (
    <figure className="facility-card group rounded-xl border border-slate-200 overflow-hidden bg-white h-full flex flex-col transition-all duration-300 hover:shadow-md">
      <div className="facility-card__media relative w-full aspect-[4/3] overflow-hidden bg-slate-100">
        <ClinicImage
          src={facility.image}
          alt={facility.alt}
          className="facility-card__img block w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
      </div>
      <figcaption className="facility-card__body p-6 space-y-1.5 flex-1">
        <h3 className="font-[Poppins] text-base font-semibold text-[#092B4C]">
          {facility.title}
        </h3>
        <p className="text-sm text-[#333333]/80 leading-relaxed">
          {facility.description}
        </p>
      </figcaption>
    </figure>
  );
};
