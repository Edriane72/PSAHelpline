import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import type { OrderDraft, SubmittedOrder } from '../types';

export const SUBMITTED_ORDERS_STORAGE_KEY = 'psa_submitted_orders_v1';
export const ORDER_DRAFT_STORAGE_KEY = 'psa_order_draft_v1';

interface StoredDraftPayload {
  draft: OrderDraft;
  step: number;
}

export function createInitialDraft(): OrderDraft {
  return {
    certificateType: null,
    relationship: null,
    receivingMethod: null,
    details: {
      ownerName: {
        firstName: '',
        middleName: '',
        noMiddleName: false,
        lastName: '',
      },
      sexAtBirth: '',
      dateOfEvent: '',
      placeOfEvent: '',
      fatherName: '',
      motherMaidenName: '',
      spouseName: '',
      purpose: '',
      copies: 1,
    },
    contact: {
      sameAsOwner: false,
      fullName: '',
      mobileNumber: '',
      email: '',
      dateOfBirth: '',
    },
    delivery: {
      houseStreet: '',
      barangay: '',
      cityMunicipality: '',
      province: '',
      postalCode: '',
      pickupBranch: '',
      destinationCountry: '',
      courierAcknowledged: false,
    },
    isVerified: false,
    agreements: {
      accuracyConfirmed: false,
      termsAccepted: false,
    },
    paymentMethod: null,
  };
}

const VALID_CERTIFICATES = new Set<string>(['birth', 'marriage', 'death', 'cenomar', 'cenodeath']);
const VALID_RELATIONSHIPS = new Set<string>(['self', 'child', 'mother', 'father', 'spouse', 'other']);
const VALID_RECEIVING = new Set<string>([
  'home_delivery',
  'branch_pickup',
  'e_certificate',
  'international',
]);
const VALID_PAYMENTS = new Set<string>([
  'card',
  'gcash',
  'maya',
  'qr_ph',
  'online_banking',
  'otc_cash',
]);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isSubmittedOrder(value: unknown): value is SubmittedOrder {
  if (!isRecord(value)) return false;
  return (
    typeof value.referenceNumber === 'string' &&
    typeof value.submittedAt === 'string' &&
    typeof value.certificateType === 'string' &&
    VALID_CERTIFICATES.has(value.certificateType) &&
    typeof value.relationship === 'string' &&
    VALID_RELATIONSHIPS.has(value.relationship) &&
    typeof value.receivingMethod === 'string' &&
    VALID_RECEIVING.has(value.receivingMethod) &&
    typeof value.ownerDisplayName === 'string' &&
    typeof value.contactEmail === 'string' &&
    typeof value.contactMobile === 'string' &&
    typeof value.paymentMethod === 'string' &&
    VALID_PAYMENTS.has(value.paymentMethod) &&
    typeof value.copies === 'number' &&
    Number.isFinite(value.copies) &&
    value.copies > 0 &&
    typeof value.unitPrice === 'number' &&
    Number.isFinite(value.unitPrice) &&
    value.unitPrice >= 0 &&
    typeof value.totalAmount === 'number' &&
    Number.isFinite(value.totalAmount) &&
    value.totalAmount >= 0 &&
    typeof value.estimatedDelivery === 'string' &&
    typeof value.stageIndex === 'number' &&
    Number.isInteger(value.stageIndex) &&
    value.stageIndex >= 0 &&
    value.stageIndex <= 4
  );
}

