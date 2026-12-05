import clinicExteriorImg from '../assets/images/clinic_exterior_1794559375585.jpg';
import clinicReceptionImg from '../assets/images/clinic_reception_1794559376353.jpg';
import diagnosticEquipmentImg from '../assets/images/diagnostic_equipment_1794559377332.jpg';
import ophthalmicExamSuiteImg from '../assets/images/ophthalmic_exam_suite_1794690972176.jpg';
import clinicMedicalBriefingImg from '../assets/images/clinic_medical_briefing_1794690972510.jpg';

/**
 * Page banner and editorial media slots (strictly separate from medicalTeamImages).
 */
export const PAGE_MEDIA = {
  homeHero: ophthalmicExamSuiteImg,
  homeWelcome: clinicReceptionImg,
  homeWhyChoose: diagnosticEquipmentImg,
  aboutBanner: clinicExteriorImg,
  aboutStory: clinicReceptionImg,
  aboutCommitment: clinicMedicalBriefingImg,
} as const;

export interface SocialLink {
  platform: 'Facebook' | 'Instagram' | 'X' | 'LinkedIn';
  url: string;
}

/**
 * CENTRAL CLINIC CONFIGURATION — NORTHERN VISION EYE CENTRE
 */
export const CLINIC_INFO = {
  name: 'Northern Vision Eye Centre',
  shortName: 'Northern Vision',
  tagline: 'Clear Vision. Better Living.',
  location: 'Tamale, Ghana',
  fullLocation: 'Tamale, Northern Region, Ghana',
  phoneDisplay: '+233 55 701 3291',
  phoneHref: 'tel:+233557013291',
  whatsappNumber: '233557013291',
  whatsappDisplay: '+233 55 701 3291',
  email: 'selasikomla514@gmail.com',
  emailHref: 'mailto:selasikomla514@gmail.com',
  emergencyPhoneDisplay: '+233 55 701 3291',
  emergencyPhoneHref: 'tel:+233557013291',
  openingHoursSummary: 'Mon–Fri: 8:00 AM–5:00 PM · Sat: 8:30 AM–1:30 PM',
  address: 'Plot 18, Hospital Road, Tamale, Ghana',
  mission:
    'To provide accessible, quality and compassionate eye care through professional services, appropriate technology and patient-centred care.',
  vision:
    'To become a trusted eye-care destination in Northern Ghana, promoting healthier vision and better quality of life.',
  designerName: 'Selasi Ephraim',
  mapCoordinates: {
    lat: 9.4034,
    lng: -0.8424,
  },
  socialLinks: [] as SocialLink[],
  medicalDisclaimer:
    'The information provided on this website is for general informational purposes only and does not replace professional medical advice, diagnosis or treatment. Please consult a qualified eye care professional for medical assessment.',
} as const;

