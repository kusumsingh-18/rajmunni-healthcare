export interface ServiceItem {
  id: string;
  title: string;
  category: 'Physiotherapy' | 'Naturopathy & Yoga' | 'Chiropractic' | 'Therapy' | 'Wellness' | 'Consultation';
  shortDesc: string;
  fullDesc: string;
  indications: string[];
  goals: string[];
  path: string;
  iconName: string;
}

export interface ProductItem {
  id: string;
  name: string;
  category: 'Juices' | 'Traditional Wellness' | 'Tablets' | 'Capsules' | 'Drops';
  shortDesc: string;
  purpose: string;
  format: string;
  badge?: string;
  guidance: string;
}

export interface EquipmentItem {
  id: string;
  name: string;
  category: string;
  purpose: string;
  description: string;
  fittingNote: string;
  imagePlaceholderText: string;
}

export interface DoctorProfile {
  name: string;
  role: string;
  designation: string;
  initials: string;
  qualifications: string[];
  memberships: string[];
  specialtyFocus: string[];
  bio: string;
  additionalInfo?: string;
}

export const CONTACT_INFO = {
  brandName: 'Rajmunni Healthcare',
  tagline: 'Multispeciality Physiotherapy & Naturopathy Hospital',
  primaryPhone: '8927015850',
  primaryPhoneDisplay: '+91 89270 15850',
  secondaryPhone: '9093676582',
  secondaryPhoneDisplay: '+91 90936 76582',
  chamber3Phone: '9444303332',
  chamber3PhoneDisplay: '+91 94443 03332',
  equipmentPhone1: '8927015850',
  equipmentPhone2: '9126734881',
  equipmentPhoneDisplay: '+91 89270 15850 / +91 91267 34881',
  email: 'rajmunnihealthcare@gmail.com',
  website: 'www.rajmunnihealthcare.in',
  justdialUrl: 'https://jsdl.in/DT-99E2MQIAIIU',
  instagramUrl: 'https://instagram.com/rajmunni_healthcare', // Official Instagram channel (configured handle placeholder)
  facebookUrl: 'https://facebook.com/rajmunnihealthcare',   // Official Facebook page (configured handle placeholder)
  mainAddress: {
    title: 'Main Hospital & Clinic',
    street: 'Shishu Dangi, Post Matigara',
    district: 'District Darjeeling, West Bengal',
    pincode: '734010',
    landmark: 'Matigara, Darjeeling',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Shishu+Dangi+Matigara+Darjeeling+734010'
  },
  chambers: [
    {
      id: 'chamber-1',
      name: 'Chamber I – Munni Singh Sadan',
      address: 'Munni Singh Sadan, Shishudangi, Matigara',
      landmark: 'Near Shishudangi Primary School',
      district: 'Darjeeling, West Bengal',
      pincode: '734010',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Munni+Singh+Sadan+Shishudangi+Matigara'
    },
    {
      id: 'chamber-2',
      name: 'Chamber II – Chunabhati Khaprail',
      address: 'Chunabhati, Khaprail, New Chumta',
      landmark: 'Matigara, Darjeeling',
      district: 'Darjeeling, West Bengal',
      pincode: '734009',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Chunabhati+Khaprail+New+Chumta+Matigara+Darjeeling+734009'
    },
    {
      id: 'chamber-3',
      name: 'Chamber III – Sector 37D, Gurgaon',
      address: 'Sector 37D',
      landmark: 'Gurgaon',
      district: 'Haryana',
      pincode: '',
      phone: '9444303332',
      phoneDisplay: '+91 94443 03332',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Sector+37D+Gurgaon+Haryana'
    }
  ]
};

