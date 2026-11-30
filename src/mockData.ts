import type {
  CertificateOption,
  CertificateType,
  FaqCategory,
  FaqItem,
  PaymentOption,
  ReceivingMethod,
  ReceivingOption,
  RelationshipOption,
  SubmittedOrder,
  TrackingStage,
} from './types';

export const ACCEPTED_GOVERNMENT_IDS: string[] = [
  'Philippine National ID (PhilSys / ePhilID)',
  'Passport (Philippine or Foreign)',
  "Driver's License (LTO)",
  'Unified Multi-Purpose ID (UMID)',
  'Postal ID (Digitized)',
  "Voter's ID / PRC ID / Senior Citizen ID",
];

export const CERTIFICATE_OPTIONS: CertificateOption[] = [
  {
    id: 'birth',
    name: 'Birth Certificate',
    shortName: 'Birth',
    description:
      'Official PSA security-paper record of birth for school, employment, passport, or government transactions.',
    deliveryFee: 365,
    pickupFee: 300,
    processingTime: '3–8 working days (after PSA release)',
    eligibilitySummary:
      'May be requested by the document owner (18+), parents, spouse, adult children, or an authorized representative with valid ID.',
    acceptedIds: ACCEPTED_GOVERNMENT_IDS,
    requirements: [
      'Requester must be at least 18 years old with one valid government-issued ID.',
      'Complete birth details: full name, date of birth, place of birth, and parents’ full names.',
      'If requesting for someone else, an authorization notice or proof of relationship may be required upon delivery.',
    ],
    purposes: [
      'Passport / Travel',
      'Employment (Local / Abroad)',
      'School Enrollment',
      'Government ID / Benefit Claim',
      'Marriage License Requirement',
      'Other Legal / Personal Purpose',
    ],
  },
  {
    id: 'marriage',
    name: 'Marriage Certificate',
    shortName: 'Marriage',
    description:
      'Official PSA record of a registered marriage for spousal benefits, passport updates, or legal filings.',
    deliveryFee: 365,
    pickupFee: 300,
    processingTime: '3–8 working days (after PSA release)',
    eligibilitySummary:
      'May be requested by either spouse (18+), children, parents, or an authorized representative.',
    acceptedIds: ACCEPTED_GOVERNMENT_IDS,
    requirements: [
      'Requester must be at least 18 years old with one valid government-issued ID.',
      'Husband’s full name, Wife’s maiden full name, date of marriage, and place of marriage.',
    ],
    purposes: [
      'Passport Name Update',
      'Spousal / SSS / PhilHealth Benefits',
      'Visa / Embassy Requirement',
      'Bank / Loan Requirement',
      'Other Legal / Personal Purpose',
    ],
  },
  {
    id: 'death',
    name: 'Death Certificate',
    shortName: 'Death',
    description:
      'Official PSA record of death required for insurance claims, estate settlement, and memorial benefits.',
    deliveryFee: 365,
    pickupFee: 300,
    processingTime: '3–8 working days (after PSA release)',
    eligibilitySummary:
      'May be requested by immediate family (spouse, child, parent) or an authorized representative (18+). Cannot be requested for "Myself".',
    acceptedIds: ACCEPTED_GOVERNMENT_IDS,
    requirements: [
      'Requester must be an eligible immediate family member or authorized representative (18+).',
      'Deceased’s full name, sex, date of death, and place of death.',
    ],
    purposes: [
      'Insurance / SSS / GSIS Claim',
      'Estate / Bank Settlement',
      'Legal / Court Requirement',
      'Other Legal / Personal Purpose',
    ],
  },
  {
    id: 'cenomar',
    name: 'CENOMAR',
    shortName: 'CENOMAR',
    description:
      'Certificate of No Marriage Record confirming a person has no registered marriage on file with the PSA.',
    deliveryFee: 420,
    pickupFee: 355,
    processingTime: '5–8 working days (after PSA release)',
    eligibilitySummary:
      'May be requested by the document owner (18+), parents, or an authorized representative.',
    acceptedIds: ACCEPTED_GOVERNMENT_IDS,
    requirements: [
      'Requester must be at least 18 years old with one valid government-issued ID.',
      'Subject’s full name, date of birth, place of birth, and parents’ names.',
    ],
    purposes: [
      'Marriage License Requirement',
      'Fiancé / Spouse Visa (Embassy)',
      'Employment (Abroad)',
      'DFA Apostille / Legal Requirement',
      'Other Personal Purpose',
    ],
  },
  {
    id: 'cenodeath',
    name: 'CENODEATH',
    shortName: 'CENODEATH',
    description:
      'Advisory on Deaths / Certificate of No Death Record issued by the PSA for legal or verification purposes.',
    deliveryFee: 420,
    pickupFee: 355,
    processingTime: '5–8 working days (after PSA release)',
    eligibilitySummary:
      'May be requested by the subject (18+), immediate family, or an authorized representative.',
    acceptedIds: ACCEPTED_GOVERNMENT_IDS,
    requirements: [
      'Requester must be at least 18 years old with one valid government-issued ID.',
      'Subject’s full name, date of birth, and place of birth.',
    ],
    purposes: [
      'Pension / Benefit Verification',
      'Estate / Legal Proceeding',
      'Insurance Verification',
      'Other Legal / Personal Purpose',
    ],
  },
];

