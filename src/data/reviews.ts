import { allPackages } from './packages';

export interface Review {
  id: string;
  name: string;
  location: string;
  rating: number;
  comment: string;
  tour: string;
  date: string;
  avatar?: string;
}

export const reviews: Review[] = [
  {
    id: '1',
    name: 'Ramesh Kumar',
    location: 'Kurnool',
    rating: 5,
    comment: 'Excellent service! We booked the Kerala tour and everything was perfectly arranged. The hotels were great and the driver was very professional.',
    tour: 'Kerala Tour',
    date: '2024-01-15'
  },
  {
    id: '2',
    name: 'Priya Sharma',
    location: 'Hyderabad',
    rating: 5,
    comment: 'Our Dubai trip was amazing! Virat Sai Holidays took care of everything from visa to accommodation. Highly recommended!',
    tour: 'Dubai Tour',
    date: '2024-02-10'
  },
  {
    id: '3',
    name: 'Venkat Reddy',
    location: 'Anantapur',
    rating: 4,
    comment: 'Great experience with the Kashmir tour. The arrangements were good and the tour guide was knowledgeable.',
    tour: 'Kashmir Tour',
    date: '2024-01-20'
  },
  {
    id: '4',
    name: 'Lakshmi Devi',
    location: 'Tirupati',
    rating: 5,
    comment: 'Booked Thailand tour for our family. Everything was well organized. Special thanks to the team for the excellent support.',
    tour: 'Thailand Tour',
    date: '2024-03-05'
  },
  {
    id: '5',
    name: 'Suresh Babu',
    location: 'Bangalore',
    rating: 5,
    comment: 'The Europe tour exceeded all expectations. Professional service, great hotels, and memorable experiences.',
    tour: 'Europe Tour',
    date: '2024-02-28'
  },
  {
    id: '6',
    name: 'Anjali Patel',
    location: 'Vijayawada',
    rating: 4,
    comment: 'Very satisfied with the Singapore package. Good value for money and excellent customer support.',
    tour: 'Singapore Tour',
    date: '2024-01-25'
  },
  {
    id: '7',
    name: 'Krishna Murthy',
    location: 'Guntur',
    rating: 5,
    comment: 'Our Varanasi pilgrimage was beautifully organized. The guide was very knowledgeable about all the temples.',
    tour: 'Varanasi Tour',
    date: '2024-03-15'
  },
  {
    id: '8',
    name: 'Swapna Reddy',
    location: 'Kurnool',
    rating: 5,
    comment: 'Maldives trip was a dream come true! Perfect honeymoon destination. Thank you Virat Sai Holidays!',
    tour: 'Maldives Tour',
    date: '2024-04-01'
  }
];

/**
 * Honest, verifiable stats only. Rating/review count are the public
 * JustDial figures for Virat Sai Holidays, Vidya Nagar, Kurnool
 * (checked Dec 2026: 4.7 rating, 24 ratings; established 2016).
 * Package/place counts are derived from the catalogue on this site.
 */
export const justDialUrl =
  'https://www.justdial.com/Kurnool/Virat-Sai-Holidays-Lakshmi-Nagar-Near-Christian-Assemble-Church-Vidya-Nagar/9999P8518-8518-220404185516-H6P9_BZDET';

export const stats = {
  /** JustDial rating (Dec 2026). */
  rating: '4.7',
  /** JustDial ratings count, shown as 24+. */
  reviewCount: '24+',
  /** Established 2016 on JustDial. */
  yearsExperience: '10+',
  sinceYear: '2016',
  packages: String(allPackages.length),
  placesCovered: String(
    new Set(allPackages.flatMap((pkg) => pkg.places)).size
  ),
};

