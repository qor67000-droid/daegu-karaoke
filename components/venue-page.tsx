import Link from "next/link";
import { partners, reservationReady, absoluteUrl } from "@/lib/site";
import { getRoute } from "@/lib/routes";
import { faqLd, partnerLd } from "@/lib/seo";
import { PARTNER_TEXT } from "@/lib/i18n/partner-text";
import { VENUE_TEXT } from "@/lib/i18n/venue-text";
import { CONTENT } from "@/lib/i18n";
import { localePath, type LocaleKey } from "@/lib/i18n/locales";
import { JsonLd, SectionHeading } from "@/components/ui";
import { OperatorButtons } from "@/components/contact";
import { FaqList } from "@/components/sections";
import { PhotoGallery } from "@/components/photo-gallery";
import { PartnerPrice, verifiedPartner } from "@/components/partner-venue";
import { operatorLabels } from "@/components/locale-pages";

/**
 * 제휴 매장(더크라운) 단독 페이지 — 한국어(/the-crown/)와 5개 외국어(/{locale}/the-crown/) 공용.
 * 순서: H1·소개 → 한눈에 보기(영업시간·위치·객실·예약 가능) → 요금 → 객실 사진 → 단체 → 위치 → 예약 방법·버튼 → FAQ.
 * 확인된 사실만 쓰며, 업종은 유흥주점으로 명시하고 노래연습장과 구분한다.
 */
export function VenuePage({ locale = "ko" }: { locale?: LocaleKey }) {
  const p = verifiedPartner();
  const v = VENUE_TEXT[locale];
  const t = PARTNER_TEXT[locale];
  const L = t.labels;
  const homePath = localePath(locale, "home");
  const selfPath = localePath(locale, "venue");
  const homeName = locale === "ko" ? "홈" : CONTENT[locale].ui.home;
  if (!p) return null;
  const address = locale === "ko" ? `${p.address}, ${p.addressDetail ?? ""}`.replace(/, $/, "") : t.addressLocal;
  const services = [...(p.services ?? [])];
  const mapUrl = `https://map.kakao.com/?q=${encodeURIComponent(p.mapQuery)}`;
  const quick: [string, string][] = [
    [L.hours, t.hours],
    [L.address, address],
    [L.rooms, t.rooms],
    [L.time, t.time],
    [L.price, t.price],
    [v.sameDayLabel, p.sameDay ? v.sameDay : "—"],
    [L.license, t.license],
  ];
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: homeName, item: absoluteUrl(homePath) },
      { "@type": "ListItem", position: 2, name: getRoute(selfPath).nav, item: absoluteUrl(selfPath) },
    ],
  };
  const opLabels = locale === "ko" ? undefined : operatorLabels(locale);
  return (
    <>
      <JsonLd data={breadcrumb} />
      <JsonLd data={partnerLd()} />
      <JsonLd data={faqLd(v.faq)} />
      <div className="grain">
        <nav aria-label="Breadcrumb" className="wrap pt-28 text-xs text-mute sm:pt-32">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href={homePath} className="hover:text-ivory">
                {homeName}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-ivory">
              {v.nav}
            </li>
          </ol>
        </nav>
        <header className="wrap pt-8 pb-12 sm:pb-16">
          <h1 className="h-display text-[2rem] leading-tight sm:text-5xl">{v.h1}</h1>
          <div className="gold-rule mt-6" />
          <p className="mt-6 max-w-2xl text-mute">{v.lead}</p>
          {reservationReady() && (
            <div className="mt-6">
              <OperatorButtons set="primary" labels={opLabels} />
            </div>
          )}
        </header>
      </div>

      <div className="wrap space-y-16" data-testid="venue-page">
        <section aria-labelledby="venue-quick" className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          <div className="card p-6 sm:p-8">
            <h2 id="venue-quick" className="h-display text-2xl">
              {v.quickTitle}
            </h2>
            <dl className="mt-5 grid grid-cols-[6.5rem_1fr] gap-x-4 gap-y-3 text-sm" data-testid="venue-quick">
              {quick.map(([k, val]) => (
                <div key={k} className="contents">
                  <dt className="text-mute">{k}</dt>
                  <dd className="text-ivory">{val}</dd>
                </div>
              ))}
            </dl>
            <ul className="mt-5 flex flex-wrap gap-2" aria-label={t.servicesTitle}>
              {services.map((s) => (
                <li key={s} className="rounded-full border border-gold/50 px-3 py-1.5 text-sm">
                  {t.services[s] ?? s}
                </li>
              ))}
            </ul>
          </div>
          <section aria-label={t.pricing.title}>
            <PartnerPrice locale={locale} headingLevel="h2" />
          </section>
        </section>

        {p.photos.length > 0 && (
          <section aria-labelledby="venue-photos">
            <SectionHeading id="venue-photos" title={t.photosTitle} />
            <div data-photo-gallery>
              <PhotoGallery photos={p.photos} locale={locale} />
            </div>
          </section>
        )}

        <section aria-labelledby="venue-group" className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading id="venue-group" title={v.groupTitle}>
              {v.groupBody}
            </SectionHeading>
          </div>
          <div>
            <h2 id="venue-location" className="h-display mb-4 text-2xl">
              {v.locationTitle}
            </h2>
            <p className="text-mute">{v.locationBody}</p>
            {locale !== "ko" && (
              <p className="mt-3 text-sm text-mute" lang="ko">
                {p.address}, {p.addressDetail}
              </p>
            )}
            <a href={mapUrl} target="_blank" rel="noopener" className="btn-ghost mt-5" data-track="click_directions">
              {v.mapLabel}
            </a>
          </div>
        </section>

        {reservationReady() && (
          <section aria-labelledby="venue-how" className="rounded-2xl border border-gold/40 bg-ink/60 p-6 sm:p-8" data-testid="venue-reserve">
            <h2 id="venue-how" className="h-display text-2xl">
              {v.howTitle}
            </h2>
            <ol className="mt-5 space-y-3 text-sm">
              {v.steps.map((s, i) => (
                <li key={s} className="flex gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-gold/60 text-gold-2">{i + 1}</span>
                  <span className="pt-1 text-ivory">{s}</span>
                </li>
              ))}
            </ol>
            <h3 className="mt-8 mb-4 font-semibold">{v.contactTitle}</h3>
            <OperatorButtons set="all" labels={opLabels} />
            <p className="mt-5 text-sm">
              <Link href={localePath(locale, "reservation")} className="font-semibold text-gold-2 underline underline-offset-4 hover:text-ivory">
                {locale === "ko" ? "예약 문의 페이지에서 날짜·인원 골라 보내기" : CONTENT[locale].ui.reservation} →
              </Link>
            </p>
          </section>
        )}

        <section aria-labelledby="venue-faq">
          <SectionHeading id="venue-faq" title={v.faqTitle} />
          <FaqList items={v.faq} />
        </section>

        <p className="text-sm text-mute" data-testid="partner-disclaimer">
          {t.disclaimer}{" "}
          <Link href={homePath} className="text-gold-2 underline underline-offset-4 hover:text-ivory">
            {v.homeLink}
          </Link>
        </p>
      </div>
    </>
  );
}
