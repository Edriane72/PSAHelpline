import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Clock, CreditCard, ShieldCheck, X } from 'lucide-react';
import type { CertificateOption } from '../types';

interface DocumentModalProps {
  certificate: CertificateOption | null;
  onClose: () => void;
}

export default function DocumentModal({ certificate, onClose }: DocumentModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!certificate || !dialog) return;
    const previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;

    dialog.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus({ preventScroll: true });
    };
  }, [certificate]);

  if (!certificate) return null;

  return (
    <dialog
      ref={dialogRef}
      className="home-document-dialog"
      aria-labelledby="document-modal-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <h2 id="document-modal-title">
              {certificate.name}
            </h2>
            <p className="mt-1 text-sm text-slate-600">{certificate.description}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close document details"
            className="home-button home-dialog-icon"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
              <CreditCard className="h-4 w-4 text-green-800" aria-hidden="true" />
              <span>Unit Fees</span>
            </div>
            <p className="mt-2 text-sm text-slate-800">
              <span className="font-semibold">₱{certificate.deliveryFee}.00</span> — Home Delivery /
              E-Certificate / International base
            </p>
            <p className="mt-1 text-sm text-slate-800">
              <span className="font-semibold">₱{certificate.pickupFee}.00</span> — Branch Pickup
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
              <Clock className="h-4 w-4 text-green-800" aria-hidden="true" />
              <span>Typical Processing</span>
            </div>
            <p className="mt-2 text-sm font-medium text-slate-800">{certificate.processingTime}</p>
            <p className="mt-1 text-xs text-slate-600">
              Additional PSA verification time may apply for late registrations.
            </p>
          </div>
        </div>

        <div className="mt-6 space-y-5">
          <div>
            <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              <ShieldCheck className="h-4 w-4 text-green-800" aria-hidden="true" />
              <span>Who May Request</span>
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
              {certificate.eligibilitySummary}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900">Requirements</h3>
            <ul className="mt-2 space-y-2">
              {certificate.requirements.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900">Accepted Government IDs</h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {certificate.acceptedIds.map((idName) => (
                <span
                  key={idName}
                  className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700"
                >
                  {idName}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 pt-5">
          <button
            type="button"
            onClick={onClose}
            className="home-button home-button-secondary"
          >
            Close
          </button>
          <Link
            to={`/order?doc=${certificate.id}`}
            onClick={onClose}
            className="home-button home-button-primary"
          >
            Request {certificate.name}
          </Link>
        </div>
      </div>
    </dialog>
  );
}