export const DOCTORS: DoctorProfile[] = [
  {
    name: 'Dr. Karan Singh (PT)',
    role: 'Consultation Physiotherapist',
    designation: 'Senior Consultant – Physiotherapy & Naturopathy',
    initials: 'KS',
    qualifications: [
      'Consultation Physiotherapist',
      'NDY (New Delhi)',
      'BPT (SU)',
      'FWT (Kolkata)',
      'D. ACU (KOL)',
      'DNT (Neuro Therapist)',
      'Yoga: Patanjali'
    ],
    memberships: [
      'Member: PYP.S.WA, Siliguri',
      'Member: I.N.O.',
      'Member: N.B.M.P.A.'
    ],
    specialtyFocus: [
      'Orthopaedic Rehabilitation',
      'Spinal Alignment & Manual Therapy',
      'Acupressure & Naturopathy',
      'Therapeutic Yoga Guidance'
    ],
    bio: 'Dedicated consultation physiotherapist with comprehensive training in physical rehabilitation, naturopathy, and holistic movement science. Dr. Karan Singh combines clinical assessment with personalized treatment plans.'
  },
  {
    name: 'Dr. Sweeti Singh (PT)',
    role: 'Consultation Physiotherapist',
    designation: 'Consultant Physiotherapist',
    initials: 'SS',
    qualifications: [
      'BPT (SMCPT)',
      'MIAP',
      'NBMCH',
      'Consultation Physiotherapist'
    ],
    memberships: [
      'Member of Indian Association of Physiotherapists (MIAP)'
    ],
    specialtyFocus: [
      'Musculoskeletal Rehabilitation',
      'Neurological Rehabilitation Support',
      'Post-Surgical Exercise Therapy',
      'Functional Mobility Training'
    ],
    bio: 'Experienced consultation physiotherapist focused on patient-centered rehabilitation, post-injury functional restoration, and individualized exercise plans to improve daily living and mobility.'
  },
  {
    name: 'A.K. Singh',
    role: 'Consulting Psychologist & Dietician',
    designation: 'Consulting Psychologist & Dietician',
    initials: 'AS',
    qualifications: [
      'M.Sc. (Psy.)',
      'DNHE'
    ],
    memberships: [
      'International Association of Applied Psychology',
      'National Academy of Psychology (India)'
    ],
    specialtyFocus: [
      'Psychological Counseling & Mental Wellness',
      'Dietetics & Clinical Nutrition (DNHE)',
      'Behavioral & Stress Health',
      'Therapeutic Diet & Lifestyle Modification'
    ],
    additionalInfo: 'Ex Counsellor, Moksha Foundation',
    bio: 'Consulting Psychologist & Dietician holding M.Sc. in Psychology and Diploma in Nutrition and Health Education (DNHE). Professional member of the International Association of Applied Psychology and National Academy of Psychology (India). Former Counsellor at Moksha Foundation, offering compassionate clinical counseling and customized dietetic nutrition plans.'
  }
];

export const QUICK_SERVICES = [
  {
    id: 'physio',
    title: 'Physiotherapy',
    desc: 'Structured physical therapy for joint, spinal, and musculoskeletal recovery.',
    path: '/physiotherapy',
    icon: 'Activity'
  },
  {
    id: 'exercise-therapy',
    title: 'Exercise Therapy',
    desc: 'Targeted strengthening, flexibility, and functional movement conditioning.',
    path: '/physiotherapy',
    icon: 'Dumbbell'
  },
  {
    id: 'chiropractic',
    title: 'Chiropractic Services',
    desc: 'Gentle spinal and joint assessment to relieve tension and support posture.',
    path: '/chiropractic',
    icon: 'Bone'
  },
  {
    id: 'cupping',
    title: 'Cupping Therapy',
    desc: 'Traditional vacuum cup therapy for muscle stiffness and localized comfort.',
    path: '/cupping-therapy',
    icon: 'Sparkles'
  },
  {
    id: 'naturopathy',
    title: 'Naturopathy & Yoga',
    desc: 'Herbal therapies, hydrotherapy, mud packs, and guided therapeutic yoga.',
    path: '/naturopathy-yoga',
    icon: 'Leaf'
  },
  {
    id: 'ayurveda',
    title: 'Ayurvedic Medicines',
    desc: 'Authentic botanical juices, herbal formulations, and IMC wellness store.',
    path: '/ayurvedic-store',
    icon: 'Flower2'
  },
  {
    id: 'rehab',
    title: 'Rehabilitation',
    desc: 'Custom post-injury, stroke, and mobility recovery programs.',
    path: '/physiotherapy',
    icon: 'HeartPulse'
  },
  {
    id: 'prosthetics',
    title: 'Prosthetics & Orthotics',
    desc: 'Clinical braces, orthopaedic shoes, walking calipers, and mobility aids.',
    path: '/prosthetics-orthotics',
    icon: 'ShieldCheck'
  }
];

