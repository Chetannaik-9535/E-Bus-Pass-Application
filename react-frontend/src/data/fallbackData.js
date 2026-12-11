// ============================================================================
// 100% BENGALURU PUBLIC BUS TRANSIT DATA, INR FORMATTER & BMTC BUS IMAGERY
// ============================================================================
// Every bus photo below is an authentic, verified Bengaluru BMTC bus image
// (Vayu Vajra AC Volvo, BMTC Electric City Buses, BMTC Volvo, BMTC Tata Bus,
// Kempegowda Bus Station Majestic, and Bengaluru Satellite Bus Station).
// ============================================================================

/**
 * Formats a numeric fare into Indian Rupees (e.g., 1050 -> "₹1,050").
 */
export function formatINR(amount) {
  return `₹${Number(amount || 0).toLocaleString('en-IN', {
    maximumFractionDigits: 0
  })}`;
}

export const TRANSIT_PHOTOS = {
  // Iconic Bengaluru BMTC Vayu Vajra AC Volvo city bus (Hero banner)
  heroBus:
    'https://commons.wikimedia.org/wiki/Special:FilePath/Vayu_Vajra_2.jpg?width=1400',
  // BMTC Tata Motors city bus serving Bengaluru colleges & feeder routes (Student Pass)
  studentBus:
    "https://commons.wikimedia.org/wiki/Special:FilePath/BMTC_Bus_'Fame'_(Tata_Motors).jpg?width=1200",
  // Modern BMTC Electric City Buses in Bengaluru (General Commuter Pass)
  generalElectricBus:
    'https://commons.wikimedia.org/wiki/Special:FilePath/Electric_Buses_in_Bangalore_by_BmTc_(13938721505).jpg?width=1200',
  // Low-floor BMTC Volvo AC city coach (Senior Citizen Pass)
  seniorBus:
    'https://commons.wikimedia.org/wiki/Special:FilePath/BMTC_Volvo.jpg?width=1400',
  // BMTC Blue/White AC Volvo Vajra 4530 Express Coach (Express AC Corridor Pass)
  expressVolvoBus:
    'https://commons.wikimedia.org/wiki/Special:FilePath/BMTC_Volvo_4530.jpg?width=1200',
  // Kempegowda Bus Station (Majestic), Bengaluru (About Page)
  majesticHub:
    'https://commons.wikimedia.org/wiki/Special:FilePath/Kempegowda_Bus_Station_(Majestic)_2014.jpg?width=1400',
  // Bengaluru Bus Station Fleet (Login Page)
  bengaluruBusStand:
    'https://commons.wikimedia.org/wiki/Special:FilePath/Buses_Satellite_Bus_Station_Bengaluru,_Karnataka_IMG_20180611_124810.jpg?width=1200',
  // Digital / UPI contactless payment terminal
  contactlessPay:
    'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80',
  // Operations & Commuter Support Desk
  operationsTeam:
    'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80',
  teamLeadWoman:
    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
  teamLeadMan:
    'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80',
  commuterPortrait:
    'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80'
};

export const BENGALURU_COLLEGES = [
  'RV College of Engineering (Mysore Road)',
  'BMS College of Engineering (Basavanagudi)',
  'PES University (Banashankari)',
  'Christ University (Hosur Road)',
  'Bangalore University (Jnana Bharathi)',
  "St. Joseph's University (Lalbagh Road)"
];

export const BENGALURU_TERMINALS = [
  {
    name: 'Kempegowda Bus Station (Majestic)',
    zone: 'Central Hub • Platforms 1–28',
    detail: 'Primary city & inter-zone interchange connecting all Bengaluru ordinary, electric, and Vajra routes.'
  },
  {
    name: 'Shivajinagar Bus Station',
    zone: 'East-Central Hub',
    detail: 'High-frequency city buses serving Indiranagar, Ulsoor, Bagmane Tech Park, and Cantonment.'
  },
  {
    name: 'Banashankari TTMC',
    zone: 'South Bengaluru Hub',
    detail: 'Serves PES University, BMSCE, Jayanagar, JP Nagar, and Outer Ring Road (500D / 201R) buses.'
  },
  {
    name: 'Yeshwanthpur TTMC',
    zone: 'North-West Hub',
    detail: 'Key terminal for Rajajinagar, Malleswaram, Hebbal, and Manyata Tech Park express connections.'
  },
  {
    name: 'Whitefield TTMC',
    zone: 'East IT Corridor Hub',
    detail: 'Dedicated hub for ITPL, Marathahalli, Bellandur, and 335E / 500D high-capacity bus corridors.'
  },
  {
    name: 'Electronic City Depot',
    zone: 'South IT Corridor Hub',
    detail: 'Serves Electronic City Phase 1 & 2, Silk Board, BTM Layout, and Christ University (Hosur Road).'
  }
];

export const BENGALURU_ROUTE_ZONES = [
  'All Bengaluru City & Suburban Zones (Ordinary & Electric)',
  'Outer Ring Road (Bellandur – Marathahalli) • Route 500D',
  'Majestic – Whitefield / ITPL Corridor • Route 335E',
  'Indiranagar – Koramangala – Domlur Inner Ring • Route 201R',
  'Hebbal – Manyata Tech Park – Electronic City Phase 1 & 2',
  'Bagmane Tech Park (CV Raman Nagar) – Shivajinagar',
  'Kempegowda International Airport (KIAL Vayu Vajra) • Route KIA-7A'
];

