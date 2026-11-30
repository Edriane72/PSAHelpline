import { useEffect, useRef, useState, type RefObject } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  Camera,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import FormField from '../../components/FormField';
import { PICKUP_BRANCHES } from '../../mockData';
import type { CertificateOption, OrderDraft } from '../../types';

interface OrderMiddleStepsProps {
  step: number;
  draft: OrderDraft;
  selectedCertificate: CertificateOption | null;
  errors: Record<string, string>;
  stepHeadingRef: RefObject<HTMLHeadingElement>;
  updateOrder: (patch: Partial<OrderDraft>) => void;
  clearError: (field: string) => void;
}

const INPUT_CLASS =
  'min-h-[48px] w-full rounded-lg border border-border-control bg-surface-card px-3.5 py-2.5 text-base text-text-primary placeholder:text-text-secondary/70 focus:border-action-primary disabled:border-border-subtle disabled:bg-surface-subtle disabled:text-text-secondary';

export default function OrderMiddleSteps({
  step,
  draft,
  selectedCertificate,
  errors,
  stepHeadingRef,
  updateOrder,
  clearError,
}: OrderMiddleStepsProps) {
  const [isVerifying, setIsVerifying] = useState(false);
  const verifyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (verifyTimerRef.current !== null) {
        window.clearTimeout(verifyTimerRef.current);
      }
    };
  }, []);

  const certType = draft.certificateType ?? 'birth';

  const eventDateLabel =
    certType === 'marriage'
      ? 'Date of marriage'
      : certType === 'death'
        ? 'Date of death'
        : 'Date of birth';

  const eventPlaceLabel =
    certType === 'marriage'
      ? 'Place of marriage (City/Municipality, Province)'
      : certType === 'death'
        ? 'Place of death (City/Municipality, Province)'
        : 'Place of birth (City/Municipality, Province)';

  const updateDetails = (patch: Partial<OrderDraft['details']>) => {
    updateOrder({ details: { ...draft.details, ...patch } });
  };

  const updateOwnerName = (patch: Partial<OrderDraft['details']['ownerName']>) => {
    updateDetails({ ownerName: { ...draft.details.ownerName, ...patch } });
  };

  const updateContact = (patch: Partial<OrderDraft['contact']>) => {
    updateOrder({ contact: { ...draft.contact, ...patch } });
  };

  const updateDelivery = (patch: Partial<OrderDraft['delivery']>) => {
    updateOrder({ delivery: { ...draft.delivery, ...patch } });
  };

  const handleSameAsOwnerToggle = (checked: boolean) => {
    if (checked) {
      const { firstName, middleName, noMiddleName, lastName } = draft.details.ownerName;
      const assembledName = [firstName, noMiddleName ? '' : middleName, lastName]
        .map((part) => part.trim())
        .filter(Boolean)
        .join(' ');
      const ownerDob =
        certType === 'birth' || certType === 'cenomar' || certType === 'cenodeath'
          ? draft.details.dateOfEvent
          : draft.contact.dateOfBirth;

      updateContact({
        sameAsOwner: true,
        fullName: assembledName || draft.contact.fullName,
        dateOfBirth: ownerDob,
      });
      clearError('contactFullName');
      if (ownerDob) clearError('contactDob');
    } else {
      updateContact({ sameAsOwner: false });
    }
  };

  const handleBeginVerification = () => {
    if (isVerifying || draft.isVerified) return;
    setIsVerifying(true);
    clearError('verification');

    verifyTimerRef.current = window.setTimeout(() => {
      setIsVerifying(false);
      updateOrder({ isVerified: true });
      verifyTimerRef.current = null;
    }, 600);
  };

  // Step 3: Certificate Details (Shared Form + Lightweight Conditionals)
  if (step === 3) {
    return (
      <div>
        <h1
          ref={stepHeadingRef}
          tabIndex={-1}
          className="font-heading text-2xl font-bold tracking-tight text-text-primary focus:outline-none sm:text-[28px] sm:leading-9"
        >
          Enter the information shown on the {selectedCertificate?.name ?? 'certificate'}
        </h1>
        <p className="mt-1.5 text-sm text-text-secondary">
          Enter details accurately as registered with the PSA to avoid processing delays.
        </p>

        <div className="mt-6 space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField
              label="First name"
              htmlFor="owner-first-name"
              required
              error={errors.firstName}
            >
              <input
                id="owner-first-name"
                type="text"
                value={draft.details.ownerName.firstName}
                onChange={(e) => {
                  updateOwnerName({ firstName: e.target.value });
                  clearError('firstName');
                }}
                placeholder="e.g. Juan"
                className={INPUT_CLASS}
              />
            </FormField>

            <FormField label="Last name" htmlFor="owner-last-name" required error={errors.lastName}>
              <input
                id="owner-last-name"
                type="text"
                value={draft.details.ownerName.lastName}
                onChange={(e) => {
                  updateOwnerName({ lastName: e.target.value });
                  clearError('lastName');
                }}
                placeholder="e.g. Dela Cruz"
                className={INPUT_CLASS}
              />
            </FormField>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 sm:items-end">
            <FormField
              label="Middle name"
              htmlFor="owner-middle-name"
              required={!draft.details.ownerName.noMiddleName}
              error={errors.middleName}
            >
              <input
                id="owner-middle-name"
                type="text"
                disabled={draft.details.ownerName.noMiddleName}
                value={draft.details.ownerName.middleName}
                onChange={(e) => {
                  updateOwnerName({ middleName: e.target.value });
                  clearError('middleName');
                }}
                placeholder="e.g. Mercado"
                className={INPUT_CLASS}
              />
            </FormField>

            <label className="flex min-h-[48px] cursor-pointer items-center gap-2.5 text-sm font-medium text-text-primary">
              <input
                type="checkbox"
                checked={draft.details.ownerName.noMiddleName}
                onChange={(e) => {
                  updateOwnerName({
                    noMiddleName: e.target.checked,
                    middleName: e.target.checked ? '' : draft.details.ownerName.middleName,
                  });
                  clearError('middleName');
                }}
                className="h-4 w-4 rounded border-border-control text-action-primary accent-action-primary"
              />
              <span>No middle name</span>
            </label>
          </div>

          <fieldset>
            <legend className="text-sm font-semibold text-text-primary">
              Sex recorded at birth
              <span className="ml-1 text-status-error-text" aria-hidden="true">
                *
              </span>
              <span className="sr-only"> (required)</span>
            </legend>
            <div className="mt-2 flex flex-wrap gap-3">
              {(['male', 'female'] as const).map((sex) => {
                const isSelected = draft.details.sexAtBirth === sex;
                return (
                  <label
                    key={sex}
                    className={`flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded-lg border px-4 py-2.5 text-sm font-semibold transition-colors ${
                      isSelected
                        ? 'border-2 border-action-primary bg-surface-tint text-action-primary'
                        : 'border-border-control bg-surface-card text-text-primary hover:bg-surface-tint/50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="sexAtBirth"
                      value={sex}
                      checked={isSelected}
                      aria-required="true"
                      aria-invalid={Boolean(errors.sexAtBirth)}
                      aria-describedby={errors.sexAtBirth ? 'sex-at-birth-error' : undefined}
                      onChange={() => {
                        updateDetails({ sexAtBirth: sex });
                        clearError('sexAtBirth');
                      }}
                      className="h-4 w-4 accent-action-primary"
                    />
                    <span className="capitalize">{sex}</span>
                  </label>
                );
              })}
            </div>
            {errors.sexAtBirth && (
              <p
                id="sex-at-birth-error"
                role="alert"
                className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-status-error-text"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.sexAtBirth}</span>
              </p>
            )}
          </fieldset>

          <div className="grid gap-4 sm:grid-cols-2">
            <FormField
              label={eventDateLabel}
              htmlFor="event-date"
              required
              error={errors.dateOfEvent}
            >
              <input
                id="event-date"
                type="date"
                value={draft.details.dateOfEvent}
                onChange={(e) => {
                  updateDetails({ dateOfEvent: e.target.value });
                  clearError('dateOfEvent');
                }}
                className={INPUT_CLASS}
              />
            </FormField>

            <FormField
              label={eventPlaceLabel}
              htmlFor="event-place"
              required
              error={errors.placeOfEvent}
            >
              <input
                id="event-place"
                type="text"
                value={draft.details.placeOfEvent}
                onChange={(e) => {
                  updateDetails({ placeOfEvent: e.target.value });
                  clearError('placeOfEvent');
                }}
                placeholder="e.g. Quezon City, Metro Manila"
                className={INPUT_CLASS}
              />
            </FormField>
          </div>

          {certType === 'birth' && (
            <div className="grid gap-4 rounded-xl border border-border-subtle bg-surface-subtle p-4 sm:grid-cols-2">
              <FormField
                label="Mother's maiden full name"
                htmlFor="mother-maiden-name"
                required
                error={errors.motherMaidenName}
              >
                <input
                  id="mother-maiden-name"
                  type="text"
                  value={draft.details.motherMaidenName ?? ''}
                  onChange={(e) => {
                    updateDetails({ motherMaidenName: e.target.value });
                    clearError('motherMaidenName');
                  }}
                  placeholder="e.g. Maria Santos Reyes"
                  className={INPUT_CLASS}
                />
              </FormField>

              <FormField
                label="Father's full name"
                htmlFor="father-name"
                hint="Optional if not listed on the birth certificate"
              >
                <input
                  id="father-name"
                  type="text"
                  value={draft.details.fatherName ?? ''}
                  onChange={(e) => updateDetails({ fatherName: e.target.value })}
                  placeholder="e.g. Roberto Dela Cruz"
                  className={INPUT_CLASS}
                />
              </FormField>
            </div>
          )}

          {certType === 'marriage' && (
            <div className="rounded-xl border border-border-subtle bg-surface-subtle p-4">
              <FormField
                label="Spouse's full name (maiden name for wife)"
                htmlFor="spouse-name"
                required
                error={errors.spouseName}
              >
                <input
                  id="spouse-name"
                  type="text"
                  value={draft.details.spouseName ?? ''}
                  onChange={(e) => {
                    updateDetails({ spouseName: e.target.value });
                    clearError('spouseName');
                  }}
                  placeholder="e.g. Elena Cruz Santos"
                  className={INPUT_CLASS}
                />
              </FormField>
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <FormField
              label="Purpose of request"
              htmlFor="request-purpose"
              required
              error={errors.purpose}
            >
              <select
                id="request-purpose"
                value={draft.details.purpose}
                onChange={(e) => {
                  updateDetails({ purpose: e.target.value });
                  clearError('purpose');
                }}
                className={INPUT_CLASS}
              >
                <option value="">Select a purpose</option>
                {(selectedCertificate?.purposes ?? []).map((purpose) => (
                  <option key={purpose} value={purpose}>
                    {purpose}
                  </option>
                ))}
              </select>
            </FormField>

            <FormField label="Number of copies" htmlFor="request-copies" required>
              <select
                id="request-copies"
                value={draft.details.copies}
                onChange={(e) => updateDetails({ copies: Number(e.target.value) })}
                className={INPUT_CLASS}
              >
                {[1, 2, 3, 4, 5].map((count) => (
                  <option key={count} value={count}>
                    {count} {count === 1 ? 'copy' : 'copies'}
                  </option>
                ))}
              </select>
            </FormField>
          </div>
        </div>
      </div>
    );
  }

  // Step 4: Contact Information
  if (step === 4) {
    return (
      <div>
        <h1
          ref={stepHeadingRef}
          tabIndex={-1}
          className="font-heading text-2xl font-bold tracking-tight text-text-primary focus:outline-none sm:text-[28px] sm:leading-9"
        >
          How can we contact you?
        </h1>
        <p className="mt-1.5 text-sm text-text-secondary">
          We will send your Reference Number, payment instructions, and delivery updates to these
          details.
        </p>

        <div className="mt-6 space-y-5">
          <label className="flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded-xl border border-border-subtle bg-surface-subtle px-4 py-3 text-sm font-semibold text-text-primary">
            <input
              type="checkbox"
              checked={draft.contact.sameAsOwner}
              onChange={(e) => handleSameAsOwnerToggle(e.target.checked)}
              className="h-4 w-4 rounded border-border-control accent-action-primary"
            />
            <span>My information is the same as the certificate owner</span>
          </label>

          <FormField
            label="Requester's full name"
            htmlFor="contact-full-name"
            required
            error={errors.contactFullName}
          >
            <input
              id="contact-full-name"
              type="text"
              value={draft.contact.fullName}
              onChange={(e) => {
                updateContact({ fullName: e.target.value });
                clearError('contactFullName');
              }}
              placeholder="e.g. Juan Mercado Dela Cruz"
              className={INPUT_CLASS}
            />
          </FormField>

          <div className="grid gap-4 sm:grid-cols-2">
            <FormField
              label="Mobile number"
              htmlFor="contact-mobile"
              required
              hint="Used for order and delivery updates (e.g. 09171234567)"
              error={errors.mobileNumber}
            >
              <input
                id="contact-mobile"
                type="tel"
                value={draft.contact.mobileNumber}
                onChange={(e) => {
                  updateContact({ mobileNumber: e.target.value });
                  clearError('mobileNumber');
                }}
                placeholder="09171234567"
                className={INPUT_CLASS}
              />
            </FormField>

            <FormField
              label="Email address"
              htmlFor="contact-email"
              required
              hint="Used for confirmation and your digital receipt"
              error={errors.email}
            >
              <input
                id="contact-email"
                type="email"
                value={draft.contact.email}
                onChange={(e) => {
                  updateContact({ email: e.target.value });
                  clearError('email');
                }}
                placeholder="name@example.com"
                className={INPUT_CLASS}
              />
            </FormField>
          </div>

          <FormField
            label="Requester's date of birth"
            htmlFor="contact-dob"
            required
            hint="Requesters must be at least 18 years old"
            error={errors.contactDob}
          >
            <input
              id="contact-dob"
              type="date"
              value={draft.contact.dateOfBirth}
              onChange={(e) => {
                updateContact({ dateOfBirth: e.target.value });
                clearError('contactDob');
              }}
              className={INPUT_CLASS}
            />
          </FormField>
        </div>
      </div>
    );
  }

  // Step 5: Delivery / Fulfillment Details (Lightweight Variants)
  if (step === 5) {
    const method = draft.receivingMethod ?? 'home_delivery';

    return (
      <div>
        <h1
          ref={stepHeadingRef}
          tabIndex={-1}
          className="font-heading text-2xl font-bold tracking-tight text-text-primary focus:outline-none sm:text-[28px] sm:leading-9"
        >
          {method === 'branch_pickup'
            ? 'Choose your pickup branch'
            : method === 'e_certificate'
              ? 'Confirm your E-certificate email'
              : method === 'international'
                ? 'International fulfillment details'
                : 'Where should we deliver the certificate?'}
        </h1>
        <p className="mt-1.5 text-sm text-text-secondary">
          {method === 'branch_pickup'
            ? 'Select the PSAHelpline pickup hub where you will claim your printed certificate.'
            : method === 'e_certificate'
              ? 'Your digitally signed PSA e-certificate will be sent directly to your verified email.'
              : method === 'international'
                ? 'Enter your destination country and confirm the self-arranged courier policy.'
                : 'Enter a complete Philippine delivery address so our authorized courier can reach you.'}
        </p>

        <div className="mt-6 space-y-5">
          {method === 'home_delivery' && (
            <>
              <FormField
                label="House number and street"
                htmlFor="delivery-street"
                required
                error={errors.houseStreet}
              >
                <input
                  id="delivery-street"
                  type="text"
                  value={draft.delivery.houseStreet}
                  onChange={(e) => {
                    updateDelivery({ houseStreet: e.target.value });
                    clearError('houseStreet');
                  }}
                  placeholder="e.g. Unit 1502, One Ayala Tower, Ayala Avenue"
                  className={INPUT_CLASS}
                />
              </FormField>

              <div className="grid gap-4 sm:grid-cols-2">
                <FormField
                  label="Barangay"
                  htmlFor="delivery-barangay"
                  required
                  error={errors.barangay}
                >
                  <input
                    id="delivery-barangay"
                    type="text"
                    value={draft.delivery.barangay}
                    onChange={(e) => {
                      updateDelivery({ barangay: e.target.value });
                      clearError('barangay');
                    }}
                    placeholder="e.g. Barangay San Lorenzo"
                    className={INPUT_CLASS}
                  />
                </FormField>

                <FormField
                  label="City or municipality"
                  htmlFor="delivery-city"
                  required
                  error={errors.cityMunicipality}
                >
                  <input
                    id="delivery-city"
                    type="text"
                    value={draft.delivery.cityMunicipality}
                    onChange={(e) => {
                      updateDelivery({ cityMunicipality: e.target.value });
                      clearError('cityMunicipality');
                    }}
                    placeholder="e.g. Makati City"
                    className={INPUT_CLASS}
                  />
                </FormField>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <FormField
                  label="Province"
                  htmlFor="delivery-province"
                  required
                  error={errors.province}
                >
                  <input
                    id="delivery-province"
                    type="text"
                    value={draft.delivery.province}
                    onChange={(e) => {
                      updateDelivery({ province: e.target.value });
                      clearError('province');
                    }}
                    placeholder="e.g. Metro Manila"
                    className={INPUT_CLASS}
                  />
                </FormField>

                <FormField
                  label="Postal code"
                  htmlFor="delivery-postal"
                  required
                  error={errors.postalCode}
                >
                  <input
                    id="delivery-postal"
                    type="text"
                    inputMode="numeric"
                    maxLength={4}
                    value={draft.delivery.postalCode}
                    onChange={(e) => {
                      updateDelivery({ postalCode: e.target.value });
                      clearError('postalCode');
                    }}
                    placeholder="e.g. 1223"
                    className={INPUT_CLASS}
                  />
                </FormField>
              </div>
            </>
          )}

          {method === 'branch_pickup' && (
            <div className="space-y-4">
              <FormField
                label="Pickup branch"
                htmlFor="pickup-branch"
                required
                error={errors.pickupBranch}
              >
                <select
                  id="pickup-branch"
                  value={draft.delivery.pickupBranch}
                  onChange={(e) => {
                    updateDelivery({ pickupBranch: e.target.value });
                    clearError('pickupBranch');
                  }}
                  className={INPUT_CLASS}
                >
                  <option value="">Select a pickup branch</option>
                  {PICKUP_BRANCHES.map((branch) => (
                    <option key={branch} value={branch}>
                      {branch}
                    </option>
                  ))}
                </select>
              </FormField>

              <div className="flex items-start gap-2.5 rounded-xl border border-border-brand bg-status-info-bg p-4 text-xs text-status-info-text">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-action-primary" aria-hidden="true" />
                <span>
                  Pickup hubs are open Monday to Saturday, 8:00 AM – 5:00 PM. Bring one valid
                  government-issued ID and your Reference Number.
                </span>
              </div>
            </div>
          )}

          {method === 'e_certificate' && (
            <div className="rounded-xl border border-border-brand bg-status-info-bg p-5">
              <div className="flex items-center gap-2 text-sm font-semibold text-text-primary">
                <Mail className="h-4 w-4 text-action-primary" aria-hidden="true" />
                <span>Digital delivery email</span>
              </div>
              <p className="mt-2 text-base font-bold text-text-primary">
                {draft.contact.email || 'No email entered yet'}
              </p>
              <p className="mt-1.5 text-xs text-text-secondary">
                Your official e-certificate PDF link will be sent to this address. Use{' '}
                <strong>Back</strong> if you need to update your email.
              </p>
            </div>
          )}

          {method === 'international' && (
            <div className="space-y-4">
              <div className="flex items-start gap-2.5 rounded-xl border border-amber-300 bg-status-warning-bg p-4 text-sm text-status-warning-text">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold">Self-arranged international courier required</p>
                  <p className="mt-0.5 text-xs leading-relaxed">
                    PSAHelpline does not include international courier shipping at checkout. Once
                    PSA releases your document, you will coordinate pickup with your preferred
                    courier (e.g., DHL, FedEx, or LBC).
                  </p>
                </div>
              </div>

              <FormField
                label="Destination country"
                htmlFor="destination-country"
                required
                error={errors.destinationCountry}
              >
                <input
                  id="destination-country"
                  type="text"
                  value={draft.delivery.destinationCountry}
                  onChange={(e) => {
                    updateDelivery({ destinationCountry: e.target.value });
                    clearError('destinationCountry');
                  }}
                  placeholder="e.g. United Arab Emirates, Canada, Japan"
                  className={INPUT_CLASS}
                />
              </FormField>

              <div>
                <label className="flex min-h-[48px] cursor-pointer items-start gap-2.5 rounded-xl border border-border-subtle bg-surface-subtle p-4 text-sm text-text-primary">
                  <input
                    type="checkbox"
                    checked={draft.delivery.courierAcknowledged}
                    aria-required="true"
                    aria-invalid={Boolean(errors.courierAcknowledged)}
                    aria-describedby={
                      errors.courierAcknowledged ? 'courier-acknowledged-error' : undefined
                    }
                    onChange={(e) => {
                      updateDelivery({ courierAcknowledged: e.target.checked });
                      clearError('courierAcknowledged');
                    }}
                    className="mt-0.5 h-4 w-4 rounded border-border-control accent-action-primary"
                  />
                  <span>
                    I understand that international courier booking and shipping fees are not
                    included and must be arranged separately.
                    <span className="ml-1 text-status-error-text" aria-hidden="true">
                      *
                    </span>
                    <span className="sr-only"> (required)</span>
                  </span>
                </label>
                {errors.courierAcknowledged && (
                  <p
                    id="courier-acknowledged-error"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-status-error-text"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.courierAcknowledged}</span>
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Step 6: Identity Verification (Inline Demo Card)
  return (
    <div>
      <h1
        ref={stepHeadingRef}
        tabIndex={-1}
        className="font-heading text-2xl font-bold tracking-tight text-text-primary focus:outline-none sm:text-[28px] sm:leading-9"
      >
        Verify your identity
      </h1>
      <p className="mt-1.5 text-sm text-text-secondary">
        This protects your civil registry certificate from unauthorized access.
      </p>

      <div className="mt-6 rounded-xl border border-border-subtle bg-surface-subtle p-6">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-surface-tint text-action-primary">
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-heading text-base font-bold text-text-primary">
              What you will need
            </h2>
            <ul className="mt-2 space-y-1.5 text-sm text-text-secondary">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-action-primary" aria-hidden="true" />
                <span>One accepted government-issued ID</span>
              </li>
              <li className="flex items-center gap-2">
                <Camera className="h-4 w-4 text-action-primary" aria-hidden="true" />
                <span>A device with a working camera</span>
              </li>
            </ul>
            <p className="mt-3 text-xs text-text-secondary">
              Demo Prototype Notice: No real camera capture or ID upload occurs in this HCI
              prototype. Click below to simulate identity verification.
            </p>
          </div>
        </div>

        <div className="mt-6">
          {draft.isVerified ? (
            <div
              role="status"
              className="flex items-center gap-2.5 rounded-xl border border-emerald-200 bg-status-success-bg px-4 py-3 text-sm font-semibold text-status-success-text"
            >
              <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>Identity Verified (Demo) — You may continue to review your request.</span>
            </div>
          ) : (
            <button
              type="button"
              disabled={isVerifying}
              onClick={handleBeginVerification}
              className="inline-flex min-h-[48px] min-w-[190px] items-center justify-center gap-2 rounded-lg bg-action-primary px-5 py-2.5 text-sm font-semibold text-text-on-dark transition-colors hover:bg-action-primary-hover active:bg-action-primary-pressed disabled:cursor-not-allowed disabled:bg-border-subtle disabled:text-text-secondary"
            >
              {isVerifying && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
              <span>{isVerifying ? 'Verifying (Demo)...' : 'Begin Verification'}</span>
            </button>
          )}
        </div>
      </div>

      {errors.verification && (
        <p
          role="alert"
          className="mt-4 flex items-center gap-1.5 text-sm font-medium text-status-error-text"
        >
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{errors.verification}</span>
        </p>
      )}
    </div>
  );
}
