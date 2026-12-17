import details from '@/lib/guide-details.json';
import { ATTRACTION, PARKING_POLICY_URL } from '@/lib/seo';
import { placeMap } from '@/lib/nearby';

const townMap = placeMap('Downtown Drumheller', 'Centre Street, Drumheller');

export default function GuideDetails({
  guide, locale,
}: {
  guide: keyof typeof details;
  locale: string;
}) {
  const zh = locale === 'zh';
  const detail = details[guide];
  const content = detail[zh ? 'zh' : 'en'];
  const townGuide = guide === 'thingsToDoInDrumheller' || guide === 'foodAndServices';
  const map = townGuide ? townMap : ATTRACTION.mapsShareUrl;
  const heading = 'font-display mb-3 text-xl font-semibold';
  const mapLabel = townGuide
    ? (zh ? '打开德兰赫勒镇中心地图' : 'Open downtown Drumheller on Google Maps')
    : (zh ? '打开柳溪石柱群地图' : 'Open Willow Creek Hoodoos on Google Maps');

  return (
    <div className="space-y-8 py-6">
      {guide !== 'photos' && (
        <figure>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={detail.image} alt={content.alt} className="max-h-96 w-full rounded-xl object-cover" />
          <figcaption className="mt-2 text-sm text-[var(--text-secondary)]">{content.alt}</figcaption>
        </figure>
      )}

      <section className="space-y-4 rounded-xl p-5" style={{ background: 'var(--bg-tertiary)' }}>
        <h2 className={heading}>{zh ? '基础信息与游览建议' : 'Visitor information and planning tips'}</h2>
        <p>{content.advice}</p>
        <dl className="grid gap-2 sm:grid-cols-[1fr_3fr]">
          <dt className="font-semibold">{zh ? '地址与入口' : 'Location and entrance'}</dt><dd>{content.location}</dd>
          <dt className="font-semibold">{zh ? '开放与费用安排' : 'Access and charges'}</dt><dd>{content.access}</dd>
          <dt className="font-semibold">{zh ? '建议预留时间' : 'Time to allow'}</dt><dd>{content.duration}</dd>
        </dl>
      </section>

      <section>
        <h2 className={heading}>{zh ? '建议游览顺序' : 'Suggested visit order'}</h2>
        <ol className="list-decimal space-y-2 pl-6">
          {content.route.map(step => <li key={step}>{step}</li>)}
        </ol>
      </section>

      <section>
        <h2 className={heading}>{zh ? '常见问题' : 'Frequently asked questions'}</h2>
        <div className="space-y-3">
          {content.faq.map(([question, answer]) => (
            <details key={question} className="rounded-xl border border-[var(--border-color)] p-4">
              <summary className="cursor-pointer font-medium">{question}</summary>
              <p className="mt-2">{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section>
        <h2 className={heading}>{zh ? '交通指南与地图' : 'Directions and map'}</h2>
        <p>{content.location}</p>
        <ul className="mt-3 space-y-2 text-[var(--accent)] underline">
          <li><a href={map}>{mapLabel}</a></li>
          {!townGuide && (
            <li><a href={PARKING_POLICY_URL}>{zh ? '德兰赫勒镇游客停车安排' : 'Town of Drumheller visitor parking'}</a></li>
          )}
          {guide === 'parkingAndDirections' && (
            <li><a href={`/${locale}/hoodoos-trail-guide`}>{zh ? '从停车场步行到观景点' : 'Walk from the lot to the lookouts'}</a></li>
          )}
          {guide === 'hoodoosTrailGuide' && (
            <>
              <li><a href={`/${locale}/parking-and-directions`}>{zh ? '停车场位置与收费' : 'Parking and directions'}</a></li>
              <li><a href="https://traveldrumheller.com/activities/willow-creek-hoodoos/">{zh ? '当地旅游局步道指引' : 'Travel Drumheller pathway guidance'}</a></li>
              <li><a href="https://www.drumheller.ca/public/download/files/226260#page=50">{zh ? '镇政府规划文件中的环线说明（PDF）' : 'Town development plan with loop distance (PDF)'}</a></li>
            </>
          )}
          {guide === 'drumhellerDayTrip' && (
            <li><a href={placeMap('Royal Tyrrell Museum of Palaeontology', '1500 North Dinosaur Trail, Drumheller')}>{zh ? '打开皇家泰瑞尔古生物博物馆地图' : 'Open Royal Tyrrell Museum on Google Maps'}</a></li>
          )}
        </ul>
      </section>
    </div>
  );
}