export const FEATURED_TREATMENTS = [
  {
    title: 'Back and Neck Discomfort',
    desc: 'Comprehensive clinical evaluation targeting cervical and lumbar tension, disc stress, and postural stiffness through gentle mobilization and strengthening.',
    category: 'Physiotherapy & Spine'
  },
  {
    title: 'Posture Correction',
    desc: 'Ergonomic alignment programs designed for desk professionals and students experiencing kyphosis, forward head posture, or shoulder fatigue.',
    category: 'Mobility & Ergonomics'
  },
  {
    title: 'Mobility Improvement',
    desc: 'Targeted range-of-motion routines designed to restore fluid joint movement for elderly patients and individuals recovering from prolonged inactivity.',
    category: 'Functional Movement'
  },
  {
    title: 'Muscle Strengthening',
    desc: 'Progressive resistance training to reinforce stabilizing muscle groups, protect vulnerable joints, and prevent repetitive strain injuries.',
    category: 'Rehabilitation'
  },
  {
    title: 'Injury Rehabilitation',
    desc: 'Structured stage-by-stage recovery protocols following sprains, ligament tears, fractures, or tendonitis to safely rebuild strength.',
    category: 'Clinical Recovery'
  },
  {
    title: 'Sports Injury Rehabilitation',
    desc: 'Conditioning and functional rehab for runners, athletes, and active individuals recovering from acute strains and overuse syndromes.',
    category: 'Sports Care'
  },
  {
    title: 'Naturopathy & Lifestyle Guidance',
    desc: 'Holistic lifestyle modifications incorporating natural dietary wisdom, hydrotherapy, and mindful stress-reduction practices.',
    category: 'Holistic Health'
  }
];

