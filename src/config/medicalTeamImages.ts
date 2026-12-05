import doctorConsultationImg from '../assets/images/doctor_consultation_1794559378412.jpg';
import pediatricEyeCareImg from '../assets/images/pediatric_eye_care_1794559378393.jpg';
import slitLampExamImg from '../assets/images/hero_eye_exam_1794559374842.jpg';
import drIbrahimRetinaImg from '../assets/images/dr_ibrahim_retina_v2_1794691220712.jpg';
import msAminaPaediatricImg from '../assets/images/ms_amina_paediatric_v2_1794691221373.jpg';
import mrAbdulaiDiagnosticsImg from '../assets/images/mr_abdulai_diagnostics_1794691207254.jpg';

/**
 * Isolated Medical Team image collection.
 * Strictly consumed only by MedicalTeamSection and MedicalTeamCard.
 */
export const medicalTeamImages = {
  drAbdulRashidYakubu: doctorConsultationImg,
  drAbenaMensahBonsu: pediatricEyeCareImg,
  hajiaMariamaAlhassan: slitLampExamImg,
  drIbrahimSulemana: drIbrahimRetinaImg,
  msAminaFuseini: msAminaPaediatricImg,
  mrAbdulaiMohammed: mrAbdulaiDiagnosticsImg,
} as const;

export interface TeamMember {
  id: string;
  fullName: string;
  designation: string;
  qualifications: string;
  biography: string;
  areasOfExpertise: string;
  photo: string;
  photoAlt: string;
}

export const MEDICAL_TEAM: TeamMember[] = [
  {
    id: 'specialist-1',
    fullName: 'Dr. Abdul-Rashid Yakubu',
    designation: 'Lead Consultant Ophthalmologist',
    qualifications: 'MBChB, FWACS (Ophthalmology)',
    biography:
      'Provides specialist medical and surgical eye care for adults and older patients in Tamale, focusing on cataract evaluation, glaucoma management, and clear patient education.',
    areasOfExpertise: 'Comprehensive Eye Care, Cataract Surgery, Glaucoma Management',
    photo: medicalTeamImages.drAbdulRashidYakubu,
    photoAlt:
      'Dr. Abdul-Rashid Yakubu consulting with a patient at Northern Vision Eye Centre',
  },
  {
    id: 'specialist-2',
    fullName: 'Dr. Abena Mensah-Bonsu',
    designation: 'Senior Optometrist',
    qualifications: 'OD (Doctor of Optometry), MGOA',
    biography:
      'Specialises in thorough refractive examinations, school-age vision screening, and personalised spectacle and protective lens guidance for individuals and families.',
    areasOfExpertise:
      "Comprehensive Refraction, Children's Vision Screening, Optical Dispensing",
    photo: medicalTeamImages.drAbenaMensahBonsu,
    photoAlt: 'Dr. Abena Mensah-Bonsu performing a gentle vision check for a child',
  },
  {
    id: 'specialist-3',
    fullName: 'Hajia Mariama Alhassan',
    designation: 'Principal Ophthalmic Nurse & Diagnostic Lead',
    qualifications: 'SRN, Diploma in Ophthalmic Nursing',
    biography:
      'Oversees patient triage, diagnostic eye investigations, intraocular pressure screening, and compassionate post-visit care coordination.',
    areasOfExpertise: 'Diagnostic Screening, Patient Education, Post-Visit Care',
    photo: medicalTeamImages.hajiaMariamaAlhassan,
    photoAlt:
      'Ophthalmic examination using a slit-lamp biomicroscope at Northern Vision Eye Centre',
  },
  {
    id: 'specialist-4',
    fullName: 'Dr. Ibrahim Sulemana',
    designation: 'Consultant Ophthalmologist & Vitreoretinal Specialist',
    qualifications: 'MBChB, FWACS (Ophthalmology), Fellowship in Vitreoretinal Surgery',
    biography:
      'Dr. Ibrahim Sulemana provides specialist assessment and management of retinal and vitreous conditions, with a focus on diabetic eye disease, retinal disorders, early detection, and helping patients preserve their vision through appropriate clinical care.',
    areasOfExpertise:
      'Retina and Vitreous Disorders, Diabetic Retinopathy Management, Retinal Detachment Assessment, Advanced Retinal Disease Management',
    photo: medicalTeamImages.drIbrahimSulemana,
    photoAlt:
      "Dr. Ibrahim Sulemana examining a patient's retina using ophthalmic diagnostic equipment at Northern Vision Eye Centre",
  },
  {
    id: 'specialist-5',
    fullName: 'Ms. Amina Fuseini',
    designation: 'Senior Paediatric Optometrist',
    qualifications: 'OD (Doctor of Optometry), Certificate in Paediatric Eye Care',
    biography:
      "Ms. Amina Fuseini specialises in children's eye health, providing comprehensive vision assessments, early identification of childhood vision problems, and age-appropriate eye-care guidance to help children achieve healthy visual development.",
    areasOfExpertise:
      "Children's Vision Assessment, Paediatric Refraction, School Vision Screening, Amblyopia Detection and Management",
    photo: medicalTeamImages.msAminaFuseini,
    photoAlt:
      "Ms. Amina Fuseini gently examining a young child's vision in a paediatric eye-care room at Northern Vision Eye Centre",
  },
  {
    id: 'specialist-6',
    fullName: 'Mr. Abdulai Mohammed',
    designation: 'Senior Ophthalmic Diagnostic Technician',
    qualifications:
      'Diploma in Ophthalmic Technology, Certificate in Ophthalmic Diagnostics',
    biography:
      'Mr. Abdulai Mohammed supports the clinical team through comprehensive diagnostic investigations, operating specialised ophthalmic equipment and assisting with accurate assessments that support effective patient management and follow-up care.',
    areasOfExpertise:
      'Optical Coherence Tomography (OCT), Visual Field Testing, Intraocular Pressure Measurement, Ophthalmic Diagnostic Imaging',
    photo: medicalTeamImages.mrAbdulaiMohammed,
    photoAlt:
      'Mr. Abdulai Mohammed operating modern OCT ophthalmic diagnostic equipment at Northern Vision Eye Centre',
  },
];
