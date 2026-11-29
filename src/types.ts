export type CertificateType =
  | 'birth'
  | 'marriage'
  | 'death'
  | 'cenomar'
  | 'cenodeath';

export type RequesterRelationship =
  | 'self'
  | 'child'
  | 'mother'
  | 'father'
  | 'spouse'
  | 'other';

export type ReceivingMethod =
  | 'home_delivery'
  | 'branch_pickup'
  | 'e_certificate'
  | 'international';

export type PaymentMethod =
  | 'card'
  | 'gcash'
  | 'maya'
  | 'qr_ph'
  | 'online_banking'
  | 'otc_cash';

export interface PersonName {
  firstName: string;
  middleName: string;
  noMiddleName: boolean;
  lastName: string;
}

export interface CertificateDetails {
  ownerName: PersonName;
  sexAtBirth: 'male' | 'female' | '';
  dateOfEvent: string;
  placeOfEvent: string;
  fatherName?: string;
  motherMaidenName?: string;
  spouseName?: string;
  purpose: string;
  copies: number;
}

export interface ContactInfo {
  sameAsOwner: boolean;
  fullName: string;
  mobileNumber: string;
  email: string;
  dateOfBirth: string;
}

export interface DeliveryInfo {
  houseStreet: string;
  barangay: string;
  cityMunicipality: string;
  province: string;
  postalCode: string;
  pickupBranch: string;
  destinationCountry: string;
  courierAcknowledged: boolean;
}

export interface OrderDraft {
  certificateType: CertificateType | null;
  relationship: RequesterRelationship | null;
  receivingMethod: ReceivingMethod | null;
  details: CertificateDetails;
  contact: ContactInfo;
  delivery: DeliveryInfo;
  isVerified: boolean;
  agreements: {
    accuracyConfirmed: boolean;
    termsAccepted: boolean;
  };
  paymentMethod: PaymentMethod | null;
}

export type TrackingStageIndex = 0 | 1 | 2 | 3 | 4;

export interface SubmittedOrder {
  referenceNumber: string;
  submittedAt: string;
  certificateType: CertificateType;
  relationship: RequesterRelationship;
  receivingMethod: ReceivingMethod;
  ownerDisplayName: string;
  contactEmail: string;
  contactMobile: string;
  paymentMethod: PaymentMethod;
  copies: number;
  unitPrice: number;
  totalAmount: number;
  estimatedDelivery: string;
  stageIndex: TrackingStageIndex;
}

export interface CertificateOption {
  id: CertificateType;
  name: string;
  shortName: string;
  description: string;
  deliveryFee: number;
  pickupFee: number;
  processingTime: string;
  eligibilitySummary: string;
  acceptedIds: string[];
  requirements: string[];
  purposes: string[];
}

export interface RelationshipOption {
  id: RequesterRelationship;
  label: string;
  description: string;
}

export interface ReceivingOption {
  id: ReceivingMethod;
  label: string;
  typicalTime: string;
  availability: string;
  importantDetail: string;
  description: string;
  courierIncluded: boolean;
}

export interface PaymentOption {
  id: PaymentMethod;
  label: string;
  subtitle: string;
  instructions: string[];
}

export type FaqCategory =
  | 'Ordering'
  | 'Payments'
  | 'Delivery & Pickup'
  | 'International'
  | 'ID Verification'
  | 'Delays';

export interface FaqItem {
  id: string;
  category: FaqCategory;
  question: string;
  answer: string;
}

export interface TrackingStage {
  index: TrackingStageIndex;
  label: string;
  description: string;
}