export const WHATSAPP_MESSAGES = {
  generalAppointment: () =>
    `Hello, I would like to book an appointment at ${CLINIC_INFO.name} in Tamale. Please assist me with available dates and times.`,
  serviceEnquiry: (serviceName: string) =>
    `Hello, I would like to enquire about your ${serviceName} service at ${CLINIC_INFO.name}. Please provide more information and available appointment times.`,
  doctorConsultation: (doctorName?: string) =>
    doctorName
      ? `Hello ${CLINIC_INFO.name}, I would like to enquire about booking a consultation with ${doctorName}.`
      : `Hello ${CLINIC_INFO.name}, I would like to enquire about booking a consultation with a doctor.`,
  generalEnquiry: () =>
    `Hello, I found ${CLINIC_INFO.name} through your website. I would like to enquire about your eye care services.`,
  emergencyContact: () =>
    `Hello, I need urgent assistance regarding an eye-related concern. Please let me know how I can receive assistance at ${CLINIC_INFO.name}.`,
  contactPageEnquiry: () =>
    `Hello, I found ${CLINIC_INFO.name} through your website. I would like to make an enquiry.`,
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export interface ClinicHighlight {
  id: string;
  label: string;
  detail: string;
  verifiedStat?: {
    value: number;
    suffix?: string;
  };
}

export const CLINIC_HIGHLIGHTS: ClinicHighlight[] = [
  {
    id: 'hl-1',
    label: 'Patient-Centred Care',
    detail: 'Attentive consultations built around comfort and clear guidance',
  },
  {
    id: 'hl-2',
    label: 'Comprehensive Eye Examinations',
    detail: 'Thorough vision and eye health checks for adults and children',
  },
  {
    id: 'hl-3',
    label: 'Professional Eye Care',
    detail: 'Specialist-led clinical evaluation and ethical medical standards',
  },
  {
    id: 'hl-4',
    label: 'Accessible Vision Services',
    detail: 'Direct WhatsApp scheduling for individuals across Tamale',
  },
];

export interface FeaturedServiceItem {
  id: string;
  title: string;
  description: string;
  targetCategoryId: string;
  iconKey: 'eye' | 'sun' | 'activity' | 'scan' | 'smile' | 'glasses';
}

export const FEATURED_SERVICES: FeaturedServiceItem[] = [
  {
    id: 'featured-comprehensive-exam',
    title: 'Comprehensive Eye Examinations',
    description:
      'Complete vision evaluations, prescription testing, and full eye health assessments for adults and families.',
    targetCategoryId: 'consultations',
    iconKey: 'eye',
  },
  {
    id: 'featured-cataract',
    title: 'Cataract Care',
    description:
      'Thorough cataract assessments, surgical consultations, lens options, and post-procedure follow-up care.',
    targetCategoryId: 'cataract',
    iconKey: 'sun',
  },
  {
    id: 'featured-glaucoma',
    title: 'Glaucoma Care',
    description:
      'Early glaucoma screening, eye pressure monitoring, and ongoing management to safeguard long-term vision.',
    targetCategoryId: 'glaucoma',
    iconKey: 'activity',
  },
  {
    id: 'featured-retina',
    title: 'Retina and Vitreous Care',
    description:
      'Focused retinal assessments, diabetic retinopathy screening, and detailed back-of-the-eye imaging.',
    targetCategoryId: 'retina',
    iconKey: 'scan',
  },
  {
    id: 'featured-children',
    title: "Children's Eye Care",
    description:
      'Gentle childhood vision screenings, squint checks, and supportive eye care for young learners.',
    targetCategoryId: 'childrens-care',
    iconKey: 'smile',
  },
  {
    id: 'featured-optical',
    title: 'Optical Services',
    description:
      'Accurate prescription glasses, optical frame selection, protective eyewear, and contact lens guidance.',
    targetCategoryId: 'optical',
    iconKey: 'glasses',
  },
];

export interface WhyChooseUsItem {
  title: string;
  description: string;
}

export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    title: 'Patient-Centred Care',
    description:
      'Every visit is guided by attentive listening, clear explanations, and respect for your comfort.',
  },
  {
    title: 'Professional Eye Care',
    description:
      'Clinical consultations delivered in line with established ophthalmic safety and care standards.',
  },
  {
    title: 'Comprehensive Examinations',
    description:
      'Thorough assessments covering vision clarity, eye pressure, anterior structures, and retinal health.',
  },
  {
    title: 'Modern Diagnostic Approach',
    description:
      'Structured eye investigations designed to support accurate clinical findings and timely guidance.',
  },
  {
    title: 'Compassionate Service',
    description:
      'A calm, welcoming environment in Tamale where individuals and families feel supported.',
  },
  {
    title: 'Convenient Appointment Enquiries',
    description:
      'Simple, direct appointment requests and clinic questions handled promptly via WhatsApp.',
  },
];

export interface CareStepItem {
  step: string;
  title: string;
  description: string;
}

