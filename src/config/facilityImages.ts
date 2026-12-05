import waitingLoungeImg from '../assets/images/waiting_area_1794560685264.jpg';
import ophthalmicExamSuiteImg from '../assets/images/ophthalmic_exam_suite_1794690972176.jpg';
import diagnosticEquipmentImg from '../assets/images/diagnostic_equipment_1794559377332.jpg';
import opticalDispensaryImg from '../assets/images/optical_dispensary_1794559376557.jpg';

/**
 * Isolated Facilities image collection.
 * Strictly separated from medicalTeamImages and consumed only by FacilitiesSection and FacilityCard.
 */
export const facilityImages = {
  waitingLounge: waitingLoungeImg,
  examinationSuite: ophthalmicExamSuiteImg,
  diagnosticEquipment: diagnosticEquipmentImg,
  opticalDispensary: opticalDispensaryImg,
} as const;

export interface FacilityItem {
  id: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

export const CLINIC_FACILITIES: FacilityItem[] = [
  {
    id: 'facility-waiting-lounge',
    title: 'Reception & Patient Waiting Lounge',
    description:
      'Clean, calm waiting environment designed for comfortable patient check-in and unhurried visits.',
    image: facilityImages.waitingLounge,
    alt: 'Patient waiting lounge at Northern Vision Eye Centre',
  },
  {
    id: 'facility-exam-suite',
    title: 'Ophthalmic Examination Suite',
    description:
      'Dedicated consultation rooms equipped for slit-lamp microscopy and comprehensive vision evaluations.',
    image: facilityImages.examinationSuite,
    alt: 'Modern ophthalmic examination suite with phoropter and slit-lamp at Northern Vision Eye Centre',
  },
  {
    id: 'facility-diagnostics',
    title: 'Diagnostic & Imaging Equipment',
    description:
      'Modern diagnostic stations supporting retinal, macular, and glaucoma assessments.',
    image: facilityImages.diagnosticEquipment,
    alt: 'Diagnostic and eye investigation instruments at Northern Vision Eye Centre',
  },
  {
    id: 'facility-optical',
    title: 'Optical Dispensary',
    description:
      'Dedicated eyewear selection area for prescription frames, lenses, and protective eyewear.',
    image: facilityImages.opticalDispensary,
    alt: 'Optical dispensary frame display at Northern Vision Eye Centre',
  },
];
