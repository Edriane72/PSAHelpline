import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Info,
  Loader2,
} from 'lucide-react';
import FormField from '../components/FormField';
import Stepper from '../components/Stepper';
import { useOrder } from '../context/OrderContext';
import OrderMiddleSteps from './order/OrderMiddleSteps';
import OrderFinalSteps from './order/OrderFinalSteps';
import {
  CERTIFICATE_OPTIONS,
  PICKUP_BRANCHES,
  RECEIVING_OPTIONS,
  RELATIONSHIP_OPTIONS,
  getUnitPrice,
} from '../mockData';
import type { CertificateType, SubmittedOrder } from '../types';
import psaLogoImg from '../assets/branding/psa-logo.png';
import psaHelplineLogo from '../assets/branding/psahelpline-logo.svg';

const VALID_DOC_TYPES = new Set<string>(['birth', 'marriage', 'death', 'cenomar', 'cenodeath']);

const SELECT_CLASS =
  'min-h-[48px] w-full rounded-lg border border-border-control bg-surface-card px-3.5 py-2.5 text-base text-text-primary placeholder:text-text-secondary/70 focus:border-action-primary disabled:border-border-subtle disabled:bg-surface-subtle disabled:text-text-secondary';

function isCertificateType(value: string | null): value is CertificateType {
  return value !== null && VALID_DOC_TYPES.has(value);
}

function isValidIsoDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  const parsed = new Date(Date.UTC(year, month - 1, day));
  return (
    parsed.getUTCFullYear() === year &&
    parsed.getUTCMonth() === month - 1 &&
    parsed.getUTCDate() === day
  );
}

function isAtLeast18(isoDate: string): boolean {
  if (!isValidIsoDate(isoDate)) return false;
  const [year, month, day] = isoDate.split('-').map(Number);
  const now = new Date();
  const todayYear = now.getFullYear();
  const todayMonth = now.getMonth() + 1;
  const todayDay = now.getDate();

  if (todayYear - year > 18) return true;
  if (todayYear - year < 18) return false;
  if (todayMonth > month) return true;
  if (todayMonth < month) return false;
  return todayDay >= day;
}

type ConfirmAction =
  | { type: 'start_fresh' }
  | { type: 'replace_doc'; doc: CertificateType }
  | null;

