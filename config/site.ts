import type { OperatorConfig, PartnerVenue, SiteConfig } from "@/lib/types";

/**
 * ─────────────────────────────────────────────────────────────
 *  [운영 구조] 이 사이트는 독립 예약 안내 서비스입니다.
 *   - operator : 사이트 운영자(예약 문의 접수) 연락처
 *   - partners : 예약을 연결하는 제휴 매장 (운영자 사업장 아님, 확인된 정보만)
 *   - site     : 업체 소개 페이지용(직영 업체 정보). 직영 업체가 없으므로 비워 둡니다.
 *
 *  사업장 정보는 이 파일 한 곳에서만 관리합니다.
 *  메타데이터, JSON-LD, 사이트맵, robots, 리디렉션, 화면 표시가 모두 여기를 읽습니다.
 *
 *  규칙
 *  - 확인되지 않은 값은 null 또는 빈 배열로 둡니다. 추측 값을 넣지 마세요.
 *  - null 항목은 개발 서버(npm run dev)에서만 "[미정]" 표시가 보입니다.
 *  - 업체 필수 항목(상호·업종 확인·전화·주소·영업시간)이 모두 채워지기 전에는
 *    업체 페이지(/about/ /rooms/ /price/ /location/ /contact/)가 noindex + 사이트맵 제외 상태로 유지되고,
 *    홈은 업체를 소개하지 않는 "정보 가이드" 모드로 공개됩니다.
 * ─────────────────────────────────────────────────────────────
 */
export const site: SiteConfig = {
  // ── 업체 ──────────────────────────────
  name: null, // 예: "OOO 가라오케"
  nameEn: null,
  licenseType: "유흥주점", // 작업 지시서 기준. 영업신고증으로 확인 후 licenseVerified를 true로
  licenseVerified: false,
  businessRegistrationNo: null,
  representative: null,

  // ── 도메인 ────────────────────────────
  // 커스텀 도메인을 GitHub Pages에 연결했을 때만 입력. 비워 두면 https://<user>.github.io/<repo> 사용
  domain: null, // 예: "https://daegu-example.kr"

  // ── 연락 · 예약 ───────────────────────
  phone: null, // 예: "053-123-4567"
  smsNumber: null, // 문자 받을 휴대폰 번호
  kakaoUrl: null, // 카카오톡 채널/오픈채팅 실제 URL
  reservationUrl: null, // 실제 동작하는 예약 페이지가 있을 때만

  // ── 위치 ──────────────────────────────
  address: {
    region: "대구광역시",
    district: null,
    dong: null,
    street: null,
    detail: null,
    postalCode: null,
  },
  geo: null, // { lat: 35.86, lng: 128.62 }
  mapUrl: null,
  nearby: [],
  parking: null,

  // ── 영업시간 ──────────────────────────
  hours: [], // [{ days: ["Mo","Tu","We","Th","Fr","Sa","Su"], opens: "19:00", closes: "05:00" }]
  closedNote: null,

  // ── 콘텐츠 (검증된 사실만) ─────────────
  features: [],
  rooms: [],
  prices: [],
  priceNotes: [],
  payment: [],
  faq: [],
  photos: [],
  heroPhoto: null,

  // ── 검색 · 분석 (연결 준비) ────────────
  verification: {
    google: null, // Search Console HTML 태그의 content 값
    naver: null, // 네이버 서치어드바이저 content 값
  },
  ga4Id: null, // "G-XXXXXXX" — 환경변수 NEXT_PUBLIC_GA4_ID가 있으면 그것이 우선
};

/** 예약 안내 서비스 운영자 연락처 (사용자 제공, 2026-11-01) */
export const operator: OperatorConfig = {
  serviceName: "대구 가라오케",
  phone: "010-2464-6135",
  smsNumber: "01024646135",
  kakaoUrl: "https://open.kakao.com/o/s3KS17Ui",
  lineUrl: "https://line.me/ti/p/8DDtc6maE9",
  telegramUrl: "https://t.me/+821024646135",
};

/**
 * 현재 예약 연결 가능한 제휴 매장.
 * 주소만 확인됨. 매장명·인허가 업종·영업시간·가격·사진은 확인 후 입력 (그 전에는 화면에 공개되지 않음).
 */
