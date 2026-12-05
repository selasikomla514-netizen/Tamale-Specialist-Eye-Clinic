import React from 'react';
import {WHATSAPP_MESSAGES, buildWhatsAppUrl} from '../config/clinic';
import type {TeamMember} from '../config/medicalTeamImages';
import {ClinicImage} from './ClinicImage';
import {WhatsAppIcon} from './WhatsAppIcon';

interface MedicalTeamCardProps {
  member: TeamMember;
  variant?: 'full' | 'compact';
}

export const MedicalTeamCard: React.FC<MedicalTeamCardProps> = ({
  member,
  variant = 'full',
}) => {
  const consultUrl = buildWhatsAppUrl(
    WHATSAPP_MESSAGES.doctorConsultation(member.fullName),
  );

  const isFull = variant === 'full';

  return (
    <article className="medical-team-card group bg-white rounded-xl border border-slate-200 overflow-hidden h-full flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#092B4C]/8">
      <div className="medical-team-card__content">
        <div className="medical-team-card__media relative w-full aspect-[4/3] bg-slate-100 overflow-hidden">
          <ClinicImage
            src={member.photo}
            alt={member.photoAlt}
            className="medical-team-card__img block w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        </div>

        <div className="medical-team-card__body p-6 space-y-3">
          <div>
            <h3 className="font-[Poppins] text-lg font-semibold text-[#092B4C]">
              {member.fullName}
            </h3>
            <p className="text-sm font-medium text-[#159A9C] mt-0.5">
              {member.designation}
            </p>
          </div>

          <div className="text-xs text-[#333333]/80 space-y-1 pt-2 border-t border-slate-100">
            <p>
              <span className="font-semibold text-[#092B4C]">Qualifications:</span>{' '}
              {member.qualifications}
            </p>
            <p>
              <span className="font-semibold text-[#092B4C]">
                {isFull ? 'Areas of Expertise:' : 'Focus:'}
              </span>{' '}
              {member.areasOfExpertise}
            </p>
          </div>

          {isFull && (
            <p className="text-sm text-[#333333]/85 leading-relaxed">
              {member.biography}
            </p>
          )}
        </div>
      </div>

      <div className="medical-team-card__footer px-6 pb-6">
        <a
          href={consultUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={
            isFull
              ? 'inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-md bg-[#1261A0] hover:bg-[#092B4C] text-white text-xs font-semibold tracking-wide transition-colors'
              : 'inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-md bg-[#F4F7FA] hover:bg-[#1261A0] text-[#092B4C] hover:text-white border border-slate-200 hover:border-[#1261A0] text-xs font-semibold tracking-wide transition-colors duration-200'
          }
        >
          <WhatsAppIcon className="w-4 h-4 shrink-0" />
          <span>ENQUIRE ABOUT CONSULTATION</span>
        </a>
      </div>
    </article>
  );
};
