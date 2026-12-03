import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { nearbyAlternates, nearbyCopy, places } from '@/lib/nearby';

const guideLinks = [
  ['drumheller-day-trip', 'dayTripGuide', 'drumhellerDayTrip'],
  ['food-and-services', 'foodGuide', 'foodAndServices'],
  ['parking-and-directions', 'parkingGuide', 'parkingAndDirections'],
  ['hoodoos-trail-guide', 'trailGuide', 'hoodoosTrailGuide'],
  ['photos', 'photosGuide', 'photos'],
  ['things-to-do-in-drumheller', 'thingsToDoGuide', 'thingsToDoInDrumheller'],
] as const;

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
  const guideLabels = await getTranslations('footer');
  const guideCards = await Promise.all(guideLinks.map(async ([path, label, namespace]) => ({
    path,
    label: guideLabels(label),
    description: (await getTranslations(namespace))('standfirst'),
  })));
  return (
    <>
      <Header interior />
      <main className="mx-auto max-w-6xl px-4 pb-16 pt-28 sm:px-6 md:pt-24">
        <h1 className="font-display mb-4 text-3xl font-bold sm:text-4xl">{copy.title}</h1>
        <p className="mb-8 max-w-3xl" style={{ color: 'var(--text-secondary)' }}>{copy.intro}</p>
        <section className="mb-12" aria-labelledby="nearby-trip-guides">
          <h2 id="nearby-trip-guides" className="font-display mb-4 text-2xl font-semibold">
            {guideLabels('guidesTitle')}
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {guideCards.map(({ path, label, description }) => (
              <li key={path} className="rounded-xl border border-[var(--border-color)]" style={{ background: 'var(--card-bg)' }}>
                <a href={`/${locale}/${path}`} className="block h-full p-4 hover:underline">
                  <h3 className="font-semibold" style={{ color: 'var(--accent)' }}>{label}</h3>
                  <p className="mt-2 text-sm" style={{ color: 'var(--text-secondary)' }}>{description}</p>
                </a>
              </li>
            ))}
          </ul>
        </section>
        <h2 className="font-display mb-4 text-2xl font-semibold">{language === 'zh' ? '景点目录' : 'Attraction directory'}</h2>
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
                  <h3 className="font-display text-xl font-semibold">{place[language].name}</h3>
                  <p className="mt-1 text-sm" style={{ color: 'var(--accent)' }}>
                    {place[language].kind} · {place.minutes} {copy.minutes}
                  </p>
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