export const AYURVEDIC_PRODUCTS: ProductItem[] = [
  {
    id: 'imc-aloe-vera',
    name: 'IMC Aloe Vera Juice',
    category: 'Juices',
    shortDesc: 'Pure aloe barbadensis juice with natural pulp for digestive wellness.',
    purpose: 'Daily digestive support and natural hydration.',
    format: 'Liquid Bottle (500ml / 1000ml)',
    guidance: 'Consume with lukewarm water as guided by healthcare consultant.'
  },
  {
    id: 'imc-giloy',
    name: 'IMC Giloy Juice',
    category: 'Juices',
    shortDesc: 'Formulated from pure Tinospora cordifolia stems.',
    purpose: 'Traditional seasonal vitality and immune wellness support.',
    format: 'Liquid Bottle',
    guidance: 'Take 20-30ml diluted in water morning or evening.'
  },
  {
    id: 'imc-tulsi',
    name: 'IMC Tulsi Juice',
    category: 'Juices',
    shortDesc: 'Blend of holy basil extracts with aromatic therapeutic goodness.',
    purpose: 'Respiratory comfort and general lifestyle wellness.',
    format: 'Liquid Bottle',
    guidance: 'Consult healthcare practitioner for tailored intake recommendations.'
  },
  {
    id: 'imc-amla',
    name: 'IMC Amla Juice',
    category: 'Juices',
    shortDesc: 'Rich natural source of Vitamin C and botanical antioxidants.',
    purpose: 'Digestive vitality, eye wellness, and hair nourishment.',
    format: 'Liquid Bottle',
    guidance: 'Take 25ml diluted with equal parts water on an empty stomach.'
  },
  {
    id: 'imc-shatavari',
    name: 'IMC Shatavari Juice',
    category: 'Juices',
    shortDesc: 'Pure Asparagus racemosus root preparation for hormonal balance.',
    purpose: 'Women’s vitality, nutritional stamina, and natural rejuvenation.',
    format: 'Liquid Bottle',
    guidance: 'Use under appropriate practitioner advice.'
  },
  {
    id: 'imc-chyawanprash',
    name: 'IMC Chyawanprash',
    category: 'Traditional Wellness',
    shortDesc: 'Classic Ayurvedic Rasayana formulation with amla, pure herbs, and spices.',
    purpose: 'Daily stamina, physical vigor, and seasonal resistance.',
    format: 'Herbal Paste Jar (500g / 1kg)',
    guidance: '1-2 teaspoons daily with warm milk or water.'
  },
  {
    id: 'imc-brahmi',
    name: 'IMC Brahmi Tablets',
    category: 'Tablets',
    shortDesc: 'Concentrated Bacopa monnieri herb for cognitive wellness.',
    purpose: 'Mental calm, focus support, and everyday stress resilience.',
    format: '60 Tablets Pack',
    guidance: '1 tablet twice daily after meals or as advised.'
  },
  {
    id: 'imc-rasayan',
    name: 'IMC Rasayan Tablets',
    category: 'Tablets',
    shortDesc: 'Synergistic herbal compound for cellular revitalization and vitality.',
    purpose: 'General restorative health and endurance support.',
    format: '60 Tablets Pack',
    guidance: 'As directed by your Ayurvedic consultant.'
  },
  {
    id: 'imc-arthocare',
    name: 'IMC Arthocare Tablets',
    category: 'Tablets',
    shortDesc: 'Herbal blend targeted towards joint comfort, cartilage health, and mobility.',
    purpose: 'Nutritional support for joint ease and flexibility.',
    format: '60 Tablets Pack',
    guidance: 'Take after meals with lukewarm water.'
  },
  {
    id: 'imc-diabecare',
    name: 'IMC Diabecare Capsules',
    category: 'Capsules',
    shortDesc: 'Formulated with Gymnema sylvestre, Karela, and Jamun seed extracts.',
    purpose: 'Support for healthy metabolic and carbohydrate processing.',
    format: '30 / 60 Capsules Pack',
    guidance: 'To be taken under professional guidance alongside regular diet.'
  },
  {
    id: 'imc-cardiocare',
    name: 'IMC CardioCare Capsules',
    category: 'Capsules',
    shortDesc: 'Arjuna and botanical heart-nourishing herbal combination.',
    purpose: 'Cardiovascular wellness and circulatory vigor support.',
    format: '60 Capsules Pack',
    guidance: 'Consult healthcare professional before commencing.'
  },
  {
    id: 'imc-skincare',
    name: 'IMC Skin Care Tablets',
    category: 'Tablets',
    shortDesc: 'Blood purifying botanicals including neem, manjistha, and khadir.',
    purpose: 'Natural radiant skin and internal toxin balance support.',
    format: '60 Tablets Pack',
    guidance: '1 tablet twice daily with water.'
  },
  {
    id: 'imc-weightcare',
    name: 'IMC Weight Care Tablets',
    category: 'Tablets',
    shortDesc: 'Metabolism supportive botanicals with garcinia and guggul.',
    purpose: 'Complements healthy diet and physical exercise for body composition goals.',
    format: '60 Tablets Pack',
    guidance: 'To be paired with structured lifestyle and active movement.'
  },
  {
    id: 'imc-livjee',
    name: 'IMC Liv.Jee Drops',
    category: 'Drops',
    shortDesc: 'Concentrated herbal liquid extract for liver function support.',
    purpose: 'Hepatic vitality, appetite balance, and digestive comfort.',
    format: '30ml Dropper Bottle',
    guidance: 'Add drops to a glass of water as directed.'
  }
];