export const APPROACH_STEPS: CareStepItem[] = [
  {
    step: '01',
    title: 'Contact Us',
    description: 'Send us a WhatsApp message to request an appointment.',
  },
  {
    step: '02',
    title: 'Visit Our Clinic',
    description: 'Attend your scheduled consultation or eye examination.',
  },
  {
    step: '03',
    title: 'Receive Professional Care',
    description:
      'Receive appropriate assessment, guidance and treatment from qualified professionals.',
  },
];


export interface PatientTestimonial {
  id: string;
  quote: string;
  patientName: string;
  location: string;
  service: string;
  rating: number;
}

export const PATIENT_TESTIMONIALS: PatientTestimonial[] = [
  {
    id: 'test-1',
    quote:
      'I visited Northern Vision Eye Centre after struggling with blurred reading vision for months. The examination was thorough, every finding was explained clearly, and my new prescription glasses made an immediate difference.',
    patientName: 'Alhaji Ibrahim Mahama',
    location: 'Tamale Central',
    service: 'Comprehensive Eye Examination & Optical Care',
    rating: 5,
  },
  {
    id: 'test-2',
    quote:
      'Booking an appointment for my daughter through WhatsApp was quick and straightforward. The optometrist was calm and patient with her during the eye check, and she feels confident wearing her school glasses.',
    patientName: 'Amina Fuseini',
    location: 'Sagnarigu, Tamale',
    service: "Children's Eye Care",
    rating: 5,
  },
  {
    id: 'test-3',
    quote:
      'From the reception desk to the specialist consultation, the staff treated my elderly father with warmth and respect. His cataract assessment and follow-up visits were clearly explained at every step.',
    patientName: 'Emmanuel Kwame Boateng',
    location: 'Vittin, Tamale',
    service: 'Cataract Assessment & Consultation',
    rating: 5,
  },
  {
    id: 'test-4',
    quote:
      'The clinic environment is clean, peaceful, and well organised. Routine eye pressure checks used to make me nervous, but the team always takes time to answer my questions without rushing.',
    patientName: 'Zainab Abdulai',
    location: 'Kalpohin, Tamale',
    service: 'Glaucoma Screening & Monitoring',
    rating: 5,
  },
];

export interface ServiceItem {
  name: string;
  description: string;
  verifyAvailability?: boolean;
}