export const partners: PartnerVenue[] = [
  {
    // 2026-11-27 운영자 확인: 사업자등록증·영업허가증으로 상호·소재지·영업 형태 확인, 상호·객실 사진 공개 동의 확보.
    // 증빙 원본·대표자 개인정보는 저장소에 두지 않는다. 휴무일·픽업 지역·서비스 비용·좌표는 미확인 → 쓰지 않음.
    address: "대구광역시 수성구 동대구로 117",
    addressDetail: "황금동 황금호텔 별관 3층",
    mapQuery: "대구광역시 수성구 동대구로 117",
    name: "더크라운",
    licenseType: "유흥주점",
    licenseVerified: true,
    licenseAuthority: "대구광역시 수성구청",
    openedOn: "2026-07-23",
    areaM2: 220,
    hours: "오후 6시 ~ 다음 날 오전 6시",
    rooms: 6,
    maxPerRoom: 20,
    timeLimit: "시간 제한 없음",
    // 2026-12-06 운영자 공개 승인: 기본 주대 25만 원 / 룸비·접객원 TC·부가세 별도 / 최종 금액은 예약 상담 시 안내.
    // 기본 주대의 구성(주류 종류·수량)·적용 단위·룸비/TC 금액·할인은 미확인 → 쓰지 않는다.
    priceNote: "기본 주대 25만 원 (룸비·접객원 TC·부가세 별도, 최종 이용 금액은 예약 상담 시 안내)",
    price: { baseKrw: 250000, separate: ["룸비", "접객원 TC", "부가세"] },
    extraCostNote: "추가 비용 및 부가세 별도",
    services: ["주차", "발렛파킹", "픽업", "대리운전", "카드 결제"],
    sameDay: true,
    publishConsent: true,
    photos: [
      {
        file: "daegu-the-crown-room-black-leather-sofa-red-lattice-wall",
        widths: [640, 1086],
        width: 1086,
        height: 1448,
        alt: {
          ko: "더크라운 객실: 검은 가죽 소파가 ㄷ자로 놓이고 붉은 격자 벽과 주황색 간접조명 천장이 있는 룸",
          en: "The Crown room: black tufted leather sofas in a U-shape, red lattice wall and amber cove-lit ceiling",
          ja: "ザ・クラウンの個室：コの字型の黒い革ソファ、赤い格子の壁、オレンジ色の間接照明の天井",
          "zh-cn": "The Crown 包厢：U形摆放的黑色皮沙发、红色格栅墙和橙色灯带天花板",
          "zh-tw": "The Crown 包廂：U字形擺放的黑色皮沙發、紅色格柵牆與橘色間接照明天花板",
          "zh-hk": "The Crown 房間：U字形擺放的黑色皮梳化、紅色格柵牆及橙色間接照明天花",
        },
      },
      {
        file: "daegu-the-crown-room-beige-tufted-sofa-amber-ceiling",
        widths: [640, 1086],
        width: 1086,
        height: 1448,
        alt: {
          ko: "더크라운 객실: 베이지색 버튼 장식 가죽 소파와 검은 유리 테이블, 노란 간접조명 천장이 있는 룸",
          en: "The Crown room: beige button-tufted leather sofas, dark glass table and warm cove-lit ceiling",
          ja: "ザ・クラウンの個室：ベージュのボタン装飾の革ソファ、黒いガラステーブル、黄色い間接照明の天井",
          "zh-cn": "The Crown 包厢：米色拉扣皮沙发、黑色玻璃桌和暖黄色灯带天花板",
          "zh-tw": "The Crown 包廂：米色拉扣皮沙發、黑色玻璃桌與暖黃色間接照明天花板",
          "zh-hk": "The Crown 房間：米色拉扣皮梳化、黑色玻璃枱及暖黃色間接照明天花",
        },
      },
      {
        file: "daegu-the-crown-room-white-leather-sofa-striped-ceiling",
        widths: [640, 1280],
        width: 1280,
        height: 1707,
        alt: {
          ko: "더크라운 객실: 흰색 가죽 소파와 줄무늬 천장·벽 장식, 붉은 간접조명이 있는 룸",
          en: "The Crown room: white leather sofas, striped ceiling and wall panel, red cove lighting",
          ja: "ザ・クラウンの個室：白い革ソファ、ストライプ柄の天井と壁の装飾、赤い間接照明",
          "zh-cn": "The Crown 包厢：白色皮沙发、条纹天花板与墙面装饰、红色灯带",
          "zh-tw": "The Crown 包廂：白色皮沙發、條紋天花板與牆面裝飾、紅色間接照明",
          "zh-hk": "The Crown 房間：白色皮梳化、條紋天花及牆身裝飾、紅色間接照明",
        },
      },
      {
        file: "daegu-the-crown-room-silver-velvet-sofa-red-cove-light",
        widths: [640, 1280],
        width: 1280,
        height: 1445,
        alt: {
          ko: "더크라운 객실: 은색 벨벳 소파와 붉은 쿠션, 붉은 천장 조명과 석재 타일 벽이 있는 룸",
          en: "The Crown room: silver velvet sofas with red cushions, red cove-lit ceiling and stone-tile wall",
          ja: "ザ・クラウンの個室：シルバーのベルベットソファと赤いクッション、赤い天井照明、石材タイルの壁",
          "zh-cn": "The Crown 包厢：银色丝绒沙发配红色靠垫、红色灯带天花板和石材墙面",
          "zh-tw": "The Crown 包廂：銀色絨布沙發配紅色抱枕、紅色天花板燈帶與石材牆面",
          "zh-hk": "The Crown 房間：銀色絨布梳化配紅色咕𠱸、紅色天花燈帶及石材牆身",
        },
      },
    ],
  },
];