export const PROSTHETICS_EQUIPMENT: EquipmentItem[] = [
  {
    id: 'orthopaedic-shoes',
    name: 'Orthopaedic Shoes',
    category: 'Footwear & Gait Support',
    purpose: 'Even pressure distribution, arch support, and diabetic foot protection.',
    description: 'Custom-molded and semi-custom orthopaedic footwear designed to alleviate plantar fasciitis, diabetic ulcers, flat feet, and unequal limb discrepancies.',
    fittingNote: 'Individual foot scanning and in-person measurement required for optimal fit.',
    imagePlaceholderText: 'Orthopaedic Therapeutic Footwear'
  },
  {
    id: 'orthotic-braces',
    name: 'Orthotic Braces',
    category: 'Joint Stabilization',
    purpose: 'Stabilizing weak joints, preventing hyperextension, and aiding recovery.',
    description: 'Ankle-foot orthoses (AFO), knee braces, and wrist splints engineered with lightweight medical polymers and breathable padding.',
    fittingNote: 'Professional assessment by our orthotist determines prescription and hinge tension.',
    imagePlaceholderText: 'Customized Joint Orthosis'
  },
  {
    id: 'spinal-braces',
    name: 'Spinal Braces',
    category: 'Spine & Posture Support',
    purpose: 'Restricting harmful spinal motion, supporting vertebrae post-fracture or surgery.',
    description: 'Lumbosacral supports (LSO), thoracic-lumbar orthoses (TLSO), and Taylor braces configured to stabilize spinal curvatures and acute back trauma.',
    fittingNote: 'Fitted strictly under medical supervision to maintain correct thoracic-lumbar alignment.',
    imagePlaceholderText: 'Spinal Stabilization Orthosis'
  },
  {
    id: 'standing-frames',
    name: 'Standing Frames',
    category: 'Rehabilitation & Weight Bearing',
    purpose: 'Assisting non-ambulatory patients with therapeutic passive standing.',
    description: 'Robust clinical standing frames providing supported upright posture to enhance bone density, cardiovascular tone, and bowel/bladder motility.',
    fittingNote: 'Sized to patient height and torso measurements with lockable safety harnesses.',
    imagePlaceholderText: 'Clinical Standing Support Frame'
  },
  {
    id: 'walking-braces',
    name: 'Walking Braces',
    category: 'Ambulatory Mobility Aids',
    purpose: 'Facilitating safe gait and foot clearance during walking rehabilitation.',
    description: 'Dynamic walking braces with articulating joints and ground reaction features that assist patients experiencing foot drop or hemiplegia.',
    fittingNote: 'Requires functional gait analysis and footwear adaptation.',
    imagePlaceholderText: 'Dynamic Walking Brace System'
  },
  {
    id: 'standing-braces',
    name: 'Standing Braces',
    category: 'Lower Extremity Orthoses',
    purpose: 'Preventing knee flexion collapse and assisting upright lower limb stability.',
    description: 'Knee-Ankle-Foot Orthoses (KAFO) designed with drop-lock or ring-lock knee joints for individuals with lower-limb muscular weakness.',
    fittingNote: 'Custom fabricated based on leg cast measurements and clinical joint mobility.',
    imagePlaceholderText: 'Rigid Lower Limb Standing Orthosis'
  },
  {
    id: 'prosthetic-limbs',
    name: 'Prosthetic Limbs',
    category: 'Prosthetics & Restoration',
    purpose: 'Replacing absent upper or lower limbs to restore functional independence.',
    description: 'Transtibial (below-knee), transfemoral (above-knee), and upper limb modular prosthetics featuring custom sockets, carbon-fiber feet, and suspension systems.',
    fittingNote: 'Involves stump conditioning, precision casting, trial socket alignment, and gait training.',
    imagePlaceholderText: 'Modular Lower/Upper Prosthetic System'
  },
  {
    id: 'leg-calipers',
    name: 'Leg Calipers',
    category: 'Orthotic Calipers',
    purpose: 'Structural weight transmission and contracture management for polio and paralysis.',
    description: 'Durable metal and composite leg calipers offering reliable locked support for polio-affected limbs, severe deformities, or neuropathic instability.',
    fittingNote: 'Custom measured and padded to prevent pressure sores over bony prominences.',
    imagePlaceholderText: 'Reinforced Bilateral Leg Calipers'
  }
];

