import { setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { nearbyAlternates, nearbyCopy, places } from '@/lib/nearby';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const copy = locale === 'zh' ? nearbyCopy.zh : nearbyCopy.en;
  const alternates = nearbyAlternates(locale);
  return {
    title: copy.title,
    description: copy.intro,
    alternates,
    openGraph: { title: copy.title, description: copy.intro, url: alternates.canonical },
  };
}

export default async function NearbyPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const language = locale === 'zh' ? 'zh' : 'en';
  const copy = nearbyCopy[language];
  return (
    <>
      <Header interior />
      <main className="mx-auto max-w-6xl px-4 pb-16 pt-24 sm:px-6">
        <h1 className="font-display mb-4 text-3xl font-bold sm:text-4xl">{copy.title}</h1>
        <p className="mb-8 max-w-3xl" style={{ color: 'var(--text-secondary)' }}>{copy.intro}</p>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {places.map((place) => (
            <li key={place.slug} className="overflow-hidden rounded-xl border border-[var(--border-color)]" style={{ background: 'var(--card-bg)' }}>
              <a href={`/${locale}/nearby/${place.slug}`} className="block h-full">
                {place.image && (
                  // The original image is served directly from the same origin.
                  // eslint-disable-next-line @next/next/no-img-element
                  <img className="aspect-video w-full object-cover" src={place.image} alt="" loading="lazy" />
                )}
                <div className="p-5">
                  <h2 className="font-display text-xl font-semibold">{place[language].name}</h2>
                  <p className="mt-2 text-sm" style={{ color: 'var(--text-secondary)' }}>{place[language].summary}</p>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </>
  );
}
