import clinicExteriorImg from '../assets/images/clinic_exterior_1794559375585.jpg';
import clinicReceptionImg from '../assets/images/clinic_reception_1794559376353.jpg';
import waitingAreaImg from '../assets/images/waiting_area_1794560685264.jpg';
import ophthalmicExamSuiteImg from '../assets/images/ophthalmic_exam_suite_1794690972176.jpg';
import diagnosticEquipmentImg from '../assets/images/diagnostic_equipment_1794559377332.jpg';
import clinicMedicalBriefingImg from '../assets/images/clinic_medical_briefing_1794690972510.jpg';
import opticalDispensaryImg from '../assets/images/optical_dispensary_1794559376557.jpg';

/**
 * Independent Gallery image collection.
 * Never reuses individual Medical Team profile photos.
 */
export const galleryImages = {
  clinicExterior: clinicExteriorImg,
  reception: clinicReceptionImg,
  waitingArea: waitingAreaImg,
  examRooms: ophthalmicExamSuiteImg,
  medicalEquipment: diagnosticEquipmentImg,
  medicalBriefing: clinicMedicalBriefingImg,
  opticalSection: opticalDispensaryImg,
} as const;

export type GalleryCategory =
  | 'Clinic Exterior'
  | 'Reception'
  | 'Waiting Area'
  | 'Eye Examination Rooms'
  | 'Medical Equipment'
  | 'Medical Team'
  | 'Optical Section';

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'Clinic Exterior',
  'Reception',
  'Waiting Area',
  'Eye Examination Rooms',
  'Medical Equipment',
  'Medical Team',
  'Optical Section',
];

export interface GalleryItem {
  id: string;
  category: GalleryCategory;
  title: string;
  caption: string;
  image: string;
  alt: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-exterior',
    category: 'Clinic Exterior',
    title: 'Clinic Exterior & Accessible Approach',
    caption:
      'Main clinic building exterior and accessible patient entrance on Hospital Road, Tamale.',
    image: galleryImages.clinicExterior,
    alt: 'Exterior view of Northern Vision Eye Centre in Tamale, Ghana',
  },
  {
    id: 'gal-reception',
    category: 'Reception',
    title: 'Patient Reception Desk',
    caption: 'Welcoming front desk for smooth patient check-in and appointment assistance.',
    image: galleryImages.reception,
    alt: 'Northern Vision Eye Centre reception counter and welcome area',
  },
  {
    id: 'gal-waiting',
    category: 'Waiting Area',
    title: 'Spacious Patient Waiting Lounge',
    caption: 'Calm, naturally lit waiting lounge designed for patient and family comfort.',
    image: galleryImages.waitingArea,
    alt: 'Patient waiting lounge at Northern Vision Eye Centre',
  },
  {
    id: 'gal-exam-room',
    category: 'Eye Examination Rooms',
    title: 'Ophthalmic Examination Room',
    caption:
      'Dedicated ophthalmic consultation suite equipped for detailed eye examinations.',
    image: galleryImages.examRooms,
    alt: 'Modern ophthalmic examination room at Northern Vision Eye Centre',
  },
  {
    id: 'gal-equipment',
    category: 'Medical Equipment',
    title: 'Ophthalmic Diagnostic Equipment',
    caption:
      'Modern OCT imaging and automated refraction stations supporting accurate diagnosis.',
    image: galleryImages.medicalEquipment,
    alt: 'Ophthalmic diagnostic instruments including OCT scanner and automated phoropter',
  },
  {
    id: 'gal-team',
    category: 'Medical Team',
    title: 'Clinical Case Review & Team Briefing',
    caption:
      'Our clinical team reviewing retinal imaging together to coordinate thorough patient care.',
    image: galleryImages.medicalBriefing,
    alt: 'Eye care specialists reviewing retinal diagnostic scans in the clinical briefing room',
  },
  {
    id: 'gal-optical',
    category: 'Optical Section',
    title: 'Optical Dispensary & Frame Selection',
    caption: 'Curated prescription eyewear, sunglasses, and professional frame fitting area.',
    image: galleryImages.opticalSection,
    alt: 'Optical dispensary section displaying prescription eyeglasses frames',
  },
];
