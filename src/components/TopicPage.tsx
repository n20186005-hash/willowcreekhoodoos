'use client';

import { useTranslations, useLocale, useMessages } from 'next-intl';
import Footer from './Footer';
import Header from './Header';
import NearbyLink from './NearbyLink';
import GuideDetails from './GuideDetails';
import { ATTRACTION, PARKING_POLICY_URL } from '@/lib/seo';
import { places } from '@/lib/nearby';

export default function TopicPage({ namespace }: { namespace: "drumhellerDayTrip" | "foodAndServices" | "parkingAndDirections" | "hoodoosTrailGuide" | "thingsToDoInDrumheller" }) {
  const t = useTranslations(namespace);
  const ht = useTranslations('header');
  const locale = useLocale();
  const messages = useMessages() as any;
  const homeHref = `/${locale}`;
  const sections = (messages?.[namespace]?.sections || []) as Array<{
    heading: string;
    paragraphs: string[];
  }>;

  const zh = locale === 'zh';
  const relevantPlaces = namespace === 'drumhellerDayTrip'
    ? ['royal-tyrrell-museum', 'midland-provincial-park']
    : ['worlds-largest-dinosaur', 'horseshoe-canyon', 'atlas-coal-mine-national-historic-site'];
  const isRegional = namespace === 'thingsToDoInDrumheller';
  const language = zh ? 'zh' : 'en';

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--bg-primary)' }}>
      <Header interior />
      <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 pb-16 pt-24">
        <a
          href={homeHref}
          className="inline-flex items-center gap-2 text-sm font-medium mb-10 transition-colors"
          style={{ color: 'var(--accent)' }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
          {ht('backToHome')}
        </a>

        <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
          {t('pageTitle')}
        </h1>
        <p className="leading-relaxed mb-10" style={{ color: 'var(--text-secondary)' }}>
          {t('standfirst')}
        </p>
        <div className="w-12 h-0.5 mb-10" style={{ background: 'var(--accent)' }} />

        {!isRegional && (
          <section className="mb-8 space-y-3 rounded-xl p-5" style={{ background: 'var(--bg-tertiary)' }}>
            <h2 className="font-display text-xl font-semibold">{zh ? '柳溪石柱群基础信息' : 'Willow Creek Hoodoos essentials'}</h2>
            <p>{zh ? '从德兰赫勒沿 10 号公路向东，转入 Coulee Way 的石柱群停车区。德兰赫勒镇政府负责访客停车。' : 'Take Highway 10 east from Drumheller to the Hoodoos lot at Coulee Way. The Town of Drumheller manages visitor parking.'}</p>
            <p>{zh ? '石柱群是艾伯塔省历史资源，受该省《历史资源法》保护。' : 'The Hoodoos are a provincial historic resource protected under Alberta’s Historical Resources Act.'}</p>
            <p>
              <span>{zh ? 'Google 地图（2026 年 10 月）' : 'Google Maps (October 2026)'} · {ATTRACTION.rating}/5 ({ATTRACTION.reviewCount.toLocaleString('en-CA')})</span>
              {' · '}
              <a className="underline" href={ATTRACTION.mapsShareUrl}>
                {zh ? '谷歌地图：位置及游客评价' : 'Google Maps location and visitor reviews'}
              </a>
              {' · '}
              <a className="underline" href={PARKING_POLICY_URL}>{zh ? '德兰赫勒镇政府停车信息' : 'Town of Drumheller parking information'}</a>
            </p>
          </section>
        )}
        <div className="space-y-8">
          {sections.map((section, i) => (
            <div key={i}>
              <h2 className="font-display text-xl font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>
                {section.heading}
              </h2>
              {section.paragraphs.map((paragraph, j) => (
                <p key={j} className="leading-relaxed mb-3" style={{ color: 'var(--text-secondary)' }}>
                  {paragraph}
                </p>
              ))}
            </div>
          ))}
        </div>
        {(isRegional || namespace === 'drumhellerDayTrip') && (
          <section className="mt-8">
            <h2 className="font-display mb-3 text-xl font-semibold">{zh ? '沿途景点详情' : 'Attraction details'}</h2>
            <ul className="space-y-2">
              {places.filter(({ slug }) => relevantPlaces.includes(slug)).map((place) => (
                <li key={place.slug}>
                  <a className="text-[var(--accent)] underline" href={`/${locale}/nearby/${place.slug}`}>{place[language].name}</a>
                </li>
              ))}
            </ul>
          </section>
        )}
        <GuideDetails guide={namespace} locale={locale} />
        <NearbyLink locale={locale} />
      </main>
      <Footer />
    </div>
  );
}
