import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <div className="rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
        <p className="text-sm font-medium text-blue-700">PSAHelpline.ph Redesign — Slice 1A</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
          Request a PSA certificate online
        </h1>
        <p className="mt-2 text-slate-600">
          Homepage placeholder. Full 8-section landing page will be implemented in Slice 1C.
        </p>
        <nav className="mt-6 flex flex-wrap gap-3" aria-label="Placeholder route links">
          <Link
            to="/order"
            className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800"
          >
            Start a new request (/order)
          </Link>
          <Link
            to="/track"
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50"
          >
            Track an application (/track)
          </Link>
          <Link
            to="/faqs"
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50"
          >
            Help &amp; FAQs (/faqs)
          </Link>
        </nav>
      </div>
    </main>
  );
}