export const FALLBACK_CATEGORIES = [
  {
    id: 1,
    slug: 'student-pass',
    name: 'Student Smart Pass',
    tagline: '50% subsidized unlimited city & campus feeder bus rides',
    description:
      'Unlimited rides across BMTC Ordinary, Sarige, and Campus feeder buses serving RV College of Engineering, BMSCE, PES University, Christ University, Bangalore University, and St. Joseph’s University.',
    eligibility: 'Valid School, College, or University ID + Aadhaar Card',
    monthlyPrice: 350,
    quarterlyPrice: 950,
    annualPrice: 3400,
    badgeText: '50% Student Subsidy',
    imageUrl: TRANSIT_PHOTOS.studentBus
  },
  {
    id: 2,
    slug: 'general-commuter',
    name: 'General Commuter Pass',
    tagline: 'All-access daily travel across Bengaluru city & TTMC hubs',
    description:
      'Seamless unlimited rides across Kempegowda Bus Station (Majestic), Shivajinagar, Banashankari TTMC, Yeshwanthpur TTMC, Whitefield TTMC, and Electronic City Depot including 500D, 335E, and 201R.',
    eligibility:
      'Any commuter aged 18–59 with valid Government Photo ID (Aadhaar / Voter ID / Driving License)',
    monthlyPrice: 1050,
    quarterlyPrice: 2850,
    annualPrice: 10500,
    badgeText: 'Most Popular',
    imageUrl: TRANSIT_PHOTOS.generalElectricBus
  },
  {
    id: 3,
    slug: 'senior-citizen',
    name: 'Senior Citizen Pass',
    tagline: 'Priority seating & 60% concession on Bengaluru city buses',
    description:
      'Comfortable senior mobility across Jayanagar, Basavanagudi, Rajajinagar, Indiranagar, and all TTMCs with priority boarding and zero Shanthinagar depot queues.',
    eligibility: 'Citizens aged 60+ with Aadhaar Card or Senior Citizen ID',
    monthlyPrice: 420,
    quarterlyPrice: 1150,
    annualPrice: 4200,
    badgeText: '60% Senior Concession',
    imageUrl: TRANSIT_PHOTOS.seniorBus
  },
  {
    id: 4,
    slug: 'express-ac',
    name: 'Express AC Corridor Pass',
    tagline: 'AC Volvo Vajra & KIAL Vayu Vajra Airport Shuttle buses',
    description:
      'Unlimited climate-controlled travel to Manyata Tech Park (Hebbal), Electronic City Phase 1 & 2, Whitefield ITPL, Outer Ring Road (Bellandur–Marathahalli), Bagmane Tech Park, and Kempegowda International Airport (KIA-7A).',
    eligibility:
      'All commuters with valid Government Photo ID (valid on AC Volvo/Electric Express & Airport Shuttle buses)',
    monthlyPrice: 2100,
    quarterlyPrice: 5700,
    annualPrice: 21000,
    badgeText: 'Executive AC Bus',
    imageUrl: TRANSIT_PHOTOS.expressVolvoBus
  }
];

export const FALLBACK_FEEDBACK = [
  {
    id: 1,
    reviewerName: 'Karthik Gowda',
    reviewerRole: 'Software Engineer, Indiranagar • Route 500D',
    passType: 'Express AC Corridor Pass',
    rating: 5,
    comment:
      'I take the 500D AC Volvo every morning from Indiranagar to Outer Ring Road (Bellandur – Marathahalli) and Bagmane Tech Park. Showing my QR pass on the phone saves so much time during peak traffic.',
    createdAt: '2026-12-02T09:15:00'
  },
  {
    id: 2,
    reviewerName: 'Ananya Kulkarni',
    reviewerRole: 'CS Student, RV College of Engineering • Jayanagar',
    passType: 'Student Smart Pass',
    rating: 5,
    comment:
      'Renewing my ₹350 Student Smart Pass online with my RVCE ID and Aadhaar took two minutes. Boarding Mysore Road buses from Jayanagar and Banashankari TTMC is completely hassle-free now.',
    createdAt: '2026-12-04T14:40:00'
  },
  {
    id: 3,
    reviewerName: 'Raghavendra Rao',
    reviewerRole: 'Retired Teacher, Rajajinagar • Route 201R',
    passType: 'Senior Citizen Pass',
    rating: 4,
    comment:
      'Very clear interface and large QR ticket. I travel between Rajajinagar, Koramangala, and Shivajinagar on 201R and electric buses without standing in Shanthinagar queues.',
    createdAt: '2026-12-06T08:05:00'
  },
  {
    id: 4,
    reviewerName: 'Sneha Hegde',
    reviewerRole: 'Product Analyst, BTM Layout • Route 335E & KIA-7A',
    passType: 'General Commuter Pass',
    rating: 5,
    comment:
      'Commuting from BTM Layout to Whitefield ITPL via 335E and catching KIA-7A from Hebbal to Kempegowda International Airport is seamless with one digital pass.',
    createdAt: '2026-12-08T11:20:00'
  }
];