function loadStoredDraft(): StoredDraftPayload {
  const fallback: StoredDraftPayload = { draft: createInitialDraft(), step: 0 };
  try {
    const raw = window.localStorage.getItem(ORDER_DRAFT_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed) || !isRecord(parsed.draft)) return fallback;

    const rawDraft = parsed.draft;
    const base = createInitialDraft();
    const rawDetails = isRecord(rawDraft.details) ? rawDraft.details : {};
    const rawOwner = isRecord(rawDetails.ownerName) ? rawDetails.ownerName : {};
    const rawContact = isRecord(rawDraft.contact) ? rawDraft.contact : {};
    const rawDelivery = isRecord(rawDraft.delivery) ? rawDraft.delivery : {};
    const rawAgreements = isRecord(rawDraft.agreements) ? rawDraft.agreements : {};

    const step =
      typeof parsed.step === 'number' &&
      Number.isInteger(parsed.step) &&
      parsed.step >= 0 &&
      parsed.step <= 8
        ? parsed.step
        : 0;

    const copies =
      typeof rawDetails.copies === 'number' &&
      Number.isInteger(rawDetails.copies) &&
      rawDetails.copies >= 1 &&
      rawDetails.copies <= 5
        ? rawDetails.copies
        : 1;

    const draft: OrderDraft = {
      certificateType:
        typeof rawDraft.certificateType === 'string' &&
        VALID_CERTIFICATES.has(rawDraft.certificateType)
          ? (rawDraft.certificateType as OrderDraft['certificateType'])
          : null,
      relationship:
        typeof rawDraft.relationship === 'string' && VALID_RELATIONSHIPS.has(rawDraft.relationship)
          ? (rawDraft.relationship as OrderDraft['relationship'])
          : null,
      receivingMethod:
        typeof rawDraft.receivingMethod === 'string' &&
        VALID_RECEIVING.has(rawDraft.receivingMethod)
          ? (rawDraft.receivingMethod as OrderDraft['receivingMethod'])
          : null,
      details: {
        ownerName: {
          firstName: typeof rawOwner.firstName === 'string' ? rawOwner.firstName : '',
          middleName: typeof rawOwner.middleName === 'string' ? rawOwner.middleName : '',
          noMiddleName:
            typeof rawOwner.noMiddleName === 'boolean' ? rawOwner.noMiddleName : false,
          lastName: typeof rawOwner.lastName === 'string' ? rawOwner.lastName : '',
        },
        sexAtBirth:
          rawDetails.sexAtBirth === 'male' || rawDetails.sexAtBirth === 'female'
            ? rawDetails.sexAtBirth
            : '',
        dateOfEvent: typeof rawDetails.dateOfEvent === 'string' ? rawDetails.dateOfEvent : '',
        placeOfEvent: typeof rawDetails.placeOfEvent === 'string' ? rawDetails.placeOfEvent : '',
        fatherName: typeof rawDetails.fatherName === 'string' ? rawDetails.fatherName : '',
        motherMaidenName:
          typeof rawDetails.motherMaidenName === 'string' ? rawDetails.motherMaidenName : '',
        spouseName: typeof rawDetails.spouseName === 'string' ? rawDetails.spouseName : '',
        purpose: typeof rawDetails.purpose === 'string' ? rawDetails.purpose : '',
        copies,
      },
      contact: {
        sameAsOwner:
          typeof rawContact.sameAsOwner === 'boolean' ? rawContact.sameAsOwner : false,
        fullName: typeof rawContact.fullName === 'string' ? rawContact.fullName : '',
        mobileNumber: typeof rawContact.mobileNumber === 'string' ? rawContact.mobileNumber : '',
        email: typeof rawContact.email === 'string' ? rawContact.email : '',
        dateOfBirth: typeof rawContact.dateOfBirth === 'string' ? rawContact.dateOfBirth : '',
      },
      delivery: {
        houseStreet: typeof rawDelivery.houseStreet === 'string' ? rawDelivery.houseStreet : '',
        barangay: typeof rawDelivery.barangay === 'string' ? rawDelivery.barangay : '',
        cityMunicipality:
          typeof rawDelivery.cityMunicipality === 'string' ? rawDelivery.cityMunicipality : '',
        province: typeof rawDelivery.province === 'string' ? rawDelivery.province : '',
        postalCode: typeof rawDelivery.postalCode === 'string' ? rawDelivery.postalCode : '',
        pickupBranch:
          typeof rawDelivery.pickupBranch === 'string' ? rawDelivery.pickupBranch : '',
        destinationCountry:
          typeof rawDelivery.destinationCountry === 'string'
            ? rawDelivery.destinationCountry
            : '',
        courierAcknowledged:
          typeof rawDelivery.courierAcknowledged === 'boolean'
            ? rawDelivery.courierAcknowledged
            : false,
      },
      isVerified: typeof rawDraft.isVerified === 'boolean' ? rawDraft.isVerified : false,
      agreements: {
        accuracyConfirmed:
          typeof rawAgreements.accuracyConfirmed === 'boolean'
            ? rawAgreements.accuracyConfirmed
            : base.agreements.accuracyConfirmed,
        termsAccepted:
          typeof rawAgreements.termsAccepted === 'boolean'
            ? rawAgreements.termsAccepted
            : base.agreements.termsAccepted,
      },
      paymentMethod:
        typeof rawDraft.paymentMethod === 'string' && VALID_PAYMENTS.has(rawDraft.paymentMethod)
          ? (rawDraft.paymentMethod as OrderDraft['paymentMethod'])
          : null,
    };

    return { draft, step };
  } catch {
    return fallback;
  }
}

