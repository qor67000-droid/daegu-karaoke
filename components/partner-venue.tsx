import Link from "next/link";
import { partners, reservationReady } from "@/lib/site";
import { PARTNER_TEXT } from "@/lib/i18n/partner-text";
import { CONTENT } from "@/lib/i18n";
import type { LocaleKey } from "@/lib/i18n/locales";
import { localePath } from "@/lib/i18n/locales";
import { SectionHeading } from "@/components/ui";
import { OperatorButtons } from "@/components/contact";
import { PhotoGallery } from "@/components/photo-gallery";
import { VENUE_TEXT } from "@/lib/i18n/venue-text";

/** 매장 단독 페이지로 가는 링크 문구 */
const VENUE_LINK: Record<LocaleKey, string> = {
  ko: "요금·객실·위치·예약 방법 자세히 보기",
  en: "prices, rooms, location and how to book",
  ja: "料金・個室・場所・予約方法を詳しく見る",
  "zh-cn": "查看价格、包厢、位置和预订方法",
  "zh-tw": "查看價格、包廂、位置與預約方式",
  "zh-hk": "查看收費、房間、位置及預約方法",
};

/** 확인된 제휴 매장(상호·허가 업종 확인 + 공개 동의)이 있을 때만 true */
export const verifiedPartner = () => {
  const p = partners[0];
  return p && p.name && p.licenseVerified && p.publishConsent ? p : null;
};

/**
 * 공개 승인된 요금(2026-12-06): 기본 주대 + 별도 항목 + "전체 금액 아님" + 최종 금액 상담 안내.
 * 기본 주대만 단독으로 보이지 않도록 항상 네 요소를 한 묶음으로 렌더링한다.
 */
export function PartnerPrice({ locale = "ko", headingLevel = "h3" }: { locale?: LocaleKey; headingLevel?: "h2" | "h3" }) {
  const p = verifiedPartner();
  if (!p?.price) return null;
  const pr = PARTNER_TEXT[locale].pricing;
  const H = headingLevel;
  return (
    <div className="rounded-2xl border border-gold/50 bg-ink/60 p-6" data-testid="partner-price">
      <H className={H === "h2" ? "h-display text-2xl" : "text-sm tracking-widest text-mute"}>{pr.title}</H>
      <dl className="mt-4 divide-y divide-line text-sm">
        <div className="flex items-baseline justify-between gap-4 py-3">
          <dt className="text-ivory">{pr.baseLabel}</dt>
          <dd className="h-display text-2xl text-gold-2" data-testid="partner-price-base">
            {pr.baseValue}
          </dd>
        </div>
        {pr.items.map((it) => (
          <div key={it} className="flex items-baseline justify-between gap-4 py-3">
            <dt className="text-ivory">{it}</dt>
            <dd className="font-semibold text-mute">{pr.separateLabel}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-sm font-semibold text-ivory" data-testid="partner-price-not-total">
        {pr.notTotal}
      </p>
      <p className="mt-1 text-sm text-mute">{pr.final}</p>
    </div>
  );
}

type OpLabels = { call: string; sms: string; kakao: string; line: string; telegram: string };

/**
 * 제휴 매장 소개.
 *  - full: 홈(한국어·외국어) — 소개, 객실 사진, 매장 정보, 시설·서비스, 예약 버튼
 *  - compact: 유흥주점 상세 — 핵심 정보와 홈 사진 영역 링크 (사진·문장 중복 게재 방지)
 */
export function PartnerVenueSection({
  locale = "ko",
  variant = "full",
  opLabels,
}: {
  locale?: LocaleKey;
  variant?: "full" | "compact";
  opLabels?: OpLabels;
}) {
  const p = verifiedPartner();
  if (!p) return null;
  const t = PARTNER_TEXT[locale];
  const L = t.labels;
  const address = locale === "ko" ? `${p.address}, ${p.addressDetail ?? ""}`.replace(/, $/, "") : t.addressLocal;
  const facts: [string, string][] = [
    [L.name, t.name],
    [L.license, t.license],
    [L.address, address],
    [L.hours, t.hours],
    [L.rooms, t.rooms],
    [L.time, t.time],
    [L.price, t.price],
    ...(variant === "full" ? ([[L.area, t.area], [L.opened, t.opened]] as [string, string][]) : []),
  ];
  const services = [...(p.services ?? []), ...(p.sameDay ? ["당일"] : [])];
  const mapUrl = `https://map.kakao.com/?q=${encodeURIComponent(p.mapQuery)}`;
  const headingId = variant === "full" ? "partner" : "partner-venue";
  return (
    <section aria-labelledby={headingId} className={variant === "full" ? "wrap py-16 sm:py-20" : ""} data-testid={`partner-${variant}`}>
      <SectionHeading eyebrow="Partner venue" id={headingId} title={t.title}>
        {t.intro}
      </SectionHeading>

      {variant === "full" && p.photos.length > 0 && (
        <div className="mb-8">
          <h3 className="mb-3 text-sm tracking-widest text-mute">{t.photosTitle}</h3>
          <div data-photo-gallery>
            <PhotoGallery photos={p.photos} locale={locale} />
          </div>
        </div>
      )}

      <div className="card grid gap-6 p-6 sm:p-8 lg:grid-cols-[1.3fr_1fr]">
        <dl className="grid grid-cols-[6.5rem_1fr] gap-x-4 gap-y-3 text-sm" data-testid="partner-facts">
          {facts.map(([k, v]) => (
            <div key={k} className="contents">
              <dt className="text-mute">{k}</dt>
              <dd className="text-ivory">{v}</dd>
            </div>
          ))}
          {locale !== "ko" && (
            <div className="contents">
              <dt className="text-mute">{L.address} (한국어)</dt>
              <dd className="text-mute" lang="ko">
                {p.address}, {p.addressDetail}
              </dd>
            </div>
          )}
        </dl>
        <div>
          <p className="eyebrow mb-3">{t.servicesTitle}</p>
          <ul className="flex flex-wrap gap-2" data-testid="partner-services">
            {services.map((s) => (
              <li key={s} className="rounded-full border border-gold/50 px-3 py-1.5 text-sm">
                {t.services[s] ?? s}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm font-semibold text-ivory" data-testid="partner-extra">
            {t.extra}
          </p>
          <p className="mt-2 text-xs text-mute">{t.servicesNote}</p>
          <a href={mapUrl} target="_blank" rel="noopener" className="btn-ghost mt-5" data-track="click_directions">
            {locale === "ko" ? "카카오맵에서 위치 보기" : CONTENT[locale].rsv.map}
          </a>
        </div>
      </div>
      <div className="mt-6">
        <PartnerPrice locale={locale} />
      </div>
      <p className="mt-4 text-sm text-mute" data-testid="partner-disclaimer">
        {t.disclaimer}
      </p>

      {reservationReady() && (
        <div className="mt-8 rounded-2xl border border-gold/40 bg-ink/60 p-6" data-testid="partner-reserve">
          <h3 className="h-display text-xl">{t.reserveTitle}</h3>
          <p className="mt-2 text-sm text-mute">{t.reserveNote}</p>
          <div className="mt-5">
            <OperatorButtons set="all" labels={opLabels} />
          </div>
          <p className="mt-4 text-sm">
            <Link href={localePath(locale, "venue")} className="font-semibold text-gold-2 underline underline-offset-4 hover:text-ivory" data-testid="partner-venue-link">
              {VENUE_TEXT[locale].nav} — {VENUE_LINK[locale]} →
            </Link>
          </p>
        </div>
      )}
    </section>
  );
}