export const RELATIONSHIP_OPTIONS: RelationshipOption[] = [
  { id: 'self', label: 'Myself', description: 'I am the owner of this certificate.' },
  { id: 'child', label: 'My child', description: 'Requesting on behalf of my son or daughter.' },
  { id: 'mother', label: 'My mother', description: 'Requesting on behalf of my mother.' },
  { id: 'father', label: 'My father', description: 'Requesting on behalf of my father.' },
  { id: 'spouse', label: 'My spouse', description: 'Requesting on behalf of my husband or wife.' },
  {
    id: 'other',
    label: 'Someone else',
    description: 'Authorized representative (requires authorization letter upon release).',
  },
];

export const RECEIVING_OPTIONS: ReceivingOption[] = [
  {
    id: 'home_delivery',
    label: 'Home delivery',
    typicalTime: '3–8 working days',
    availability: 'Philippines only',
    importantDetail: 'Courier included',
    description: 'Delivered directly to your Philippine home or office address via authorized courier.',
    courierIncluded: true,
  },
  {
    id: 'branch_pickup',
    label: 'Branch pickup',
    typicalTime: '3–5 working days',
    availability: 'Selected Metro Manila branches',
    importantDetail: 'Lower unit fee; bring valid ID',
    description: 'Collect your printed PSA certificate in person at a designated pickup hub.',
    courierIncluded: false,
  },
  {
    id: 'e_certificate',
    label: 'E-certificate',
    typicalTime: '2–4 working days',
    availability: 'Digital delivery (Email)',
    importantDetail: 'PDF copy sent to verified email',
    description: 'Receive an official digitally signed electronic copy directly in your inbox.',
    courierIncluded: true,
  },
  {
    id: 'international',
    label: 'International',
    typicalTime: '5–10 working days (PSA release)',
    availability: 'Outside the Philippines',
    importantDetail: 'You must arrange your own international courier',
    description:
      'For OFWs and overseas requesters. Note: International courier booking and shipping fees are NOT included and must be arranged separately.',
    courierIncluded: false,
  },
];

export const PICKUP_BRANCHES: string[] = [
  'PSAHelpline Hub — Makati (Ayala Avenue)',
  'PSAHelpline Hub — Quezon City (Cubao)',
  'PSAHelpline Hub — Manila (Ermita)',
];