export const services = [
  {
    id: 'flight-booking',
    title: 'Flight Ticket Booking',
    description: 'Domestic and international flight bookings at competitive prices with instant confirmation.',
    icon: 'Plane',
    features: ['All major airlines', 'Best price guarantee', '24/7 support', 'Easy cancellation']
  },
  {
    id: 'passport',
    title: 'Passport Application Assistance',
    description: 'Complete assistance with passport application, renewal, and documentation.',
    icon: 'FileText',
    features: ['New passport', 'Renewal', 'Tatkal service', 'Document verification']
  },
  {
    id: 'travel-insurance',
    title: 'Travel Insurance',
    description: 'Comprehensive travel insurance coverage for all your trips worldwide.',
    icon: 'Shield',
    features: ['Trip cancellation', 'Medical emergencies', 'Baggage loss', '24/7 assistance']
  },
  {
    id: 'domestic-tours',
    title: 'Domestic Tour Packages',
    description: 'Curated tour packages covering the best destinations across India.',
    icon: 'Map',
    features: ['Customizable itineraries', 'Best hotels', 'Local guides', 'All inclusive']
  },
  {
    id: 'international-tours',
    title: 'International Tour Packages',
    description: 'Exciting international destinations with visa assistance and complete travel arrangements.',
    icon: 'Globe',
    features: ['Visa assistance', 'Forex support', 'Travel insurance', 'Airport transfers']
  }
];

export const faqs = [
  {
    question: 'How do I book a tour package?',
    answer: 'You can book a tour package by contacting us through our website, calling our phone numbers, or sending a WhatsApp message. Our team will guide you through the entire booking process.'
  },
  {
    question: 'What is included in the tour packages?',
    answer: 'Our tour packages typically include accommodation, transportation, meals (as per itinerary), sightseeing, and guide services. Specific inclusions vary by package and are mentioned in the detailed itinerary.'
  },
  {
    question: 'Do you provide visa assistance for international tours?',
    answer: 'Yes, we provide complete visa assistance for all international destinations including documentation, application filing, and guidance throughout the process.'
  },
  {
    question: 'What is your cancellation policy?',
    answer: 'Cancellation policies vary by destination and time of cancellation. Generally, cancellations made 30+ days before travel receive a larger refund. Please contact us for specific details about your booking.'
  },
  {
    question: 'Do you offer customized tour packages?',
    answer: 'Yes, we offer fully customizable tour packages. You can modify the duration, destinations, accommodation type, and activities according to your preferences.'
  },
  {
    question: 'How can I make payment for bookings?',
    answer: 'We accept multiple payment methods including bank transfer, UPI, credit/debit cards, and cash. Payment plans are also available for larger bookings.'
  },
  {
    question: 'Is travel insurance included in the packages?',
    answer: 'Basic travel insurance can be included in select packages. We also offer comprehensive travel insurance as an add-on for all tours at competitive rates.'
  },
  {
    question: 'Do you arrange group tours?',
    answer: 'Yes, we organize group tours for families, corporate teams, and special interest groups. Group discounts are available for bookings of 10 or more travelers.'
  }
];

export const galleryImages = [
  { id: '1', src: '/images/image1.png.png', title: 'Group tour at the Statue of Unity', category: 'Domestic' },
  { id: '2', src: '/images/image2.png', title: 'Group tour moments', category: '' },
  { id: '3', src: '/images/image3.png', title: 'Pilgrimage group tour', category: 'Domestic' },
  { id: '4', src: '/images/image4.png', title: 'Group tour at Batu Caves, Malaysia', category: 'International' },
  { id: '5', src: '/images/IMAGE 7.jpg', title: 'Temple visit on tour', category: '' },
  { id: '6', src: '/images/IMAGE 5.jpg', title: 'Hill station group tour', category: '' },
  { id: '7', src: '/images/IMAGE 8.jpg', title: 'Group tour moments', category: '' },
  { id: '8', src: '/images/IMAGE 9.jpg', title: 'Temple visit on tour', category: '' },
  { id: '9', src: '/images/IMAGE 6.jpg', title: 'Group at the airport', category: '' },
];
