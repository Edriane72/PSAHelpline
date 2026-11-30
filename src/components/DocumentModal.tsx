import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Clock, CreditCard, ShieldCheck, X } from 'lucide-react';
import type { CertificateOption } from '../types';

interface DocumentModalProps {
  certificate: CertificateOption | null;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function DocumentModal({ certificate, onClose }: DocumentModalProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!certificate) return;

    const previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const dialogEl = dialogRef.current;
    if (dialogEl) {
      const focusables = dialogEl.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);
      (focusables[0] ?? dialogEl).focus();
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
        );
        if (focusables.length === 0) {
          event.preventDefault();
          return;
        }

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement;

        if (event.shiftKey) {
          if (active === first || !dialogRef.current.contains(active)) {
            event.preventDefault();
            last.focus();
          }
        } else if (active === last || !dialogRef.current.contains(active)) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, [certificate, onClose]);

  if (!certificate) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-text-primary/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="document-modal-title"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-border-subtle bg-surface-card p-6 shadow-dialog sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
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
              <span className="font-semibold">₱{certificate.deliveryFee}.00</span> — Home Delivery /
              E-Certificate / International base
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
    </div>
  );
}
