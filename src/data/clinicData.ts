export const CLINIC_INFO = {
  name: 'DR SK IMRAN',
  bengaliName: 'ডিআর এসকে ইমরান',
  category: 'Dental Clinic',
  address:
    'A1-15/1, Karbala Link Road, New Santoshpur, Santoshpur, Kolkata, West Bengal 700099, India.',
  shortAddress: 'Santoshpur, Kolkata 700099',
  phoneDisplay: '098313 42142',
  phoneTel: 'tel:09831342142',
  whatsappNumber: '919831342142',
  plusCode: 'F9WX+VW Kolkata, West Bengal',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=F9WX%2BVW+Kolkata,+West+Bengal',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=F9WX%2BVW%20Kolkata,%20West%20Bengal&t=&z=16&ie=UTF8&iwloc=&output=embed',
};

export const IMAGES = {
  heroConsultation: '/src/assets/images/hero_dental_consultation_1796606081755.jpg',
  rootCanalCare: '/src/assets/images/treatment_root_canal_care_1796606082564.jpg',
  teethCleaning: '/src/assets/images/treatment_teeth_cleaning_1796606082310.jpg',
  clinicInterior: '/src/assets/images/dental_clinic_interior_1796606082750.jpg',
  smileIllustrative: '/src/assets/images/smile_care_illustrative_1796606082284.jpg',
  examinationProcess: '/src/assets/images/dental_examination_process_1796606083083.jpg',
};

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Dental Treatments', href: '#treatments' },
  { label: 'Why Choose Us', href: '#why-choose' },
  { label: 'Our Process', href: '#process' },
  { label: 'Patient Reviews', href: '#reviews' },
  { label: 'FAQs', href: '#faq' },
  { label: 'Contact Us', href: '#contact' },
];

export interface TreatmentCardItem {
  id: string;
  title: string;
  shortDescription: string;
  detailedNote: string;
  consultationFocus: string[];
  image: string;
  imageAlt: string;
}

export const TREATMENT_CARDS: TreatmentCardItem[] = [
  {
    id: 'root-canal',
    title: 'Root Canal Treatment',
    shortDescription:
      'Focused dental care aimed at addressing inner tooth discomfort and preserving natural teeth where appropriate.',
    detailedNote:
      'Proposed dental care category. During your consultation, DR SK IMRAN evaluates your tooth symptoms and discusses whether root canal care or another option suits your dental condition.',
    consultationFocus: [
      'Assessment of persistent toothache or deep sensitivity',
      'Discussion of tooth preservation options after examination',
      'Clear guidance on comfort and follow-up oral hygiene',
    ],
    image: IMAGES.rootCanalCare,
    imageAlt: 'Dental treatment room prepared for root canal consultation',
  },
  {
    id: 'dental-fillings',
    title: 'Dental Fillings',
    shortDescription:
      'Restorative attention for cavities and minor tooth wear to help protect tooth structure and daily chewing comfort.',
    detailedNote:
      'Proposed dental care category. Cavities and small areas of enamel wear are examined individually to determine suitable restorative care.',
    consultationFocus: [
      'Evaluation of tooth decay and enamel cavities',
      'Support for restoring tooth shape and chewing comfort',
      'Advice on preventing future cavity progression',
    ],
    image: IMAGES.examinationProcess,
    imageAlt: 'Dentist explaining tooth restoration and dental filling plan',
  },
  {
    id: 'teeth-cleaning',
    title: 'Teeth Cleaning and Scaling',
    shortDescription:
      'Supportive hygiene care to address plaque and tartar buildup around the teeth and gumline.',
    detailedNote:
      'Proposed dental care category. Professional cleaning guidance helps manage surface deposits and maintain healthier gums alongside daily brushing.',
    consultationFocus: [
      'Assessment of plaque and tartar accumulation',
      'Supportive care for fresh breath and gum hygiene',
      'Practical daily brushing and flossing recommendations',
    ],
    image: IMAGES.teethCleaning,
    imageAlt: 'Patient receiving a gentle teeth cleaning and scaling checkup',
  },
  {
    id: 'general-consultation',
    title: 'General Dental Consultation',
    shortDescription:
      'Comprehensive oral checkup to review teeth, gums, and everyday dental concerns in a calm setting.',
    detailedNote:
      'Proposed dental care category. A general consultation gives you dedicated time to share symptoms, ask questions, and understand your overall oral health.',
    consultationFocus: [
      'Routine checkup of teeth and visible gum health',
      'Clear discussion of any current dental discomfort',
      'Step-by-step guidance tailored to your needs',
    ],
    image: IMAGES.heroConsultation,
    imageAlt: 'Dentist consulting attentively with a patient in a bright clinic',
  },
  {
    id: 'toothache-sensitivity',
    title: 'Toothache and Sensitivity Consultation',
    shortDescription:
      'Attentive evaluation for sudden pain, throbbing discomfort, or sensitivity to hot and cold foods.',
    detailedNote:
      'Proposed dental care category. Identifying why sensitivity or pain occurs helps determine appropriate, comfortable next steps for relief and care.',
    consultationFocus: [
      'Review of triggers such as hot, cold, or sweet foods',
      'Examination of enamel wear, cavities, or gum recession',
      'Individualized guidance on managing sensitivity',
    ],
    image: IMAGES.clinicInterior,
    imageAlt: 'Clean dental consultation room for toothache evaluation',
  },
  {
    id: 'preventive-care',
    title: 'Preventive Dental Care',
    shortDescription:
      'Proactive guidance and routine checkups designed to help maintain strong teeth and lasting oral hygiene.',
    detailedNote:
      'Proposed dental care category. Preventive habits and timely dental checkups help identify small concerns before they become uncomfortable.',
    consultationFocus: [
      'Early checkups to spot developing oral concerns',
      'Practical daily oral hygiene and dietary habits',
      'Support for maintaining a clean, confident smile',
    ],
    image: IMAGES.smileIllustrative,
    imageAlt: 'Healthy natural smile representing preventive dental care',
  },
];

