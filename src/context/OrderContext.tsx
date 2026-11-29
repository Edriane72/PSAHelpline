import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';
import type { OrderDraft, SubmittedOrder } from '../types';

export const SUBMITTED_ORDERS_STORAGE_KEY = 'psa_submitted_orders_v1';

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

function isSubmittedOrder(value: unknown): value is SubmittedOrder {
  if (typeof value !== 'object' || value === null) return false;
  const record = value as Record<string, unknown>;
  return (
    typeof record.referenceNumber === 'string' &&
    typeof record.certificateType === 'string' &&
    typeof record.receivingMethod === 'string' &&
    typeof record.ownerDisplayName === 'string' &&
    typeof record.totalAmount === 'number' &&
    typeof record.stageIndex === 'number'
  );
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
    const next = [order, ...existing.filter((item) => item.referenceNumber !== order.referenceNumber)];
    window.localStorage.setItem(SUBMITTED_ORDERS_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota or private browsing errors in client-side prototype
  }
}

interface OrderContextValue {
  draft: OrderDraft;
  updateOrder: (patch: Partial<OrderDraft>) => void;
  resetOrder: () => void;
  saveSubmittedOrder: (order: SubmittedOrder) => void;
  getSubmittedOrders: () => SubmittedOrder[];
}

const OrderContext = createContext<OrderContextValue | null>(null);

export function OrderProvider({ children }: { children: ReactNode }) {
  const [draft, setDraft] = useState<OrderDraft>(createInitialDraft);

  const updateOrder = useCallback((patch: Partial<OrderDraft>) => {
    setDraft((prev) => ({ ...prev, ...patch }));
  }, []);

  const resetOrder = useCallback(() => {
    setDraft(createInitialDraft());
  }, []);

  return (
    <OrderContext.Provider
      value={{
        draft,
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
