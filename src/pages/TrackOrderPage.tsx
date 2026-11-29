import { Link } from 'react-router-dom';
import Layout from '../components/Layout';

export default function TrackOrderPage() {
  return (
    <Layout>
      <div className="mx-auto max-w-3xl px-6 py-16">
        <div className="rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
          <h1 className="text-2xl font-bold text-slate-900">Track Application (/track)</h1>
          <p className="mt-2 text-slate-600">
            Placeholder route. Order status lookup and 5-stage timeline will be implemented in Slice
            3A.
          </p>
          <Link
            to="/"
            className="mt-6 inline-block text-sm font-semibold text-blue-700 hover:underline"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </Layout>
  );
}
