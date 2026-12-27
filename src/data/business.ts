export const BUSINESS_INFO = {
  brandWordmark: 'SUCA EXCLUSIVE',
  fullName: 'SUCA EXCLUSIVE UNISEX SALON & LAUNDRY SERVICES',
  shortName: 'Suca Exclusive',
  address: '331 Nnebisi Road, Umuagu, Asaba, Delta State, Nigeria.',
  mapQuery: '331 Nnebisi Road, Umuagu, Asaba, Delta State, Nigeria',
  phoneDisplay: '+234 905 079 8590',
  phoneHref: 'tel:+2349050798590',
  whatsappBaseUrl: 'https://wa.me/2349050798590',
  defaultWhatsAppMessage:
    'Hello Suca Exclusive! I visited your website and would like to make an enquiry about your services. Please assist me.',
} as const;

export function buildWhatsAppUrl(customMessage?: string): string {
  const text = customMessage ?? BUSINESS_INFO.defaultWhatsAppMessage;
  return `${BUSINESS_INFO.whatsappBaseUrl}?text=${encodeURIComponent(text)}`;
}

export const IMAGES = {
  heroSalon: '/src/assets/images/hero_salon_interior_1798387050163.jpg',
  hairStyling: '/src/assets/images/editorial_hair_styling_1798387050961.jpg',
  haircutGrooming: '/src/assets/images/editorial_haircut_grooming_1798387052458.jpg',
  hairTreatment: '/src/assets/images/editorial_hair_treatment_1798387051529.jpg',
  laundryWashing: '/src/assets/images/editorial_laundry_washing_1798387052256.jpg',
  garmentIroning: '/src/assets/images/editorial_garment_ironing_1798387052905.jpg',
} as const;

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
] as const;

export interface ServiceItem {
  id: string;
  category: 'hair' | 'laundry';
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  imageClassName?: string;
}

export const HAIR_SERVICES: ServiceItem[] = [
  {
    id: 'hair-styling',
    category: 'hair',
    title: 'Hair Styling',
    description:
      'Refined everyday and occasion styling tailored to complement your natural texture, personal elegance, and schedule.',
    image: IMAGES.hairStyling,
    imageAlt: 'Client seated in a modern luxury salon showcasing sleek contemporary hair styling',
  },
  {
    id: 'haircuts-grooming',
    category: 'hair',
    title: 'Haircuts & Grooming',
    description:
      'Clean, precision cuts and attentive unisex grooming designed for a sharp, polished finish every visit.',
    image: IMAGES.haircutGrooming,
    imageAlt: 'Gentleman receiving a precision haircut and grooming service in a dark leather styling chair',
  },
  {
    id: 'hair-treatment',
    category: 'hair',
    title: 'Hair Treatment',
    description:
      'Restorative scalp and conditioning rituals focused on nourishment, softness, and lasting vitality.',
    image: IMAGES.hairTreatment,
    imageAlt: 'Relaxing hair wash and steam conditioning treatment at a modern salon washbasin',
  },
  {
    id: 'hair-care',
    category: 'hair',
    title: 'Hair Care',
    description:
      'Consistent maintenance and gentle salon care routines dedicated to keeping your hair healthy, manageable, and radiant.',
    image: IMAGES.heroSalon,
    imageAlt: 'Modern unisex salon styling stations lined with warm stone counters and gold-framed mirrors',
    imageClassName: 'object-left',
  },
];

export const LAUNDRY_SERVICES: ServiceItem[] = [
  {
    id: 'washing',
    category: 'laundry',
    title: 'Washing',
    description:
      'Thorough, fabric-conscious washing for everyday wear and household essentials, returned fresh and clean.',
    image: IMAGES.laundryWashing,
    imageAlt: 'Freshly washed and neatly folded white cotton shirts, cream towels, and knitwear',
    imageClassName: 'object-left-bottom',
  },
  {
    id: 'ironing',
    category: 'laundry',
    title: 'Ironing',
    description:
      'Crisp steam pressing and careful finishing that keeps shirts, trousers, and occasion attire looking sharp.',
    image: IMAGES.garmentIroning,
    imageAlt: 'Crisply pressed white dress shirt and tailored charcoal blazer hanging on a brass rail',
    imageClassName: 'object-center',
  },
  {
    id: 'laundry-care',
    category: 'laundry',
    title: 'Laundry Care',
    description:
      'Organized sorting, attentive handling, and neat presentation designed to simplify your weekly routine.',
    image: IMAGES.laundryWashing,
    imageAlt: 'Clean contemporary laundry studio counter with organized fabric care bottles and folded linens',
    imageClassName: 'object-right-top scale-110',
  },
  {
    id: 'garment-care',
    category: 'laundry',
    title: 'Garment Care',
    description:
      'Dedicated attention for delicate pieces and structured outfits so your wardrobe stays fresh and well-kept.',
    image: IMAGES.garmentIroning,
    imageAlt: 'Boutique garment pressing studio with professional steamer and freshly pressed linen',
    imageClassName: 'object-left-bottom scale-110',
  },
];