export function getSubmittedOrders(): SubmittedOrder[] {
  try {
    const raw = window.localStorage.getItem(SUBMITTED_ORDERS_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(isSubmittedOrder) : [];
  } catch {
    return [];
  }
}

export function saveSubmittedOrder(order: SubmittedOrder): void {
  try {
    const existing = getSubmittedOrders();
    const next = [
      order,
      ...existing.filter((item) => item.referenceNumber !== order.referenceNumber),
    ];
    window.localStorage.setItem(SUBMITTED_ORDERS_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota or private browsing errors in client-side prototype
  }
}

interface OrderContextValue {
  draft: OrderDraft;
  savedStep: number;
  draftStorageError: boolean;
  setSavedStep: (step: number) => void;
  updateOrder: (patch: Partial<OrderDraft>) => void;
  resetOrder: () => void;
  saveSubmittedOrder: (order: SubmittedOrder) => void;
  getSubmittedOrders: () => SubmittedOrder[];
}

const OrderContext = createContext<OrderContextValue | null>(null);

export function OrderProvider({ children }: { children: ReactNode }) {
  const [initial] = useState<StoredDraftPayload>(loadStoredDraft);
  const [draft, setDraft] = useState<OrderDraft>(initial.draft);
  const [savedStep, setSavedStepState] = useState<number>(initial.step);
  const [draftStorageError, setDraftStorageError] = useState<boolean>(false);

  useEffect(() => {
    try {
      const hasProgress =
        savedStep > 0 ||
        draft.certificateType !== null ||
        draft.details.purpose.trim() !== '' ||
        draft.details.copies !== 1;
      if (!hasProgress) {
        window.localStorage.removeItem(ORDER_DRAFT_STORAGE_KEY);
        setDraftStorageError(false);
        return;
      }
      const payload: StoredDraftPayload = {
        draft,
        step: Math.min(Math.max(savedStep, 0), 8),
      };
      window.localStorage.setItem(ORDER_DRAFT_STORAGE_KEY, JSON.stringify(payload));
      setDraftStorageError(false);
    } catch {
      setDraftStorageError(true);
    }
  }, [draft, savedStep]);

  const setSavedStep = useCallback((nextStep: number) => {
    setSavedStepState(Math.min(Math.max(nextStep, 0), 8));
  }, []);

  const updateOrder = useCallback((patch: Partial<OrderDraft>) => {
    setDraft((prev) => ({ ...prev, ...patch }));
  }, []);

  const resetOrder = useCallback(() => {
    setDraft(createInitialDraft());
    setSavedStepState(0);
    try {
      window.localStorage.removeItem(ORDER_DRAFT_STORAGE_KEY);
      setDraftStorageError(false);
    } catch {
      setDraftStorageError(true);
    }
  }, []);

  return (
    <OrderContext.Provider
      value={{
        draft,
        savedStep,
        draftStorageError,
        setSavedStep,
        updateOrder,
        resetOrder,
        saveSubmittedOrder,
        getSubmittedOrders,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}

export function useOrder(): OrderContextValue {
  const ctx = useContext(OrderContext);
  if (!ctx) {
    throw new Error('useOrder must be used within an OrderProvider');
  }
  return ctx;
}