export const PAYMENT_OPTIONS: PaymentOption[] = [
  {
    id: 'card',
    label: 'Credit or debit card',
    subtitle: 'Visa, Mastercard, JCB',
    instructions: [
      'Your card payment is processed securely upon clicking Pay.',
      'Ensure international or e-commerce transactions are enabled on your card.',
      'You will receive an instant digital receipt and Reference Number.',
    ],
  },
  {
    id: 'gcash',
    label: 'GCash',
    subtitle: 'Instant e-wallet payment',
    instructions: [
      'Confirm your GCash-registered mobile number and available wallet balance.',
      'Click Pay below to simulate instant GCash authorization.',
      'Your Reference Number will be issued immediately after confirmation.',
    ],
  },
  {
    id: 'maya',
    label: 'Maya',
    subtitle: 'Maya Wallet / Maya Card',
    instructions: [
      'Ensure your Maya wallet has sufficient balance for the total amount due.',
      'Click Pay below to complete your simulated Maya checkout.',
    ],
  },
  {
    id: 'qr_ph',
    label: 'QR PH',
    subtitle: 'Scan with any participating PH bank or e-wallet',
    instructions: [
      'A QR PH payment code is generated after confirming your order.',
      'Scan using GCash, Maya, BPI, BDO, UnionBank, or any QR PH-enabled app.',
    ],
  },
  {
    id: 'online_banking',
    label: 'Online banking (BancNet / Dragonpay)',
    subtitle: 'BancNet, Dragonpay, BPI, BDO, UnionBank, Metrobank',
    instructions: [
      'Select Online banking to pay via BancNet or Dragonpay-supported Philippine banks.',
      'Log in to your bank portal (BPI, BDO, UnionBank, Metrobank, or BancNet ATM bank) when prompted.',
      'Authorize the exact amount due to receive immediate payment verification.',
    ],
  },
  {
    id: 'otc_cash',
    label: 'Over-the-counter payment',
    subtitle: '7-Eleven (CLiQQ), Dragonpay OTC, Palawan Pawnshop, Bayad Center',
    instructions: [
      'Example Step 1: Note your demo Reference Number after clicking Pay.',
      'Example Step 2: In a live PSAHelpline order, you would visit 7-Eleven (CLiQQ), Palawan Express, Bayad Center, or a Dragonpay OTC partner within 48 hours.',
      'Example Step 3: Present your Reference Number to the cashier and pay the exact amount in cash, then keep the printed receipt.',
      'Demo Notice: Do NOT take this prototype Reference Number to a real payment partner or make any real cash payment.',
    ],
  },
];

export const FAQ_CATEGORIES: FaqCategory[] = [
  'Ordering',
  'Payments',
  'Delivery & Pickup',
  'International',
  'ID Verification',
  'Delays',
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Ordering',
    question: 'How much does each PSA certificate cost?',
    answer:
      'Birth, Marriage, and Death Certificates cost ₱365.00 per copy for Home Delivery, E-Certificate, or International base processing, and ₱300.00 per copy for Branch Pickup. CENOMAR and CENODEATH cost ₱420.00 per copy (₱355.00 for Branch Pickup).',
  },
  {
    id: 'faq-2',
    category: 'Ordering',
    question: 'Who is eligible to request a PSA certificate online?',
    answer:
      'Requesters must be at least 18 years old. You may request for yourself, your spouse, child, or parents. Authorized representatives may also request on behalf of someone else with valid ID and proper authorization.',
  },
  {
    id: 'faq-3',
    category: 'Payments',
    question: 'How do I pay in cash at 7-Eleven or Palawan Pawnshop?',
    answer:
      'Choose "Over-the-counter payment" at the Payment step. In a live PSAHelpline order, you would take your Reference Number to a 7-Eleven (CLiQQ), Palawan Pawnshop, Bayad Center, or Dragonpay OTC partner within 48 hours and pay in cash. Demo Notice: Do not take any prototype Reference Number from this demo to a real payment partner or make any real payment.',
  },
  {
    id: 'faq-4',
    category: 'Delivery & Pickup',
    question: 'How long does home delivery or branch pickup take?',
    answer:
      'Home delivery typically takes 3–8 working days after PSA releases the document (Metro Manila deliveries are usually faster than provincial areas). Branch pickup is ready in 3–5 working days.',
  },
  {
    id: 'faq-5',
    category: 'International',
    question: 'Is international courier shipping included when ordering from abroad?',
    answer:
      'No. PSAHelpline processes and releases the certificate in the Philippines, but international requesters must arrange and pay for their own international courier (e.g., DHL, FedEx, or LBC) to pick up and ship the document abroad.',
  },
  {
    id: 'faq-6',
    category: 'ID Verification',
    question: 'Why do I need to verify my identity before checkout?',
    answer:
      'Identity verification protects sensitive civil registry records from unauthorized access. You only need one valid government-issued ID and a device with a camera.',
  },
  {
    id: 'faq-7',
    category: 'Delays',
    question: 'What are common reasons a PSA certificate order is delayed?',
    answer:
      'Delays commonly happen when a record requires manual verification by PSA (such as late registrations, blurred/legibility issues, or multiple matching records), or during severe weather and national holidays.',
  },
];

