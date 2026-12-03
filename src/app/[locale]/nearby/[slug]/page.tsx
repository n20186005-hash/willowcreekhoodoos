import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import { lodgingByArea, nearbyAlternates, nearbyCopy, places, placeMap } from '@/lib/nearby';
import { breadcrumbSchema, SITE_ORIGIN } from '@/lib/seo';

type Props = { params: Promise<{ locale: string; slug: string }> };

// Resolve catalog entries at request time in the Cloudflare Next.js adapter.
export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const place = places.find((item) => item.slug === slug);
  if (!place) notFound();

  const content = locale === 'zh' ? place.zh : place.en;
  const title = locale === 'zh' ? `${content.name}游览指南｜德兰赫勒周边` : `${content.name} Visitor Guide | Drumheller Area`;
  const alternates = nearbyAlternates(locale, slug);
  const images = place.image ? [place.image] : [];
  return {
    title,
    description: content.summary,
    alternates,
    other: { 'geo.region': 'CA-AB', 'geo.placename': place.address },
    openGraph: { title, description: content.summary, url: alternates.canonical, images },
    twitter: { card: images.length ? 'summary_large_image' : 'summary', title, description: content.summary, images },
  };
}

const heading = 'font-display mb-3 text-2xl font-semibold';
const link = 'font-semibold text-[var(--accent)] underline';