export const ALL_SERVICES_LIST = [
  { name: 'Physiotherapy', category: 'Rehabilitation', path: '/physiotherapy', desc: 'Expert physical assessment and manual therapeutic interventions for joint and muscular restoration.' },
  { name: 'Exercise Therapy', category: 'Rehabilitation', path: '/physiotherapy', desc: 'Structured active and passive movement regimens designed to build functional resilience.' },
  { name: 'Pain Management', category: 'Physiotherapy', path: '/physiotherapy', desc: 'Modalities including electrotherapy, heat/cold protocols, and mobilization for musculoskeletal discomfort.' },
  { name: 'Posture Correction', category: 'Ergonomics', path: '/physiotherapy', desc: 'Ergonomic coaching, core stabilization, and spinal re-education for postural strain.' },
  { name: 'Mobility Improvement', category: 'Functional', path: '/physiotherapy', desc: 'Joint mobilization and gait retraining for seniors and recovering patients.' },
  { name: 'Muscle Strengthening', category: 'Rehabilitation', path: '/physiotherapy', desc: 'Targeted progressive overload protocols to protect joints and rebuild atrophied muscle groups.' },
  { name: 'Injury Rehabilitation', category: 'Clinical Recovery', path: '/physiotherapy', desc: 'Phased recovery from acute sprains, ligament tears, and post-fracture stiffness.' },
  { name: 'Sports Injury Treatment', category: 'Sports', path: '/physiotherapy', desc: 'Comprehensive athletic rehabilitation, conditioning, and safe return-to-sport guidance.' },
  { name: 'Neurological Rehabilitation', category: 'Neurology', path: '/physiotherapy', desc: 'Neuro-rehabilitation support for stroke recovery, hemiplegia, Parkinsonism, and nerve trauma.' },
  { name: 'Naturopathy', category: 'Natural Healing', path: '/naturopathy-yoga', desc: 'Holistic healing utilizing diet, water, sun, earth, and botanical modalities to foster self-healing.' },
  { name: 'Yoga & Yoga Therapy', category: 'Mind-Body', path: '/naturopathy-yoga', desc: 'Therapeutic asanas, pranayama breathing, and restorative alignment under Patanjali yoga principles.' },
  { name: 'Weight Management', category: 'Lifestyle', path: '/naturopathy-yoga', desc: 'Supervised wellness programs integrating natural nutrition, exercise, and metabolic balance.' },
  { name: 'Detoxification Therapy', category: 'Natural Healing', path: '/naturopathy-yoga', desc: 'Gentle naturopathic cleansing protocols including herbal steams, packs, and dietary resets.' },
  { name: 'Lifestyle Modification', category: 'Preventive Health', path: '/naturopathy-yoga', desc: 'Practical circadian routines, stress balance, and sleep hygiene coaching.' },
  { name: 'Personalized Treatment Plans', category: 'Consultation', path: '/contact', desc: 'Tailored roadmaps crafted by our consultation physiotherapists and naturopaths.' },
  { name: 'Chiropractic Services', category: 'Spine & Joints', path: '/chiropractic', desc: 'Clinical spinal alignment and joint mobilization assessments to relieve nerve impingement and discomfort.' },
  { name: 'Cupping Therapy', category: 'Therapy', path: '/cupping-therapy', desc: 'Sanitized glass cup vacuum therapy for localized muscle stiffness, blood flow, and myofascial tension.' },
  { name: 'Acupressure', category: 'Holistic', path: '/naturopathy-yoga', desc: 'Targeted pressure point stimulation based on traditional meridian mapping to promote relaxation.' },
  { name: 'Ayurvedic Medicines', category: 'Pharmacy & Wellness', path: '/ayurvedic-store', desc: 'Authentic botanical juices, tablets, drops, and traditional Rasayana formulations.' },
  { name: 'Dietitian & Nutrition Consultations', category: 'Clinical Nutrition', path: '/doctors', desc: 'Personalized clinical diet and therapeutic nutrition plans by A.K. Singh (DNHE).' },
  { name: 'Psychologist Consultations & Counseling', category: 'Mental Wellness', path: '/doctors', desc: 'Behavioral wellness and stress counseling by A.K. Singh (M.Sc. Psy., Ex Counsellor Moksha Foundation).' },
  { name: 'Blood Collection', category: 'Diagnostic Support', path: '/contact', desc: 'Hygienic clinic and home-visit blood sample collection also available by prior appointment.' }
];