export interface WhyChooseFeature {
  id: string;
  title: string;
  description: string;
  iconName: 'user-check' | 'heart-handshake' | 'sparkles' | 'clipboard-list' | 'message-circle' | 'shield-check';
}

export const WHY_CHOOSE_FEATURES: WhyChooseFeature[] = [
  {
    id: 'patient-focused',
    title: 'Patient-Focused Consultation',
    description:
      'Every visit begins by listening carefully to your dental concerns, symptoms, and comfort preferences.',
    iconName: 'user-check',
  },
  {
    id: 'comfortable-care',
    title: 'Comfortable Dental Care',
    description:
      'Calm, considerate attention designed to help patients feel at ease throughout their dental visit.',
    iconName: 'heart-handshake',
  },
  {
    id: 'oral-hygiene',
    title: 'Attention to Oral Hygiene',
    description:
      'Thoughtful emphasis on clean clinical habits and practical everyday oral hygiene practices.',
    iconName: 'sparkles',
  },
  {
    id: 'individual-guidance',
    title: 'Individual Treatment Guidance',
    description:
      'Clear explanations of your examination findings so you understand suitable care options for your teeth.',
    iconName: 'clipboard-list',
  },
  {
    id: 'friendly-communication',
    title: 'Friendly Patient Communication',
    description:
      'Open, approachable conversations in plain language so every question is answered without rush.',
    iconName: 'message-circle',
  },
  {
    id: 'dental-health-focus',
    title: 'Focus on Dental Health',
    description:
      'Consistent dedication to helping you care for your teeth, gums, and long-term oral wellbeing.',
    iconName: 'shield-check',
  },
];

export interface DentalProblemItem {
  id: string;
  title: string;
  explanation: string;
  symptoms: string[];
  variant: 'decay' | 'sensitivity' | 'gum' | 'broken' | 'plaque' | 'hygiene';
}