export interface DifferencePillar {
  number: string;
  title: string;
  description: string;
}

export const WHY_CHOOSE_US: DifferencePillar[] = [
  {
    number: '01',
    title: 'Attention to Detail',
    description:
      'From the precision of every finish in the styling chair to the crisp fold of every pressed garment, care shows in the smallest details.',
  },
  {
    number: '02',
    title: 'Professional Customer Care',
    description:
      'Warm, courteous service that respects your preferences and ensures you feel genuinely welcomed from arrival to departure.',
  },
  {
    number: '03',
    title: 'Comfortable Environment',
    description:
      'A calm, clean, and thoughtfully arranged space designed so every salon appointment and laundry drop-off feels effortless.',
  },
  {
    number: '04',
    title: 'Convenient Location',
    description:
      'Easily accessible along Nnebisi Road in Umuagu, Asaba—fitting smoothly into your workdays, weekends, and errands.',
  },
  {
    number: '05',
    title: 'Beauty & Laundry Solutions in One Destination',
    description:
      'Save valuable time by taking care of your personal grooming and garment care under one reliable roof.',
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  category: 'salon' | 'laundry';
  categoryLabel: string;
  caption: string;
  image: string;
  alt: string;
  spanClass: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'modern-salon-interior',
    title: 'Modern Salon Interior',
    category: 'salon',
    categoryLabel: 'Salon Studio',
    caption: 'Warm architectural lines, arched champagne-gold mirrors, and comfortable styling stations.',
    image: IMAGES.heroSalon,
    alt: 'Full interior view of a sleek modern unisex hair salon with arched gold mirrors and leather chairs',
    spanClass: 'md:col-span-7 md:row-span-2',
  },
  {
    id: 'contemporary-hairstyling',
    title: 'Polished Hair Styling',
    category: 'salon',
    categoryLabel: 'Hair & Beauty',
    caption: 'Clean, radiant hairstyles crafted with balance, shine, and lasting poise.',
    image: IMAGES.hairStyling,
    alt: 'Woman seated in a refined salon displaying neat braided updo styling',
    spanClass: 'md:col-span-5',
  },
  {
    id: 'precision-grooming',
    title: 'Precision Haircuts & Grooming',
    category: 'salon',
    categoryLabel: 'Unisex Grooming',
    caption: 'Tailored cuts and sharp grooming delivered in a relaxed, attentive atmosphere.',
    image: IMAGES.haircutGrooming,
    alt: 'Stylist completing a clean precision fade haircut on a gentleman in a luxury salon',
    spanClass: 'md:col-span-5',
  },
  {
    id: 'wash-and-treatment',
    title: 'Wash & Conditioning Ritual',
    category: 'salon',
    categoryLabel: 'Hair Treatment',
    caption: 'Soothing hair washing and restorative scalp care in a tranquil wash lounge.',
    image: IMAGES.hairTreatment,
    alt: 'Relaxing hair wash and warm steam conditioning ritual at a salon washbasin',
    spanClass: 'md:col-span-4',
  },
  {
    id: 'fresh-laundry-presentation',
    title: 'Crisp Folded Presentation',
    category: 'laundry',
    categoryLabel: 'Laundry Studio',
    caption: 'Freshly laundered cottons, linens, and knitwear folded with spotless care.',
    image: IMAGES.laundryWashing,
    alt: 'Crisp folded white shirts, cream towels, and charcoal knitwear stacked on a stone counter',
    spanClass: 'md:col-span-4',
  },
  {
    id: 'pressed-garment-care',
    title: 'Steam-Pressed Garment Finish',
    category: 'laundry',
    categoryLabel: 'Garment Care',
    caption: 'Wrinkle-free shirts and structured tailoring prepared to wear with confidence.',
    image: IMAGES.garmentIroning,
    alt: 'Immaculately ironed white shirt and structured dark blazer hanging on a brushed brass rail',
    spanClass: 'md:col-span-4',
  },
];
