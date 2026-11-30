import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Clock, CreditCard, ShieldCheck, X } from 'lucide-react';
import type { CertificateOption } from '../types';

interface DocumentModalProps {
  certificate: CertificateOption | null;
  triggerElement: HTMLElement | null;
  onClose: () => void;
}

export default function DocumentModal({
  certificate,
  triggerElement,
  onClose,
}: DocumentModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (!certificate) {
      if (dialog.open) {
        dialog.close();
      }
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    if (!dialog.open) {
      dialog.showModal();
    }
    closeButtonRef.current?.focus();

    return () => {
      if (dialog.open) {
        dialog.close();
      }
      document.body.style.overflow = previousOverflow;
      triggerElement?.focus();
    };
  }, [certificate, triggerElement]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="document-modal-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) {
          onClose();
        }
      }}
      className="m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-xl border border-border-subtle bg-surface-card p-0 text-text-primary shadow-dialog backdrop:bg-text-primary/50"
    >
      {certificate && (
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4 border-b border-border-subtle pb-4">
            <div>
              <span className="inline-block rounded-full bg-surface-tint px-3 py-1 text-xs font-semibold text-status-success-text">
                PSA Civil Registry Document
              </span>
              <h2
                id="document-modal-title"
                className="mt-2 font-heading text-2xl font-bold text-text-primary"
              >
                {certificate.name}
              </h2>
              <p className="mt-1 text-sm text-text-secondary">{certificate.description}</p>
            </div>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close document details"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-border-subtle text-text-primary transition-colors hover:bg-surface-tint"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-border-subtle bg-surface-subtle p-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-text-secondary">
                <CreditCard className="h-4 w-4 text-action-primary" aria-hidden="true" />
                <span>Unit Fees</span>
              </div>
              <p className="mt-2 text-sm text-text-primary">
                <span className="font-semibold">₱{certificate.deliveryFee}.00</span> — Home Delivery
                / E-Certificate / International base
              </p>
              <p className="mt-1 text-sm text-text-primary">
                <span className="font-semibold">₱{certificate.pickupFee}.00</span> — Branch Pickup
              </p>
            </div>

            <div className="rounded-xl border border-border-subtle bg-surface-subtle p-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-text-secondary">
                <Clock className="h-4 w-4 text-action-primary" aria-hidden="true" />
                <span>Typical Processing</span>
              </div>
              <p className="mt-2 text-sm font-semibold text-text-primary">
                {certificate.processingTime}
              </p>
              <p className="mt-1 text-xs text-text-secondary">
                Additional PSA verification time may apply for late registrations.
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-5">
            <div>
              <h3 className="flex items-center gap-2 text-sm font-bold text-text-primary">
                <ShieldCheck className="h-4 w-4 text-action-primary" aria-hidden="true" />
                <span>Who May Request</span>
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                {certificate.eligibilitySummary}
              </p>
            </div>

            <div>
              <h3 className="text-sm font-bold text-text-primary">Requirements</h3>
              <ul className="mt-2 space-y-2">
                {certificate.requirements.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-text-secondary">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-status-success-text"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold text-text-primary">Accepted Government IDs</h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {certificate.acceptedIds.map((idName) => (
                  <span
                    key={idName}
                    className="rounded-lg border border-border-subtle bg-surface-subtle px-2.5 py-1 text-xs font-medium text-text-primary"
                  >
                    {idName}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-border-subtle pt-5">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-border-control bg-surface-card px-5 py-2.5 text-sm font-semibold text-text-primary transition-colors hover:bg-surface-tint"
            >
              Close
            </button>
            <Link
              to={`/order?doc=${certificate.id}`}
              onClick={onClose}
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-action-primary px-6 py-2.5 text-sm font-semibold text-text-on-dark transition-colors hover:bg-action-primary-hover active:bg-action-primary-pressed"
            >
              Request {certificate.name}
            </Link>
          </div>
        </div>
      )}
    </dialog>
  );
}
