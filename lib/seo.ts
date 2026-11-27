import type { Metadata } from "next";
import { site, operator, absoluteUrl, brand, fullAddress, SCHEMA_DAY, baseUrl, businessReady, partners } from "@/lib/site";
import { getRoute, groupRoutes, isIndexable, routeLocale, routes, type RouteDef } from "@/lib/routes";
import { CONTENT } from "@/lib/i18n";
import { getLocale, type LocaleKey } from "@/lib/i18n/locales";
import type { FaqItem } from "@/lib/types";

/**
 * 모든 URL은 절대 URL로 만든다.
 * (metadataBase 상대 해석은 /repo 하위 경로를 잃을 수 있어 GitHub Pages 프로젝트 사이트에서 위험)
 */
/**
 * hreflang: 같은 묶음(group)의 공개 언어 버전 전체 + x-default(한국어 버전).
 * 모든 언어 버전이 자기 자신과 다른 버전을 모두 나열하므로 상호 참조가 성립한다.
 * 묶음이 없는 페이지(한국어 전용 가이드 등)는 hreflang 을 내지 않는다.
 */
export function hreflangMap(r: RouteDef): Record<string, string> | undefined {
  if (!r.group) return undefined;
  const alts = groupRoutes(r.group);
  if (alts.length < 2) return undefined;
  const map: Record<string, string> = {};
  for (const a of alts) map[getLocale(routeLocale(a)).hreflang] = absoluteUrl(a.path);
  const ko = alts.find((a) => routeLocale(a) === "ko");
  if (ko) map["x-default"] = absoluteUrl(ko.path);
  return map;
}

const siteNameOf = (locale: LocaleKey) => (locale === "ko" ? brand() || operator.serviceName : CONTENT[locale].meta.siteName);

export function buildMetadata(path: string): Metadata {
  const r = getRoute(path);
  const url = absoluteUrl(path);
  const index = isIndexable(r);
  const locale = routeLocale(r);
  const languages = hreflangMap(r);
  const ogAlternates = languages
    ? groupRoutes(r.group!).map((a) => getLocale(routeLocale(a)).ogLocale).filter((l) => l !== getLocale(locale).ogLocale)
    : undefined;
  const ogImage = site.heroPhoto && businessReady() ? absoluteUrl(`/images/${site.heroPhoto.file}.jpg`) : absoluteUrl("/og-default.png");
  return {
    title: { absolute: r.title() },
    description: r.description(),
    alternates: { canonical: url, ...(languages ? { languages } : {}) },
    robots: index ? { index: true, follow: true } : { index: false, follow: true },
    openGraph: {
      type: "website",
      locale: getLocale(locale).ogLocale,
      ...(ogAlternates?.length ? { alternateLocale: ogAlternates } : {}),
      url,
      siteName: siteNameOf(locale),
      title: r.title(),
      description: r.description(),
      images: [{ url: ogImage, width: 1200, height: 630, alt: siteNameOf(locale) }],
    },
    twitter: { card: "summary_large_image", title: r.title(), description: r.description() },
  };
}

/* ───────────── JSON-LD ───────────── */

type Json = Record<string, unknown>;

export function websiteLd(locale: LocaleKey = "ko"): Json {
  if (locale === "ko")
    return {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${baseUrl()}/#website`,
      url: absoluteUrl("/"),
      name: brand() || operator.serviceName,
      inLanguage: "ko-KR",
    };
  const home = groupRoutes("home").find((r) => routeLocale(r) === locale)!;
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${absoluteUrl(home.path)}#website`,
    url: absoluteUrl(home.path),
    name: siteNameOf(locale),
    inLanguage: getLocale(locale).hreflang,
  };
}

/** 정보 페이지용 Article (작성자는 사이트 자체, 날짜는 빌드 기준이 아닌 콘텐츠 수정일) */
export function articleLd(path: string, modified: string): Json {
  const r = getRoute(path);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: r.h1(),
    description: r.description(),
    inLanguage: "ko-KR",
    mainEntityOfPage: absoluteUrl(path),
    dateModified: modified,
    publisher: { "@id": `${baseUrl()}/#website` },
  };
}

/**
 * 업체 구조화 데이터.
 * 필수 업체 정보가 모두 확인됐을 때만 생성한다 (부분 정보로 허위 업체를 만들지 않음).
 * 리뷰·별점(aggregateRating/review)은 절대 넣지 않는다.
 */
