import { nearbyCopy } from '@/lib/nearby';

export default function NearbyLink({ locale }: { locale: string }) {
  const copy = locale === 'zh' ? nearbyCopy.zh : nearbyCopy.en;
  return (
    <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <div className="rounded-xl p-6 sm:p-8" style={{ background: 'var(--bg-tertiary)' }}>
        <h2 className="font-display mb-3 text-2xl font-semibold">{copy.title}</h2>
        <p className="mb-4" style={{ color: 'var(--text-secondary)' }}>{copy.intro}</p>
        <a className="font-semibold underline" style={{ color: 'var(--accent)' }} href={`/${locale}/nearby`}>
          {copy.browse} →
        </a>
      </div>
    </section>
  );
}