export interface ServiceCategory {
  id: string;
  letter: string;
  title: string;
  summary: string;
  services: ServiceItem[];
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'consultations',
    letter: 'A',
    title: 'Consultations and Eye Examinations',
    summary:
      'Thorough vision evaluations and clinical consultations for adults, children, students, and older patients.',
    services: [
      {
        name: 'Comprehensive Eye Examination',
        description:
          'Complete evaluation of visual acuity, lens prescription needs, eye pressure, and overall ocular health.',
      },
      {
        name: 'Ophthalmologist Consultation',
        description:
          'Specialist medical assessment for complex eye symptoms, eye diseases, and surgical or medical planning.',
      },
      {
        name: 'Optometrist Consultation',
        description:
          'Detailed vision testing, refractive evaluation, and practical guidance on prescription eyewear.',
      },
      {
        name: 'General Eye Consultation',
        description:
          'Prompt clinical assessment for everyday vision changes, eye strain, irritation, or routine check-ups.',
      },
      {
        name: 'Adult Eye Screening',
        description:
          'Preventive eye health evaluation to detect early vision or intraocular pressure changes.',
      },
      {
        name: "Children's Eye Screening",
        description:
          'Age-appropriate vision checks designed to support healthy visual development in younger patients.',
      },
      {
        name: 'School Vision Screening',
        description:
          'Focused eyesight checks for school-aged learners experiencing reading fatigue or classroom blur.',
      },
      {
        name: 'Second Opinion',
        description:
          'Independent clinical review of an existing eye diagnosis or recommended management plan.',
      },
    ],
  },
  {
    id: 'cataract',
    letter: 'B',
    title: 'Cataract Care',
    summary:
      'Structured cataract assessment, surgical counselling, and post-operative follow-up for clearer sight.',
    services: [
      {
        name: 'Cataract Assessment',
        description:
          'Detailed evaluation of lens cloudiness, glare symptoms, and visual impact prior to care planning.',
      },
      {
        name: 'Cataract Consultation',
        description:
          'One-on-one specialist discussion covering diagnosis, timing, lens options, and recovery expectations.',
      },
      {
        name: 'Cataract Surgery',
        description:
          'Clinical removal of the cloudy natural lens to help restore clearer functional vision where indicated.',
      },
      {
        name: 'Phacoemulsification',
        description:
          'Modern small-incision ultrasound cataract technique designed for controlled recovery.',
      },
      {
        name: 'Small Incision Cataract Surgery',
        description:
          'Established manual small-incision cataract procedure suited to a wide range of cataract presentations.',
      },
      {
        name: 'Intraocular Lens Implantation',
        description:
          'Placement of a clear artificial intraocular lens inside the eye following cataract removal.',
      },
    ],
  },
  {
    id: 'glaucoma',
    letter: 'C',
    title: 'Glaucoma Care',
    summary:
      'Early detection, intraocular pressure monitoring, and ongoing care to help protect the optic nerve.',
    services: [
      {
        name: 'Glaucoma Screening',
        description:
          'Routine eye pressure and optic nerve checks to identify glaucoma risk before noticeable vision loss.',
      },
      {
        name: 'Glaucoma Consultation',
        description:
          'Specialist review of diagnostic measurements, family risk factors, and long-term care options.',
      },
      {
        name: 'Glaucoma Monitoring',
        description:
          'Scheduled follow-up visits to track eye pressure stability and visual field preservation over time.',
      },
      {
        name: 'Glaucoma Management',
        description:
          'Coordinated medical drop therapy, adherence support, and ongoing clinical supervision.',
      },
      {
        name: 'Glaucoma Laser Treatment',
        description:
          'Targeted laser options to help manage eye pressure where clinically indicated.',
        verifyAvailability: true,
      },
    ],
  },
  {
    id: 'retina',
    letter: 'D',
    title: 'Retina and Vitreous Care',
    summary:
      'Focused evaluation and imaging for the light-sensitive retina and vitreous at the back of the eye.',
    services: [
      {
        name: 'Retina Consultation',
        description:
          'Specialist evaluation for floaters, light flashes, distorted central vision, or retinal symptoms.',
      },
      {
        name: 'Diabetic Retinopathy Screening',
        description:
          'Important periodic eye checks for individuals living with diabetes to monitor retinal blood vessels.',
      },
      {
        name: 'Retinal Examination',
        description:
          'Dilated inspection of the retina, macula, and optic nerve head.',
      },
      {
        name: 'Retinal Imaging',
        description:
          'High-clarity retinal photography to document baseline eye health and monitor subtle changes.',
      },
      {
        name: 'Retinal Laser Treatment',
        description:
          'Focused retinal laser care for eligible vascular or diabetic eye findings where indicated.',
        verifyAvailability: true,
      },
    ],
  },
  {
    id: 'diagnostics',
    letter: 'E',
    title: 'Diagnostic Services',
    summary:
      'Non-invasive ophthalmic investigations to support accurate clinical evaluation and monitoring.',
    services: [
      {
        name: 'OCT Scan',
        description:
          'Non-contact cross-sectional imaging of the retina and optic nerve layers.',
      },
      {
        name: 'Visual Field Test',
        description:
          'Mapped evaluation of central and peripheral visual sensitivity for glaucoma and neurological checks.',
      },
      {
        name: 'Fundus Photography',
        description:
          'Detailed colour imaging of the back of the eye for clinical review and comparison over time.',
      },
      {
        name: 'Eye Pressure Measurement',
        description:
          'Gentle tonometry check to measure fluid pressure inside the eye.',
      },
      {
        name: 'Refraction and Vision Testing',
        description:
          'Precise measurement for distance, near reading, and astigmatism correction.',
      },
      {
        name: 'Slit-Lamp Examination',
        description:
          'Magnified illumination inspection of the eyelids, cornea, iris, and crystalline lens.',
      },
      {
        name: 'Biometry',
        description:
          'Ocular length and curvature measurements supporting accurate lens power selection before cataract care.',
      },
      {
        name: 'Pachymetry',
        description:
          'Measurement of corneal thickness to aid accurate glaucoma eye pressure interpretation.',
      },
    ],
  },
  {
    id: 'childrens-care',
    letter: 'F',
    title: "Children's Eye Care",
    summary:
      'Friendly, reassuring vision assessments tailored specifically for infants, children, and teenagers.',
    services: [
      {
        name: "Children's Eye Examination",
        description:
          'Patient-paced evaluation of eyesight, focusing ability, eye alignment, and ocular health.',
      },
      {
        name: 'Childhood Vision Screening',
        description:
          'Early detection checks for refractive needs before they impact classroom confidence.',
      },
      {
        name: 'Squint Assessment',
        description:
          'Clinical evaluation of eye alignment and binocular coordination in young patients.',
      },
      {
        name: 'Lazy Eye Assessment',
        description:
          'Targeted evaluation and care guidance for amblyopia to support balanced visual development.',
      },
    ],
  },
  {
    id: 'optical',
    letter: 'G',
    title: 'Optical Services',
    summary:
      'Quality eyewear dispensing, precise lens fitting, and protective solutions for everyday clarity.',
    services: [
      {
        name: 'Prescription Glasses',
        description:
          'Custom-prepared spectacles crafted to your verified vision prescription.',
      },
      {
        name: 'Optical Frame Selection',
        description:
          'Personalised guidance on selecting comfortable, durable frames suited to your daily routine.',
      },
      {
        name: 'Prescription Lenses',
        description:
          'Single-vision, bifocal, progressive, and protective lens coatings tailored to your visual needs.',
      },
      {
        name: 'Contact Lens Guidance',
        description:
          'Professional advice on contact lens suitability, comfort, and safe hygiene practices.',
      },
      {
        name: 'Sunglasses',
        description:
          'UV-protective sunglasses designed for bright Northern Ghana daylight.',
      },
      {
        name: 'Protective Eyewear',
        description:
          'Impact-resistant safety glasses for workshop, agricultural, laboratory, and sports activities.',
      },
    ],
  },
  {
    id: 'other-conditions',
    letter: 'H',
    title: 'Other Eye Conditions',
    summary:
      'Prompt clinical assessment and care for common, uncomfortable, or acute eye concerns.',
    services: [
      {
        name: 'Dry Eye Assessment',
        description:
          'Evaluation of tear film comfort for burning, gritty, tired, or watery eyes.',
      },
      {
        name: 'Eye Allergy',
        description:
          'Targeted medical relief for itchy, irritated, or dust-sensitive eyes.',
      },
      {
        name: 'Red Eye Assessment',
        description:
          'Careful clinical examination to identify the underlying cause of eye redness or soreness.',
      },
      {
        name: 'Eye Infection Assessment',
        description:
          'Diagnosis and safe treatment guidance for conjunctivitis and ocular surface infections.',
      },
      {
        name: 'Pterygium Assessment',
        description:
          'Evaluation and management guidance for sun- or dust-related growths on the eye surface.',
      },
      {
        name: 'Chalazion and Stye Treatment',
        description:
          'Clinical care for swollen, tender, or persistent eyelid lumps.',
      },
      {
        name: 'Cornea Assessment',
        description:
          'Detailed examination of the clear front surface of the eye for abrasions, haze, or inflammation.',
      },
    ],
  },
];


export interface OpeningHourRow {
  day: string;
  hours: string;
}

export const OPENING_HOURS_TABLE: OpeningHourRow[] = [
  {day: 'Monday – Friday', hours: '8:00 AM – 5:00 PM'},
  {day: 'Saturday', hours: '8:30 AM – 1:30 PM'},
  {day: 'Sunday', hours: 'Closed'},
];