export default async function AttractionPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const place = places.find((item) => item.slug === slug);
  if (!place) notFound();

  const language = locale === 'zh' ? 'zh' : 'en';
  const content = place[language];
  const copy = nearbyCopy[language];
  const map = placeMap(place.en.name, place.address);
  const mapLabel = language === 'zh' ? `在 Google 地图打开${content.name}` : `Open ${content.name} in Google Maps`;
  const url = nearbyAlternates(locale, slug).canonical;
  const lodging = lodgingByArea[place.area as keyof typeof lodgingByArea][language];
  const dayPlanPlace = places.find((item) => item.slug === place.dayPlanSlug);
  const related = places.filter((item) => item.slug !== slug && item.area === place.area).slice(0, 4);

  return (
    <>
      <Header interior />
      <main className="mx-auto max-w-4xl space-y-9 px-4 pb-16 pt-24 sm:px-6">
        <div>
          <a className={link} href={`/${locale}/nearby`}>← {copy.browse}</a>
          <h1 className="font-display mt-6 text-3xl font-bold sm:text-5xl">{content.name}</h1>
          {language === 'zh' && <p lang="en" className="mt-2" style={{ color: 'var(--text-secondary)' }}>{place.en.name}</p>}
          <p className="my-5 text-lg">{content.summary}</p>
          <p className="mb-3"><strong>{copy.hours}　</strong>{content.hours}</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <a className={link} href={map}>{mapLabel}</a>
            <a className={link} href={place.visitor}>{copy.listing}</a>
            <a className={link} href={map}>{copy.reviewLink}</a>
          </div>
        </div>
        <section className="rounded-xl p-6" style={{ background: 'var(--bg-tertiary)' }}>
          <h2 className={heading}>{language === 'zh' ? `关于${content.name}` : `About ${content.name}`}</h2>
          {content.operator && (
            <p>
              <strong>{copy.operator}　</strong>
              {place.management ? <a className={link} href={place.management}>{content.operator}</a> : content.operator}
            </p>
          )}
          <p className="mt-2">{content.about}</p>
          <a className={`${link} mt-2 inline-block`} href={place.visitor}>{copy.listing}</a>
        </section>
        {place.image && (
          <figure className="mt-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="max-h-[28rem] w-full rounded-xl object-contain" src={place.image} alt={content.name} />
            <figcaption className="mt-2 text-sm"><a className={link} href={place.photoSource}>{language === 'zh' ? '实景照片' : 'Photo'} · {place.photoCredit}</a></figcaption>
          </figure>
        )}
        <section>
          <h2 className={heading}>{copy.overview}</h2>
          <p>{content.kind} · {place.minutes} {copy.minutes}</p>
          <h3 className="font-display mb-2 mt-5 text-xl font-semibold">{copy.advice}</h3>
          <p>{content.tips}</p>
        </section>
        <section>
          <h2 className={heading}>{copy.details}</h2>
          <dl className="grid gap-2 rounded-xl border border-[var(--border-color)] p-5 sm:grid-cols-[1fr_3fr]">
            <dt className="font-semibold">{copy.kind}</dt><dd>{content.kind}</dd>
            <dt className="font-semibold">{copy.address}</dt><dd lang="en">{place.address}, Alberta</dd>
            <dt className="font-semibold">{copy.duration}</dt><dd>{place.minutes} {copy.minutes}</dd>
            {content.operator && <><dt className="font-semibold">{copy.operator}</dt><dd>{content.operator}</dd></>}
          </dl>
        </section>
        <section>
          <h2 className={heading}>{copy.hours}</h2>
          <p>{content.hours}</p>
          <a className={`${link} mt-2 inline-block`} href={place.visitor}>{copy.listing}</a>
        </section>
        <section>
          <h2 className={heading}>{copy.fees}</h2>
          <p>{content.fees}</p>
        </section>
        <section>
          <h2 className={heading}>{copy.gettingThere}</h2>
          <p>{content.transport}</p>
          <a className={`${link} mt-2 inline-block`} href={map}>{mapLabel}</a>
        </section>
        <section>
          <h2 className={heading}>{copy.history}</h2>
          <h3 className="font-display mb-2 text-xl font-semibold">{copy.highlights}</h3>
          <p>{content.history}</p>
          <p className="mt-3">{content.observe}</p>
        </section>
        <section>
          <h2 className={heading}>{copy.route}</h2>
          <ol className="list-decimal space-y-2 pl-6">
            {content.route.map((step) => <li key={step}>{step}</li>)}
          </ol>
        </section>
        <section>
          <h2 className={heading}>{copy.notes}</h2>
          <p>{content.notes}</p>
        </section>
        <section className="rounded-xl p-5" style={{ background: 'var(--bg-tertiary)' }}>
          <h2 className={heading}>{language === 'zh' ? '当天行程怎么排' : 'How to fit this into your day'}</h2>
          <p>{content.dayPlan}</p>
          {dayPlanPlace && (
            <a className={`${link} mt-3 inline-block`} href={`/${locale}/nearby/${dayPlanPlace.slug}`}>
              {dayPlanPlace[language].name}
            </a>
          )}
        </section>
        <section>
          <h2 className={heading}>{copy.photo}</h2>
          <p>{content.photo}</p>
        </section>
        <section>
          <h2 className={heading}>{copy.lodging}</h2>
          <p>{lodging}</p>
        </section>
        <section id="visitor-reviews">
          <h2 className={heading}>{copy.reviews}</h2>
          <a className={link} href={map}>{copy.reviewLink}</a>
        </section>
        <section>
          <h2 className={heading}>{copy.questions}</h2>
          <div className="space-y-3">
            {content.faq.map(([question, answer]) => (
              <details key={question} className="rounded-xl border border-[var(--border-color)] p-4">
                <summary className="cursor-pointer font-medium">{question}</summary>
                <p className="mt-2">{answer}</p>
              </details>
            ))}
            {related.length > 0 && (
              <details className="rounded-xl border border-[var(--border-color)] p-4">
                <summary className="cursor-pointer font-medium">
                  {language === 'zh' ? '这一带还能顺路去哪？' : 'What else can I visit in this part of the valley?'}
                </summary>
                <ul className="mt-2 space-y-2">
                  {related.slice(0, 2).map((item) => (
                    <li key={item.slug}>
                      <a className={link} href={`/${locale}/nearby/${item.slug}`}>{item[language].name}</a>
                      {' · '}{item[language].summary}
                    </li>
                  ))}
                </ul>
              </details>
            )}
          </div>
        </section>
        <section>
          <h2 className={heading}>{copy.directions}</h2>
          <p lang="en">{place.address}, Alberta</p>
          <a className={`${link} mt-2 inline-block`} href={map}>{mapLabel}</a>
        </section>
        <nav aria-label={copy.more}>
          <h2 className={heading}>{copy.more}</h2>
          <ul className="space-y-2">
            {related.map((item) => <li key={item.slug}><a className={link} href={`/${locale}/nearby/${item.slug}`}>{item[language].name}</a></li>)}
            <li><a className={link} href={`/${locale}/nearby`}>{copy.browse}</a></li>
          </ul>
        </nav>
      </main>
      <Footer />
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@type': 'TouristAttraction',
        name: content.name,
        description: content.summary,
        url,
        inLanguage: locale,
        hasMap: map,
        address: { '@type': 'PostalAddress', streetAddress: place.address, addressRegion: 'AB', addressCountry: 'CA' },
        ...(place.image ? { image: `${SITE_ORIGIN}${place.image}` } : {}),
      }} />
      <JsonLd data={breadcrumbSchema([
        { name: copy.home, url: `${SITE_ORIGIN}/${locale}` },
        { name: copy.browse, url: `${SITE_ORIGIN}/${locale}/nearby` },
        { name: content.name, url },
      ])} />
    </>
  );
}