export const DENTAL_PROBLEMS: DentalProblemItem[] = [
  {
    id: 'tooth-decay',
    title: 'Tooth Decay and Cavities',
    explanation:
      'Acid produced by oral bacteria gradually weakens tooth enamel, forming small pits or cavities that worsen if left unaddressed.',
    symptoms: ['Dark spots or visible pits on a tooth', 'Pain when biting down', 'Sensitivity to sweets'],
    variant: 'decay',
  },
  {
    id: 'toothache-sensitivity',
    title: 'Toothache and Sensitivity',
    explanation:
      'Exposed dentin, worn enamel, or deep decay can irritate nerves inside the tooth and trigger sharp discomfort.',
    symptoms: ['Sharp twinges with hot or cold drinks', 'Lingering dull ache', 'Discomfort while chewing'],
    variant: 'sensitivity',
  },
  {
    id: 'gum-problems',
    title: 'Gum Problems',
    explanation:
      'Irritation along the gumline often begins gently and can affect gum comfort and tooth support over time.',
    symptoms: ['Redness or swelling along gums', 'Bleeding when brushing', 'Tenderness near teeth'],
    variant: 'gum',
  },
  {
    id: 'broken-teeth',
    title: 'Broken or Damaged Teeth',
    explanation:
      'Chips, cracks, or worn edges can happen from biting hard foods or accidental impact, leaving inner tooth layers vulnerable.',
    symptoms: ['Rough or sharp tooth edges', 'Sudden pain on pressure', 'Visible chip or fracture line'],
    variant: 'broken',
  },
  {
    id: 'plaque-tartar',
    title: 'Plaque and Tartar Buildup',
    explanation:
      'Soft plaque film hardens into tartar along teeth and gums when not thoroughly cleaned, making daily brushing harder.',
    symptoms: ['Yellowish or chalky deposits near gums', 'Rough feeling behind lower teeth', 'Persistent bad breath'],
    variant: 'plaque',
  },
  {
    id: 'oral-hygiene',
    title: 'Oral Hygiene Problems',
    explanation:
      'Irregular brushing, missed flossing, or neglected checkups allow everyday food debris and bacteria to accumulate.',
    symptoms: ['Stale taste or bad breath', 'Coated tongue', 'Recurring gum irritation'],
    variant: 'hygiene',
  },
];