export const TRACKING_STAGES: TrackingStage[] = [
  {
    index: 0,
    label: 'Order Placed',
    description: 'Your request has been received and logged.',
  },
  {
    index: 1,
    label: 'Payment Verified',
    description: 'Your payment has been confirmed.',
  },
  {
    index: 2,
    label: 'PSA Processing',
    description: 'PSA is retrieving and printing your official certificate.',
  },
  {
    index: 3,
    label: 'Out for Delivery / Ready for Pickup',
    description: 'Your document has been released by PSA and is with the courier or pickup hub.',
  },
  {
    index: 4,
    label: 'Completed',
    description: 'Your PSA certificate has been delivered or picked up.',
  },
];

export const SEED_ORDERS: SubmittedOrder[] = [
  {
    referenceNumber: 'PSA-2026-104821',
    submittedAt: '2026-11-26T09:30:00+08:00',
    certificateType: 'birth',
    relationship: 'self',
    receivingMethod: 'home_delivery',
    ownerDisplayName: 'Aldous M. Dela Cruz',
    contactEmail: 'aldous.delacruz@example.ph',
    contactMobile: '+639171234567',
    paymentMethod: 'gcash',
    copies: 1,
    unitPrice: 365,
    totalAmount: 365,
    estimatedDelivery: '3–8 working days after PSA release',
    stageIndex: 3,
  },
  {
    referenceNumber: 'PSA-2026-209314',
    submittedAt: '2026-11-27T14:15:00+08:00',
    certificateType: 'marriage',
    relationship: 'self',
    receivingMethod: 'home_delivery',
    ownerDisplayName: 'John P. Manabag',
    contactEmail: 'john.manabag@example.ph',
    contactMobile: '+639189876543',
    paymentMethod: 'otc_cash',
    copies: 2,
    unitPrice: 365,
    totalAmount: 730,
    estimatedDelivery: '3–8 working days after PSA release',
    stageIndex: 2,
  },
  {
    referenceNumber: 'PSA-2026-315902',
    submittedAt: '2026-11-24T11:00:00+08:00',
    certificateType: 'cenomar',
    relationship: 'self',
    receivingMethod: 'international',
    ownerDisplayName: 'Lebron J. Ramos',
    contactEmail: 'lebron.ramos@example.com',
    contactMobile: '+639205551234',
    paymentMethod: 'card',
    copies: 1,
    unitPrice: 420,
    totalAmount: 420,
    estimatedDelivery: '5–10 working days (PSA release; self-arranged courier)',
    stageIndex: 4,
  },
];

export function getUnitPrice(
  certificateType: CertificateType,
  receivingMethod: ReceivingMethod,
): number {
  const cert = CERTIFICATE_OPTIONS.find((item) => item.id === certificateType);
  if (!cert) return 365;
  return receivingMethod === 'branch_pickup' ? cert.pickupFee : cert.deliveryFee;
}