export function businessLd(): Json | null {
  const addr = fullAddress();
  if (!businessReady() || !site.name || !addr || !site.phone) return null;
  const ld: Json = {
    "@context": "https://schema.org",
    "@type": ["BarOrPub", "EntertainmentBusiness"],
    "@id": `${baseUrl()}/#business`,
    name: site.name,
    url: absoluteUrl("/"),
    telephone: site.phone,
    address: {
      "@type": "PostalAddress",
      addressCountry: "KR",
      addressRegion: site.address.region,
      addressLocality: site.address.district,
      streetAddress: [site.address.street, site.address.detail].filter(Boolean).join(" "),
      ...(site.address.postalCode ? { postalCode: site.address.postalCode } : {}),
    },
  };
  if (site.nameEn) ld.alternateName = site.nameEn;
  if (site.geo) ld.geo = { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng };
  if (site.mapUrl) ld.hasMap = site.mapUrl;
  if (site.hours.length)
    ld.openingHoursSpecification = site.hours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.days.map((d) => SCHEMA_DAY[d]),
      opens: h.opens,
      closes: h.closes,
    }));
  if (site.payment.length) ld.paymentAccepted = site.payment.join(", ");
  if (site.photos.length) ld.image = site.photos.map((p) => absoluteUrl(`/images/${p.file}.jpg`));
  return ld;
}

/** 경로 계층을 따라 breadcrumb 생성: / → /guide/ → /guide/first-visit/ */
export function breadcrumbTrail(r: RouteDef): RouteDef[] {
  const trail: RouteDef[] = [getRoute("/")];
  const parts = r.path.split("/").filter(Boolean);
  let acc = "/";
  for (const p of parts) {
    acc += `${p}/`;
    const hit = routes.find((x) => x.path === acc);
    if (hit) trail.push(hit);
  }
  return trail;
}

export function breadcrumbLd(r: RouteDef): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbTrail(r).map((x, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: x.path === "/" ? "홈" : x.nav,
      item: absoluteUrl(x.path),
    })),
  };
}

/** 화면에 실제로 보이는 FAQ와 동일한 내용만 마크업한다 */
export function faqLd(items: FaqItem[]): Json | null {
  if (!items.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };
}

/**
 * 제휴 매장(더크라운) 구조화 데이터.
 * - 운영자(예약 안내 서비스)와 별개 엔터티로 표현한다. publisher/provider 로 연결하지 않는다.
 * - telephone 없음: 010-2464-6135 는 운영자의 예약 문의 번호이지 매장 공식 번호가 아니다.
 * - 가격·리뷰·별점·좌표·영업요일 없음 (미확인). 영업시간은 요일(휴무일)이 확인되지 않아 openingHoursSpecification 을 만들지 않는다.
 * - 유형: BarOrPub (schema.org LocalBusiness > FoodEstablishment). 유흥주점은 주류를 주로 판매하는 업종.
 */
export function partnerLd(): Json | null {
  const p = partners[0];
  if (!p?.name || !p.licenseVerified || !p.publishConsent) return null;
  const services = [...(p.services ?? []), ...(p.sameDay ? ["당일 예약"] : [])];
  return {
    "@context": "https://schema.org",
    "@type": "BarOrPub",
    "@id": `${baseUrl()}/#partner-the-crown`,
    name: p.name,
    description: `대구 수성구 황금동 황금호텔 별관 3층의 유흥주점(${p.licenseAuthority} 영업허가). 객실 ${p.rooms}개, 객실별 최대 ${p.maxPerRoom}명.`,
    address: {
      "@type": "PostalAddress",
      streetAddress: `동대구로 117, ${p.addressDetail?.replace(/^황금동\s*/, "") ?? ""}`.replace(/, $/, ""),
      addressLocality: "수성구",
      addressRegion: "대구광역시",
      addressCountry: "KR",
    },
    ...(p.openedOn ? { foundingDate: p.openedOn } : {}),
    ...(p.photos.length ? { image: p.photos.map((ph) => absoluteUrl(`/images/the-crown/${ph.file}-${ph.widths[ph.widths.length - 1]}.webp`)) } : {}),
    ...(p.services?.includes("카드 결제") ? { paymentAccepted: "카드" } : {}),
    amenityFeature: services
      .filter((s) => s !== "카드 결제")
      .map((s) => ({ "@type": "LocationFeatureSpecification", name: s, value: true })),
  };
}