export interface ProcessStepItem {
  stepNumber: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const PROCESS_STEPS: ProcessStepItem[] = [
  {
    stepNumber: '01',
    title: 'Initial Consultation',
    description:
      "Understand the patient's dental concerns, symptoms, and treatment requirements.",
    image: IMAGES.heroConsultation,
    imageAlt: 'Step 1 initial dental consultation with patient',
  },
  {
    stepNumber: '02',
    title: 'Dental Examination',
    description:
      "Evaluate the patient's dental condition and identify areas requiring attention.",
    image: IMAGES.teethCleaning,
    imageAlt: 'Step 2 careful dental examination',
  },
  {
    stepNumber: '03',
    title: 'Treatment Planning',
    description:
      'Discuss appropriate treatment options based on the examination.',
    image: IMAGES.examinationProcess,
    imageAlt: 'Step 3 clear treatment planning discussion',
  },
  {
    stepNumber: '04',
    title: 'Treatment and Follow-Up',
    description:
      'Proceed with the agreed treatment and provide suitable oral hygiene guidance.',
    image: IMAGES.rootCanalCare,
    imageAlt: 'Step 4 dental care and follow-up guidance',
  },
];

export const SMILE_BENEFITS: string[] = [
  'Improved oral hygiene.',
  'Better dental health awareness.',
  'Care for damaged teeth.',
  'Maintaining a healthy-looking smile.',
];

export interface CareAreaItem {
  id: string;
  title: string;
  caption: string;
  image: string;
  imageAlt: string;
}

export const DENTAL_CARE_AREAS: CareAreaItem[] = [
  {
    id: 'area-general',
    title: 'General Dental Care',
    caption: 'Routine oral checkups and attentive dental guidance',
    image: IMAGES.heroConsultation,
    imageAlt: 'General dental care consultation',
  },
  {
    id: 'area-root-canal',
    title: 'Root Canal Treatment',
    caption: 'Care focused on relieving deep tooth discomfort',
    image: IMAGES.rootCanalCare,
    imageAlt: 'Root canal treatment care area',
  },
  {
    id: 'area-fillings',
    title: 'Dental Fillings',
    caption: 'Supportive restorative attention for cavities',
    image: IMAGES.examinationProcess,
    imageAlt: 'Dental fillings planning and consultation',
  },
  {
    id: 'area-cleaning',
    title: 'Teeth Cleaning',
    caption: 'Removing surface plaque and promoting gum cleanliness',
    image: IMAGES.teethCleaning,
    imageAlt: 'Teeth cleaning and oral hygiene care',
  },
  {
    id: 'area-preventive',
    title: 'Preventive Oral Care',
    caption: 'Everyday habits and checkups for lasting dental health',
    image: IMAGES.smileIllustrative,
    imageAlt: 'Preventive oral care healthy smile',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Why is regular dental check-up important?',
    answer:
      'Regular dental check-ups allow early signs of cavities, gum irritation, or enamel wear to be noticed before discomfort becomes severe. Routine visits also support consistent oral hygiene guidance tailored to your teeth.',
  },
  {
    id: 'faq-2',
    question: 'What causes tooth decay?',
    answer:
      'Tooth decay typically develops when bacteria in dental plaque feed on sugars and starches from food, producing acids that gradually weaken the outer tooth enamel over time.',
  },
  {
    id: 'faq-3',
    question: 'What is a root canal treatment?',
    answer:
      'A root canal treatment is a dental procedure aimed at cleaning inflamed or infected tissue inside a tooth, helping relieve deep toothache and preserve the natural tooth structure when suitable.',
  },
  {
    id: 'faq-4',
    question: 'Is dental filling necessary for cavities?',
    answer:
      'When decay creates a cavity in tooth enamel, a dental filling helps restore the damaged area and protect the inner layers of the tooth from further decay. A dentist examines each tooth to advise what care is needed.',
  },
  {
    id: 'faq-5',
    question: 'Why is professional teeth cleaning important?',
    answer:
      'Even with regular brushing, plaque can harden into tartar in hard-to-reach areas along the gumline. Professional cleaning helps remove stubborn buildup and supports healthier gums.',
  },
  {
    id: 'faq-6',
    question: 'What should I do if I have persistent tooth pain?',
    answer:
      'If tooth pain persists, avoid chewing on the painful side, rinse gently with lukewarm water, and schedule a dental consultation promptly so the underlying cause can be properly examined.',
  },
  {
    id: 'faq-7',
    question: 'How can I maintain good oral hygiene?',
    answer:
      'Brush twice daily with a soft-bristled toothbrush, clean between teeth regularly, limit frequent sugary snacks, drink plenty of water, and visit a dentist for periodic check-ups.',
  },
  {
    id: 'faq-8',
    question: 'How can I contact DR SK IMRAN?',
    answer:
      'You can call DR SK IMRAN directly at 098313 42142 or send an appointment request via WhatsApp using the Contact and Appointment sections on this page.',
  },
  {
    id: 'faq-9',
    question: 'Where is the clinic located?',
    answer:
      'The clinic is located at A1-15/1, Karbala Link Road, New Santoshpur, Santoshpur, Kolkata, West Bengal 700099, India (Google Maps Plus Code: F9WX+VW Kolkata, West Bengal).',
  },
  {
    id: 'faq-10',
    question: 'How can I request an appointment?',
    answer:
      'Use the appointment request form on this page to enter your contact details, preferred date, preferred time, and dental concern. Submitting generates a prefilled WhatsApp message to send your request directly to 098313 42142.',
  },
];

export const FOOTER_QUICK_LINKS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Dental Treatments', href: '#treatments' },
  { label: 'Why Choose Us', href: '#why-choose' },
  { label: 'Appointment', href: '#appointment' },
  { label: 'FAQs', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];