export const NATUROPATHY_SERVICES = [
  { id: '1', title: 'Diet & Nutrition Therapy', desc: 'Nutrient-rich, unrefined diets emphasizing natural seasonal fruits, raw juices, and whole grains to support metabolic vitality.' },
  { id: '2', title: 'Hydrotherapy', desc: 'Controlled water temperature applications such as spinal sprays, hip baths, and foot baths to stimulate peripheral circulation.' },
  { id: '3', title: 'Mud Therapy', desc: 'Purified mineral-rich therapeutic earth packs applied over the abdomen and eyes to dissipate deep heat and soothe tissue.' },
  { id: '4', title: 'Herbal Treatment', desc: 'Carefully prepared botanical infusions, decoctions, and poultices to encourage the body’s innate healing capacity.' },
  { id: '5', title: 'Lifestyle & Wellness Guidance', desc: 'Holistic circadian rhythm optimization, restorative sleep habits, and stress awareness.' },
  { id: '6', title: 'Stress Management', desc: 'Pranayama breathing techniques, guided progressive muscle relaxation, and somatic mindfulness.' },
  { id: '7', title: 'Supervised Wellness Programs', desc: 'Structured multi-day wellness retreats focused on natural lifestyle restoration and mindful nourishment.' },
  { id: '8', title: 'Yoga Therapy', desc: 'Personalized yoga postures (asanas) formulated specifically for joint mobility, spinal health, and breath balance.' },
  { id: '9', title: 'Steam Bath', desc: 'Warm herbal steam chambers to facilitate skin pore dilation, soothe muscular stiffness, and induce physical relaxation.' },
  { id: '10', title: 'Herbal Therapy', desc: 'External botanical compresses and natural herbal poultices prepared fresh for localized inflammation.' },
  { id: '11', title: 'Colon Cleanse Enquiries', desc: 'Gentle, warm-water naturopathic gastrointestinal hygiene enquiries conducted with strict clinical sanitation.' },
  { id: '12', title: 'Color Therapy', desc: 'Chromotherapy concepts utilizing focused natural light spectrums to encourage serene biological equilibrium.' },
  { id: '13', title: 'Acupressure', desc: 'Clinical digital pressure applied to specific meridian points to alleviate localized muscular tightness.' },
  { id: '14', title: 'Weight Management', desc: 'Safe, sustainable weight modulation programs integrating naturopathic diets, active movement, and habit changes.' },
  { id: '15', title: 'Lifestyle Modification', desc: 'Comprehensive behavior re-engineering to replace sedentary patterns with active, resilient daily routines.' }
];
