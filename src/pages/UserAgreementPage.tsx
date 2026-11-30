import { useEffect, useRef } from 'react';
import Layout from '../components/Layout';
import UserAgreementContent from './UserAgreementContent';

export default function UserAgreementPage() {
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    titleRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <Layout>
      <article className="mx-auto max-w-[800px] px-4 py-12 sm:px-6 md:py-16">
        <h1
          ref={titleRef}
          tabIndex={-1}
          className="font-heading text-[32px] font-bold leading-10 tracking-tight text-text-primary md:text-[40px] md:leading-[48px]"
        >
          PSAHELPLINE USER AGREEMENT
        </h1>
        <div
          className="mt-8 divide-y divide-border-subtle rounded-xl border border-border-subtle bg-surface-card px-5 text-base leading-relaxed text-text-secondary sm:px-8
            [&>section]:space-y-4 [&>section]:py-6 [&_h2]:font-heading [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-text-primary [&_li>p+p]:mt-3"
        >
          <UserAgreementContent />
        </div>
      </article>
    </Layout>
  );
}