export default function OrderFlowPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const {
    draft,
    savedStep,
    draftStorageError,
    setSavedStep,
    updateOrder,
    resetOrder,
    saveSubmittedOrder,
  } = useOrder();

  const [step, setStep] = useState<number>(savedStep);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isEditingFromReview, setIsEditingFromReview] = useState<boolean>(false);
  const [isProcessingPayment, setIsProcessingPayment] = useState<boolean>(false);
  const [submittedOrder, setSubmittedOrder] = useState<SubmittedOrder | null>(null);
  const [confirmAction, setConfirmAction] = useState<ConfirmAction>(null);
  const stepHeadingRef = useRef<HTMLHeadingElement>(null);
  const errorSummaryRef = useRef<HTMLDivElement>(null);
  const confirmDialogRef = useRef<HTMLDialogElement>(null);
  const confirmTriggerRef = useRef<HTMLElement | null>(null);
  const prevStepRef = useRef<number>(savedStep);
  const paymentTimerRef = useRef<number | null>(null);
  const hasValidatedRestoredStepRef = useRef<boolean>(false);

  useEffect(() => {
    const dialog = confirmDialogRef.current;
    if (!dialog) return;

    if (confirmAction) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
      const trigger = confirmTriggerRef.current;
      confirmTriggerRef.current = null;
      if (trigger && trigger.isConnected) {
        trigger.focus();
      } else {
        stepHeadingRef.current?.focus();
      }
    }
  }, [confirmAction]);

  useEffect(() => {
    const docParam = searchParams.get('doc');
    if (isCertificateType(docParam)) {
      if (draft.certificateType === null) {
        hasValidatedRestoredStepRef.current = true;
        updateOrder({ certificateType: docParam });
        setStep(0);
      } else if (draft.certificateType !== docParam) {
        setConfirmAction({ type: 'replace_doc', doc: docParam });
      }
      setErrors({});
      setSearchParams({}, { replace: true });
    }
  }, [draft.certificateType, searchParams, setSearchParams, updateOrder]);

  useEffect(() => {
    if (step < 9) {
      setSavedStep(step);
    }
  }, [setSavedStep, step]);

  useEffect(() => {
    return () => {
      if (paymentTimerRef.current !== null) {
        window.clearTimeout(paymentTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (prevStepRef.current !== step) {
      stepHeadingRef.current?.focus();
      prevStepRef.current = step;
    }
  }, [step]);

  const selectedCertificate =
    CERTIFICATE_OPTIONS.find((c) => c.id === draft.certificateType) ?? null;
  const isInvalidDeathSelf = draft.certificateType === 'death' && draft.relationship === 'self';

  const focusFirstError = () => {
    window.requestAnimationFrame(() => {
      const invalidControl = document.querySelector<HTMLElement>('[aria-invalid="true"]');
      if (invalidControl) {
        invalidControl.focus();
      } else {
        errorSummaryRef.current?.focus();
      }
    });
  };

  const handleSaveAndExit = () => {
    if (isProcessingPayment) return;
    navigate('/');
  };

  const executeResetDraft = (preselectDoc?: CertificateType) => {
    if (paymentTimerRef.current !== null) {
      window.clearTimeout(paymentTimerRef.current);
      paymentTimerRef.current = null;
    }
    hasValidatedRestoredStepRef.current = true;
    setIsProcessingPayment(false);
    resetOrder();
    if (preselectDoc) {
      updateOrder({ certificateType: preselectDoc });
    }
    setStep(0);
    setErrors({});
    setIsEditingFromReview(false);
    setSubmittedOrder(null);
    setSearchParams({}, { replace: true });
  };

  const handleConfirmDialogAccept = () => {
    if (!confirmAction) return;
    if (confirmAction.type === 'start_fresh') {
      executeResetDraft();
    } else {
      executeResetDraft(confirmAction.doc);
    }
    setConfirmAction(null);
  };

  const handleStartFresh = (trigger: HTMLElement) => {
    if (isProcessingPayment) return;
    confirmTriggerRef.current = trigger;
    setConfirmAction({ type: 'start_fresh' });
  };

  const validateStep = (targetStep: number): Record<string, string> => {
    const nextErrors: Record<string, string> = {};

    if (targetStep === 0) {
      if (!draft.certificateType) {
        nextErrors.certificateType = 'Please select the PSA certificate you need.';
      } else {
        const validPurposes = selectedCertificate?.purposes ?? [];
        if (!draft.details.purpose.trim() || !validPurposes.includes(draft.details.purpose)) {
          nextErrors.purpose = 'Please select the purpose of your request.';
        }
      }
      if (
        !Number.isInteger(draft.details.copies) ||
        draft.details.copies < 1 ||
        draft.details.copies > 5
      ) {
        nextErrors.copies = 'Please choose between 1 and 5 copies.';
      }
    }

    if (targetStep === 1) {
      if (!draft.relationship) {
        nextErrors.relationship = 'Please select who this certificate is for.';
      } else if (draft.certificateType === 'death' && draft.relationship === 'self') {
        nextErrors.relationship =
          'A Death Certificate cannot be requested for "Myself". Please choose an eligible family member or authorized representative.';
      }
    }

    if (targetStep === 2 && !draft.receivingMethod) {
      nextErrors.receivingMethod = 'Please choose how you would like to receive your certificate.';
    }

    if (targetStep === 3) {
      const {
        ownerName,
        sexAtBirth,
        dateOfEvent,
        placeOfEvent,
        motherMaidenName,
        spouseName,
      } = draft.details;
      if (!ownerName.firstName.trim()) {
        nextErrors.firstName = 'Please enter the first name.';
      }
      if (!ownerName.noMiddleName && !ownerName.middleName.trim()) {
        nextErrors.middleName = 'Please enter the middle name or check "No middle name".';
      }
      if (!ownerName.lastName.trim()) {
        nextErrors.lastName = 'Please enter the last name.';
      }
      if (!sexAtBirth) {
        nextErrors.sexAtBirth = 'Please select sex recorded at birth.';
      }
      if (!isValidIsoDate(dateOfEvent)) {
        nextErrors.dateOfEvent = 'Please select a valid event date.';
      }
      if (!placeOfEvent.trim()) {
        nextErrors.placeOfEvent = 'Please enter the city/municipality and province.';
      }
      if (draft.certificateType === 'birth' && !(motherMaidenName ?? '').trim()) {
        nextErrors.motherMaidenName = "Please enter the mother's maiden full name.";
      }
      if (draft.certificateType === 'marriage' && !(spouseName ?? '').trim()) {
        nextErrors.spouseName = "Please enter the spouse's full name.";
      }
    }

    if (targetStep === 4) {
      const { fullName, mobileNumber, email, dateOfBirth } = draft.contact;
      const trimmedPhone = mobileNumber.trim();
      const normalizedPhone = trimmedPhone.replace(/[\s-]/g, '');
      const isValidPhone =
        /^\+?[\d\s-]+$/.test(trimmedPhone) &&
        /^(?:\+639\d{9}|09\d{9}|9\d{9})$/.test(normalizedPhone);
      const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());

      if (!fullName.trim()) {
        nextErrors.contactFullName = "Please enter the requester's full name.";
      }
      if (!isValidPhone) {
        nextErrors.mobileNumber =
          'Please enter a valid Philippine mobile number (e.g. 09171234567 or +639171234567).';
      }
      if (!isValidEmail) {
        nextErrors.email = 'Please enter a valid email address.';
      }
      if (!isValidIsoDate(dateOfBirth)) {
        nextErrors.contactDob = "Please enter a valid requester's date of birth.";
      } else if (!isAtLeast18(dateOfBirth)) {
        nextErrors.contactDob =
          'Requesters must be at least 18 years old to submit a PSA certificate request.';
      }
    }

    if (targetStep === 5) {
      const method = draft.receivingMethod ?? 'home_delivery';
      if (method === 'home_delivery') {
        if (!draft.delivery.houseStreet.trim()) {
          nextErrors.houseStreet = 'Please enter the house number and street.';
        }
        if (!draft.delivery.barangay.trim()) {
          nextErrors.barangay = 'Please enter the barangay.';
        }
        if (!draft.delivery.cityMunicipality.trim()) {
          nextErrors.cityMunicipality = 'Please enter the city or municipality.';
        }
        if (!draft.delivery.province.trim()) {
          nextErrors.province = 'Please enter the province.';
        }
        if (!/^\d{4}$/.test(draft.delivery.postalCode.trim())) {
          nextErrors.postalCode = 'Please enter a valid 4-digit postal code.';
        }
      } else if (method === 'branch_pickup') {
        if (!PICKUP_BRANCHES.includes(draft.delivery.pickupBranch)) {
          nextErrors.pickupBranch = 'Please choose a valid pickup branch.';
        }
      } else if (method === 'international') {
        if (!draft.delivery.destinationCountry.trim()) {
          nextErrors.destinationCountry = 'Please enter your destination country.';
        }
        if (!draft.delivery.courierAcknowledged) {
          nextErrors.courierAcknowledged =
            'Please confirm that you understand international courier booking is self-arranged.';
        }
      }
    }

    if (targetStep === 6 && !draft.isVerified) {
      nextErrors.verification = 'Please complete the demo identity verification before continuing.';
    }

    if (targetStep === 7) {
      if (!draft.agreements.accuracyConfirmed) {
        nextErrors.accuracyConfirmed = 'Please confirm that your details are accurate.';
      }
      if (!draft.agreements.termsAccepted) {
        nextErrors.termsAccepted = 'Please accept the User Agreement and Privacy Policy.';
      }
    }

    if (targetStep === 8 && !draft.paymentMethod) {
      nextErrors.paymentMethod = 'Please choose a payment method to continue.';
    }

    return nextErrors;
  };

  const findFirstInvalidStep = (maxExclusiveStep = 7): number | null => {
    for (let idx = 0; idx < maxExclusiveStep; idx += 1) {
      if (Object.keys(validateStep(idx)).length > 0) {
        return idx;
      }
    }
    return null;
  };

  useEffect(() => {
    if (hasValidatedRestoredStepRef.current) return;
    hasValidatedRestoredStepRef.current = true;
    if (step > 0 && step < 9) {
      const firstInvalid = findFirstInvalidStep(step);
      if (firstInvalid !== null) {
        setStep(firstInvalid);
      }
    }
  });

  const handleSubmitPayment = () => {
    if (isProcessingPayment) return;

    const firstInvalidPrerequisite = findFirstInvalidStep(8);
    if (firstInvalidPrerequisite !== null) {
      const prereqErrors = validateStep(firstInvalidPrerequisite);
      setStep(firstInvalidPrerequisite);
      setErrors(prereqErrors);
      focusFirstError();
      return;
    }

    const stepErrors = validateStep(8);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      focusFirstError();
      return;
    }

    setErrors({});
    setIsProcessingPayment(true);

    const certType = draft.certificateType ?? 'birth';
    const rel = draft.relationship ?? 'self';
    const recMethod = draft.receivingMethod ?? 'home_delivery';
    const payMethod = draft.paymentMethod ?? 'gcash';
    const unitPrice = getUnitPrice(certType, recMethod);
    const totalAmount = unitPrice * draft.details.copies;
    const recOption = RECEIVING_OPTIONS.find((r) => r.id === recMethod);
    const ownerDisplayName = [
      draft.details.ownerName.firstName,
      draft.details.ownerName.noMiddleName ? '' : draft.details.ownerName.middleName,
      draft.details.ownerName.lastName,
    ]
      .map((part) => part.trim())
      .filter(Boolean)
      .join(' ');
    const randomSix = String(Math.floor(100000 + Math.random() * 900000));

    const completedOrder: SubmittedOrder = {
      referenceNumber: `PSA-2026-${randomSix}`,
      submittedAt: new Date().toISOString(),
      certificateType: certType,
      relationship: rel,
      receivingMethod: recMethod,
      ownerDisplayName: ownerDisplayName || draft.contact.fullName.trim(),
      contactEmail: draft.contact.email.trim(),
      contactMobile: draft.contact.mobileNumber.trim(),
      paymentMethod: payMethod,
      copies: draft.details.copies,
      unitPrice,
      totalAmount,
      estimatedDelivery: recOption?.typicalTime ?? '3–8 working days after PSA release',
      stageIndex: 0,
    };

    paymentTimerRef.current = window.setTimeout(() => {
      saveSubmittedOrder(completedOrder);
      setSubmittedOrder(completedOrder);
      resetOrder();
      setIsProcessingPayment(false);
      setIsEditingFromReview(false);
      setStep(9);
      paymentTimerRef.current = null;
    }, 600);
  };

  const handleContinue = () => {
    if (step === 8) {
      handleSubmitPayment();
      return;
    }

    const stepErrors = validateStep(step);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      focusFirstError();
      return;
    }

    setErrors({});
    if (isEditingFromReview && step < 7) {
      const firstInvalid = findFirstInvalidStep();
      if (firstInvalid === null) {
        setIsEditingFromReview(false);
        setStep(7);
        return;
      }
      setStep(firstInvalid);
      return;
    }

    setStep((prev) => Math.min(prev + 1, 8));
  };

  const handleReturnToReview = () => {
    const stepErrors = validateStep(step);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      focusFirstError();
      return;
    }

    setErrors({});
    const firstInvalid = findFirstInvalidStep();
    if (firstInvalid !== null) {
      setStep(firstInvalid);
      return;
    }

    setIsEditingFromReview(false);
    setStep(7);
  };

  const handleEditStep = (targetStep: number) => {
    setErrors({});
    setIsEditingFromReview(true);
    setStep(targetStep);
  };

  const handleBack = () => {
    setErrors({});
    setStep((prev) => Math.max(prev - 1, 0));
  };

  const clearError = (field: string) => {
    setErrors((prev) => {
      if (!(field in prev)) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const errorEntries = Object.values(errors);
  const hasSavedProgress =
    step > 0 ||
    draft.certificateType !== null ||
    draft.details.purpose.trim() !== '' ||
    draft.details.copies !== 1;

  return (
    <div className="flex min-h-screen flex-col bg-surface-subtle text-text-primary">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-action-primary focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-text-on-dark"
      >
        Skip to main content
      </a>

      {/* Focused White Wizard Header */}
      <header className="sticky top-0 z-30 border-b border-border-subtle bg-surface-page">
        <div className="mx-auto flex max-w-[780px] items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link
            to="/"
            className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg hover:opacity-85"
          >
            <img src={psaLogoImg} alt="" className="h-9 w-9 shrink-0 object-contain" />
            <img
              src={psaHelplineLogo}
              alt="PSAHelpline.ph"
              className="h-5 w-auto shrink-0 sm:h-6"
            />
          </Link>

          <button
            type="button"
            disabled={isProcessingPayment}
            onClick={handleSaveAndExit}
            className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-border-control bg-surface-card px-4 py-2 text-xs font-semibold text-text-primary transition-colors hover:bg-surface-tint disabled:cursor-not-allowed disabled:border-border-subtle disabled:bg-surface-subtle disabled:text-text-secondary"
          >
            Save and Exit
          </button>
        </div>
      </header>

      <main id="main-content" className="mx-auto w-full max-w-[780px] flex-1 px-4 py-8 sm:px-6">
        {step < 9 && <Stepper currentStep={step} />}

        {step < 9 && (hasSavedProgress || draftStorageError) && (
          <div
            role={draftStorageError ? 'alert' : undefined}
            className={`mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border px-4 py-2.5 text-xs ${
              draftStorageError
                ? 'border-amber-300 bg-status-warning-bg text-status-warning-text'
                : 'border-border-brand bg-surface-tint text-text-primary'
            }`}
          >
            <span>
              {draftStorageError
                ? 'Browser storage is unavailable — your progress cannot be saved across reloads.'
                : 'Progress is saved automatically in this browser.'}
            </span>
            {hasSavedProgress && (
              <button
                type="button"
                disabled={isProcessingPayment}
                onClick={(event) => handleStartFresh(event.currentTarget)}
                className="inline-flex min-h-[44px] items-center rounded px-2 font-semibold text-action-primary underline underline-offset-4 hover:text-action-primary-hover disabled:cursor-not-allowed disabled:text-text-secondary"
              >
                Start fresh
              </button>
            )}
          </div>
        )}

        <div className="mt-6 rounded-xl border border-border-subtle bg-surface-card p-6 sm:p-8">
          {step < 9 && (
            <p className="mb-4 text-xs text-text-secondary">
              <span className="font-semibold text-status-error-text" aria-hidden="true">
                *
              </span>{' '}
              Required field
            </p>
          )}

          {errorEntries.length > 0 && (
            <div
              ref={errorSummaryRef}
              tabIndex={-1}
              role="alert"
              className="mb-6 rounded-xl border border-red-300 bg-status-error-bg p-4 text-sm text-status-error-text focus:outline-none"
            >
              <div className="flex items-start gap-2.5">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold">Please review the highlighted fields before continuing.</p>
                  <p className="mt-0.5 text-xs">
                    {errorEntries.length === 1
                      ? errorEntries[0]
                      : `${errorEntries.length} fields require attention below.`}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Step 0: Document Selection */}
          {step === 0 && (
            <div>
              <h1
                ref={stepHeadingRef}
                tabIndex={-1}
                className="font-heading text-2xl font-bold tracking-tight text-text-primary focus:outline-none sm:text-[28px] sm:leading-9"
              >
                What document do you need?
              </h1>
              <p className="mt-1.5 text-sm text-text-secondary">
                You can request one certificate type at a time. Select an option below to see
                upfront unit pricing.
              </p>

              <fieldset className="mt-6">
                <legend className="mb-3 text-sm font-semibold text-text-primary">
                  Select a PSA certificate
                  <span className="ml-1 text-status-error-text" aria-hidden="true">
                    *
                  </span>
                  <span className="sr-only"> (required)</span>
                </legend>
                <div className="space-y-3">
                  {CERTIFICATE_OPTIONS.map((cert) => {
                    const isSelected = draft.certificateType === cert.id;
                    return (
                      <label
                        key={cert.id}
                        className={`flex cursor-pointer items-start gap-3.5 rounded-xl border p-4 transition-colors ${
                          isSelected
                            ? 'border-2 border-action-primary bg-surface-tint'
                            : 'border-border-subtle bg-surface-card hover:border-border-control hover:bg-surface-tint/40'
                        }`}
                      >
                        <input
                          type="radio"
                          name="certificateType"
                          value={cert.id}
                          checked={isSelected}
                          aria-required="true"
                          aria-invalid={Boolean(errors.certificateType)}
                          aria-describedby={
                            errors.certificateType ? 'certificate-type-error' : undefined
                          }
                          onChange={() => {
                            const purposeStillValid = cert.purposes.includes(draft.details.purpose);
                            updateOrder({
                              certificateType: cert.id,
                              ...(purposeStillValid
                                ? {}
                                : { details: { ...draft.details, purpose: '' } }),
                            });
                            setErrors({});
                          }}
                          className="mt-1 h-4 w-4 accent-action-primary"
                        />
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-sm font-bold text-text-primary">{cert.name}</span>
                            <div className="flex items-center gap-2">
                              {isSelected && (
                                <span className="rounded-full bg-action-primary px-2 py-0.5 text-[11px] font-semibold text-text-on-dark">
                                  Selected
                                </span>
                              )}
                              <span className="text-xs font-semibold text-action-primary">
                                From ₱{cert.pickupFee}.00 · Delivery ₱{cert.deliveryFee}.00
                              </span>
                            </div>
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-text-secondary">
                            {cert.description}
                          </p>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              {errors.certificateType && (
                <p
                  id="certificate-type-error"
                  role="alert"
                  className="mt-4 flex items-center gap-1.5 text-sm font-medium text-status-error-text"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{errors.certificateType}</span>
                </p>
              )}

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <FormField
                  label="Purpose of request"
                  htmlFor="request-purpose"
                  required
                  error={errors.purpose}
                >
                  <select
                    id="request-purpose"
                    disabled={!selectedCertificate}
                    value={draft.details.purpose}
                    onChange={(e) => {
                      updateOrder({ details: { ...draft.details, purpose: e.target.value } });
                      clearError('purpose');
                    }}
                    className={SELECT_CLASS}
                  >
                    <option value="">
                      {selectedCertificate ? 'Select a purpose' : 'Select a certificate first'}
                    </option>
                    {(selectedCertificate?.purposes ?? []).map((purpose) => (
                      <option key={purpose} value={purpose}>
                        {purpose}
                      </option>
                    ))}
                  </select>
                </FormField>

                <FormField
                  label="Number of copies"
                  htmlFor="request-copies"
                  required
                  error={errors.copies}
                >
                  <select
                    id="request-copies"
                    value={draft.details.copies}
                    onChange={(e) => {
                      updateOrder({
                        details: { ...draft.details, copies: Number(e.target.value) },
                      });
                      clearError('copies');
                    }}
                    className={SELECT_CLASS}
                  >
                    {[1, 2, 3, 4, 5].map((count) => (
                      <option key={count} value={count}>
                        {count} {count === 1 ? 'copy' : 'copies'}
                      </option>
                    ))}
                  </select>
                </FormField>
              </div>

              {selectedCertificate && (
                <p className="mt-3 text-xs text-text-secondary">
                  Estimated total for {draft.details.copies}{' '}
                  {draft.details.copies === 1 ? 'copy' : 'copies'}:{' '}
                  <span className="font-semibold text-text-primary">
                    ₱{selectedCertificate.pickupFee * draft.details.copies}.00
                  </span>{' '}
                  (Branch Pickup) ·{' '}
                  <span className="font-semibold text-text-primary">
                    ₱{selectedCertificate.deliveryFee * draft.details.copies}.00
                  </span>{' '}
                  (Home Delivery / E-Certificate / International base)
                </p>
              )}
            </div>
          )}

          {/* Step 1: Requester & Eligibility */}
          {step === 1 && (
            <div>
              <h1
                ref={stepHeadingRef}
                tabIndex={-1}
                className="font-heading text-2xl font-bold tracking-tight text-text-primary focus:outline-none sm:text-[28px] sm:leading-9"
              >
                Who is this {selectedCertificate?.name ?? 'PSA certificate'} for?
              </h1>
              <p className="mt-1.5 text-sm text-text-secondary">
                Select your relationship to the certificate owner to confirm request eligibility.
              </p>

              <fieldset className="mt-6">
                <legend className="mb-3 text-sm font-semibold text-text-primary">
                  Relationship to certificate owner
                  <span className="ml-1 text-status-error-text" aria-hidden="true">
                    *
                  </span>
                  <span className="sr-only"> (required)</span>
                </legend>
                <div className="space-y-3">
                  {RELATIONSHIP_OPTIONS.map((option) => {
                    const isSelected = draft.relationship === option.id;
                    return (
                      <label
                        key={option.id}
                        className={`flex cursor-pointer items-start gap-3.5 rounded-xl border p-4 transition-colors ${
                          isSelected
                            ? 'border-2 border-action-primary bg-surface-tint'
                            : 'border-border-subtle bg-surface-card hover:border-border-control hover:bg-surface-tint/40'
                        }`}
                      >
                        <input
                          type="radio"
                          name="relationship"
                          value={option.id}
                          checked={isSelected}
                          aria-required="true"
                          aria-invalid={Boolean(errors.relationship) || isInvalidDeathSelf}
                          aria-describedby={
                            isInvalidDeathSelf
                              ? 'death-self-eligibility-error'
                              : errors.relationship
                                ? 'relationship-error'
                                : undefined
                          }
                          onChange={() => {
                            updateOrder({ relationship: option.id });
                            setErrors({});
                          }}
                          className="mt-1 h-4 w-4 accent-action-primary"
                        />
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-sm font-bold text-text-primary">
                              {option.label}
                            </span>
                            {isSelected && (
                              <span className="rounded-full bg-action-primary px-2 py-0.5 text-[11px] font-semibold text-text-on-dark">
                                Selected
                              </span>
                            )}
                          </div>
                          <span className="mt-0.5 block text-xs text-text-secondary">
                            {option.description}
                          </span>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              {/* Dynamic Eligibility Feedback Banner */}
              {draft.relationship && (
                <div className="mt-5">
                  {isInvalidDeathSelf ? (
                    <div
                      id="death-self-eligibility-error"
                      role="alert"
                      className="flex items-start gap-2.5 rounded-xl border border-red-300 bg-status-error-bg p-4 text-sm text-status-error-text"
                    >
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                      <div>
                        <p className="font-semibold">Not eligible for this selection</p>
                        <p className="mt-0.5 text-xs leading-relaxed">
                          A Death Certificate cannot be requested for &ldquo;Myself&rdquo;. Please
                          select an immediate family member or &ldquo;Someone else&rdquo; as an
                          authorized representative.
                        </p>
                      </div>
                    </div>
                  ) : draft.relationship === 'other' ? (
                    <div className="flex items-start gap-2.5 rounded-xl border border-amber-300 bg-status-warning-bg p-4 text-sm text-status-warning-text">
                      <Info className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                      <div>
                        <p className="font-semibold">Authorized representative requirements</p>
                        <p className="mt-0.5 text-xs leading-relaxed">
                          You must be at least 18 years old, present one valid government-issued ID,
                          and provide a signed authorization letter from the document owner upon
                          release.
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-status-success-bg p-4 text-sm text-status-success-text">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                      <div>
                        <p className="font-semibold">You may request this document.</p>
                        <p className="mt-0.5 text-xs">
                          Requesters must be at least 18 years old and present one valid
                          government-issued ID.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {errors.relationship && !isInvalidDeathSelf && (
                <p
                  id="relationship-error"
                  role="alert"
                  className="mt-4 flex items-center gap-1.5 text-sm font-medium text-status-error-text"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{errors.relationship}</span>
                </p>
              )}
            </div>
          )}

          {/* Step 2: Receiving / Fulfillment Option */}
          {step === 2 && (
            <div>
              <h1
                ref={stepHeadingRef}
                tabIndex={-1}
                className="font-heading text-2xl font-bold tracking-tight text-text-primary focus:outline-none sm:text-[28px] sm:leading-9"
              >
                How would you like to receive it?
              </h1>
              <p className="mt-1.5 text-sm text-text-secondary">
                Compare total per-copy fees and timelines for your{' '}
                <span className="font-semibold text-text-primary">
                  {selectedCertificate?.name ?? 'PSA certificate'}
                </span>
                .
              </p>

              <fieldset className="mt-6">
                <legend className="mb-3 text-sm font-semibold text-text-primary">
                  Receiving method
                  <span className="ml-1 text-status-error-text" aria-hidden="true">
                    *
                  </span>
                  <span className="sr-only"> (required)</span>
                </legend>
                <div className="space-y-3">
                  {RECEIVING_OPTIONS.map((option) => {
                    const isSelected = draft.receivingMethod === option.id;
                    const unitFee = getUnitPrice(draft.certificateType ?? 'birth', option.id);
                    const isInternational = option.id === 'international';

                    return (
                      <label
                        key={option.id}
                        className={`flex cursor-pointer items-start gap-3.5 rounded-xl border p-4 transition-colors ${
                          isSelected
                            ? 'border-2 border-action-primary bg-surface-tint'
                            : 'border-border-subtle bg-surface-card hover:border-border-control hover:bg-surface-tint/40'
                        }`}
                      >
                        <input
                          type="radio"
                          name="receivingMethod"
                          value={option.id}
                          checked={isSelected}
                          aria-required="true"
                          aria-invalid={Boolean(errors.receivingMethod)}
                          aria-describedby={
                            errors.receivingMethod ? 'receiving-method-error' : undefined
                          }
                          onChange={() => {
                            updateOrder({ receivingMethod: option.id });
                            setErrors({});
                          }}
                          className="mt-1 h-4 w-4 accent-action-primary"
                        />
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-sm font-bold text-text-primary">
                              {option.label}
                            </span>
                            <div className="flex items-center gap-2">
                              {isSelected && (
                                <span className="rounded-full bg-action-primary px-2 py-0.5 text-[11px] font-semibold text-text-on-dark">
                                  Selected
                                </span>
                              )}
                              <span className="text-sm font-bold text-action-primary">
                                {draft.details.copies > 1
                                  ? `₱${unitFee * draft.details.copies}.00 (${draft.details.copies} × ₱${unitFee}.00)`
                                  : `₱${unitFee}.00 / copy`}
                              </span>
                            </div>
                          </div>
                          <p className="mt-1 text-xs text-text-secondary">
                            {option.availability} · {option.typicalTime}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-text-secondary">
                            {option.description}
                          </p>

                          {isInternational && (
                            <div className="mt-2.5 flex items-start gap-2 rounded-lg border border-amber-300 bg-status-warning-bg px-3 py-2 text-xs text-status-warning-text">
                              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                              <span>
                                <strong>Important:</strong> International courier shipping is{' '}
                                <strong>not included</strong>. You must book and pay for your own
                                international courier separately.
                              </span>
                            </div>
                          )}
                        </div>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              {errors.receivingMethod && (
                <p
                  id="receiving-method-error"
                  role="alert"
                  className="mt-4 flex items-center gap-1.5 text-sm font-medium text-status-error-text"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{errors.receivingMethod}</span>
                </p>
              )}
            </div>
          )}

          {/* Steps 3–6: Certificate Details, Contact, Delivery & Demo Verification */}
          {step >= 3 && step <= 6 && (
            <OrderMiddleSteps
              step={step}
              draft={draft}
              selectedCertificate={selectedCertificate}
              errors={errors}
              stepHeadingRef={stepHeadingRef}
              updateOrder={updateOrder}
              clearError={clearError}
            />
          )}

          {/* Steps 7–9: Review, Simulated Payment & Confirmation */}
          {step >= 7 && (
            <OrderFinalSteps
              step={step}
              draft={draft}
              submittedOrder={submittedOrder}
              isProcessingPayment={isProcessingPayment}
              errors={errors}
              stepHeadingRef={stepHeadingRef}
              updateOrder={updateOrder}
              clearError={clearError}
              onEditStep={handleEditStep}
            />
          )}

          {/* Wizard Navigation Footer */}
          {step < 9 && (
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-6">
              {step > 0 ? (
                <button
                  type="button"
                  disabled={isProcessingPayment}
                  onClick={handleBack}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-border-control bg-surface-card px-5 py-2.5 text-sm font-semibold text-text-primary transition-colors hover:bg-surface-tint disabled:cursor-not-allowed disabled:border-border-subtle disabled:bg-surface-subtle disabled:text-text-secondary"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Back</span>
                </button>
              ) : (
                <div />
              )}

              <div className="flex flex-wrap items-center gap-3">
                {isEditingFromReview && step < 7 && (
                  <button
                    type="button"
                    onClick={handleReturnToReview}
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-border-brand bg-surface-tint px-4 py-2.5 text-sm font-semibold text-action-primary transition-colors hover:bg-border-brand/30"
                  >
                    <span>Return to Review</span>
                  </button>
                )}

                <button
                  type="button"
                  disabled={isProcessingPayment}
                  onClick={handleContinue}
                  className="inline-flex min-h-[48px] min-w-[160px] items-center justify-center gap-2 rounded-lg bg-action-primary px-6 py-2.5 text-sm font-semibold text-text-on-dark transition-colors hover:bg-action-primary-hover active:bg-action-primary-pressed disabled:cursor-not-allowed disabled:bg-border-subtle disabled:text-text-secondary"
                >
                  {isProcessingPayment && (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  )}
                  <span>
                    {step === 7
                      ? 'Proceed to Payment'
                      : step === 8
                        ? isProcessingPayment
                          ? 'Processing demo payment…'
                          : `Pay ₱${getUnitPrice(draft.certificateType ?? 'birth', draft.receivingMethod ?? 'home_delivery') * draft.details.copies}.00`
                        : 'Continue'}
                  </span>
                  {step < 8 && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Accessible Confirmation Dialog (Start Fresh / Replace Saved Draft) */}
      <dialog
        ref={confirmDialogRef}
        aria-labelledby="order-confirm-dialog-title"
        onCancel={(event) => {
          event.preventDefault();
          setConfirmAction(null);
        }}
        onClick={(event) => {
          const dialog = confirmDialogRef.current;
          if (!dialog || event.target !== dialog) return;
          const rect = dialog.getBoundingClientRect();
          const isOutsideBounds =
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom;
          if (isOutsideBounds) {
            setConfirmAction(null);
          }
        }}
        className="m-auto w-[calc(100%-2rem)] max-w-md rounded-xl border border-border-subtle bg-surface-card p-0 text-text-primary shadow-dialog backdrop:bg-text-primary/50"
      >
        {confirmAction && (
          <div className="p-6">
            <h2
              id="order-confirm-dialog-title"
              className="font-heading text-xl font-bold text-text-primary"
            >
              {confirmAction.type === 'start_fresh'
                ? 'Start a fresh request?'
                : 'Replace saved progress?'}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              {confirmAction.type === 'start_fresh'
                ? 'This will clear your saved certificate progress in this browser and return to Step 1.'
                : 'You already have saved progress for another certificate. Replacing it will clear your previous entries and start a new request.'}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmAction(null)}
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-border-control bg-surface-card px-4 py-2 text-sm font-semibold text-text-primary transition-colors hover:bg-surface-tint"
              >
                Keep saved progress
              </button>
              <button
                type="button"
                onClick={handleConfirmDialogAccept}
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-action-primary px-5 py-2 text-sm font-semibold text-text-on-dark transition-colors hover:bg-action-primary-hover active:bg-action-primary-pressed"
              >
                {confirmAction.type === 'start_fresh' ? 'Clear & start fresh' : 'Replace & continue'}
              </button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
