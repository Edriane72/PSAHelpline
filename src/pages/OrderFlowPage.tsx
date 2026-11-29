import { Link } from 'react-router-dom';

export default function OrderFlowPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <div className="rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-900">Certificate Request Wizard (/order)</h1>
        <p className="mt-2 text-slate-600">
          Placeholder route. Multi-step wizard (steps 0–9) will be implemented in Phase 2.
        </p>
        <Link to="/" className="mt-6 inline-block text-sm font-semibold text-blue-700 hover:underline">
          ← Back to Home
        </Link>
      </div>
    </main>
  );
}
