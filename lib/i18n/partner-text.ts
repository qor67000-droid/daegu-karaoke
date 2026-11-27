import type { IntlLocaleKey, LocaleKey } from "@/lib/i18n/locales";

/**
 * 제휴 매장(더크라운) 소개 문구 — 언어별.
 * 사실 정보는 config/site.ts partners[0] 와 같은 내용만 옮긴다 (운영자 확인 2026-11-27).
 * 휴무일·픽업 가능 지역·서비스 비용·좌표는 미확인 → 어떤 언어에도 쓰지 않는다. 서비스를 '무료'라고 쓰지 않는다.
 */
export interface PartnerText {
  title: string;
  intro: string;
  labels: { name: string; license: string; address: string; area: string; opened: string; hours: string; rooms: string; time: string; price: string };
  name: string;
  license: string;
  addressLocal: string;
  area: string;
  opened: string;
  hours: string;
  rooms: string;
  time: string;
  price: string;
  extra: string;
  servicesTitle: string;
  services: Record<string, string>;
  servicesNote: string;
  photosTitle: string;
  reserveTitle: string;
  reserveNote: string;
  disclaimer: string;
}

export const PARTNER_TEXT: Record<LocaleKey, PartnerText> = {
  ko: {
    title: "대구 황금동 가라오케 제휴 매장 · 더크라운",
    intro:
      "더크라운은 대구 수성구 황금동, 황금호텔 별관 3층에 있는 유흥주점입니다. 대구광역시 수성구청의 영업허가를 받은 매장이며, 이 사이트 운영자가 직접 운영하는 매장이 아닌 제휴 매장입니다. 예약 문의는 운영자가 받아 매장에 확인한 뒤 안내합니다.",
    labels: { name: "상호", license: "영업 형태", address: "주소", area: "영업장 면적", opened: "개업일", hours: "영업시간", rooms: "객실", time: "이용 시간", price: "이용 요금" },
    name: "더크라운",
    license: "유흥주점영업 (대구광역시 수성구청 허가)",
    addressLocal: "",
    area: "220㎡ (약 66.6평)",
    opened: "2026년 7월 23일",
    hours: "오후 6시 ~ 다음 날 오전 6시",
    rooms: "6개 · 객실별 최대 20명",
    time: "시간 제한 없음",
    price: "비공개 — 예약 문의 시 안내",
    extra: "추가 비용 및 부가세는 별도입니다.",
    servicesTitle: "시설·서비스",
    services: { 주차: "주차 가능", 발렛파킹: "발렛파킹 가능", 픽업: "픽업 서비스 가능", 대리운전: "대리운전 가능", "카드 결제": "카드 결제 가능", 당일: "당일 예약 가능" },
    servicesNote: "서비스 이용 비용과 픽업 가능 지역, 휴무일은 확인된 내용이 아니어서 적지 않았습니다. 예약 문의 시 매장에 확인해 안내합니다.",
    photosTitle: "객실 사진",
    reserveTitle: "더크라운 예약 문의",
    reserveNote: "요금은 공개하지 않으며 예약 문의 시 안내합니다. 추가 비용과 부가세는 별도입니다. 날짜·시간·인원을 알려주시면 객실 이용 가능 여부를 확인해 연락드립니다.",
    disclaimer: "더크라운은 예약 안내 서비스 운영자의 직영점이 아닌 제휴 매장이며, 위 주소는 운영자의 사업장 주소가 아닙니다.",
  },
  en: {
    title: "Partner venue in Hwanggeum-dong, Daegu · The Crown (더크라운)",
    intro:
      "The Crown is a licensed yuheung jujeom on the 3rd floor of the Hwanggeum Hotel annex in Hwanggeum-dong, Suseong-gu, Daegu. Its business licence was issued by Suseong-gu Office. It is a partner venue, not a venue run by the operator of this website; the operator takes your inquiry, checks with the venue and replies.",
    labels: { name: "Name", license: "Licence type", address: "Address", area: "Floor area", opened: "Opened", hours: "Hours", rooms: "Rooms", time: "Time limit", price: "Prices" },
    name: "The Crown (더크라운)",
    license: "Yuheung jujeom (licensed by Suseong-gu Office, Daegu)",
    addressLocal: "3F, Hwanggeum Hotel annex, 117 Dongdaegu-ro, Suseong-gu, Daegu",
    area: "220 m²",
    opened: "23 July 2026",
    hours: "6 PM – 6 AM the next day",
    rooms: "6 rooms · up to 20 people per room",
    time: "No time limit",
    price: "Not published — given when you inquire",
    extra: "Additional charges and VAT are extra.",
    servicesTitle: "Facilities & services",
    services: { 주차: "Parking", 발렛파킹: "Valet parking", 픽업: "Pickup service", 대리운전: "Designated driver", "카드 결제": "Card payment", 당일: "Same-day booking" },
    servicesNote: "Service fees, the pickup area and closing days have not been confirmed, so they are not listed. We check them with the venue when you inquire.",
    photosTitle: "Room photos",
    reserveTitle: "Inquire about The Crown",
    reserveNote: "Prices are not published and are given when you inquire. Additional charges and VAT are extra. Send your date, time and group size and we will check room availability.",
    disclaimer: "The Crown is a partner venue, not owned or run by the operator, and this is not the operator's address.",
  },
  ja: {
    title: "大邱・黄金洞のカラオケ提携店舗 · ザ・クラウン（더크라운）",
    intro:
      "ザ・クラウンは、大邱市寿城区黄金洞の黄金ホテル別館3階にある遊興酒店です。大邱広域市寿城区庁の営業許可を受けた店舗で、このサイトの運営者が直接運営する店ではなく提携店舗です。予約のお問い合わせは運営者が受け付け、店舗に確認してご案内します。",
    labels: { name: "店名", license: "営業形態", address: "所在地", area: "営業面積", opened: "開業日", hours: "営業時間", rooms: "個室", time: "利用時間", price: "料金" },
    name: "ザ・クラウン（더크라운）",
    license: "遊興酒店営業（大邱広域市寿城区庁 許可）",
    addressLocal: "大邱広域市 寿城区 東大邱路117 黄金ホテル別館3階",
    area: "220㎡",
    opened: "2026年7月23日",
    hours: "午後6時～翌朝6時",
    rooms: "6室・1室最大20名",
    time: "時間制限なし",
    price: "非公開（予約のお問い合わせ時にご案内）",
    extra: "追加料金と付加価値税は別途です。",
    servicesTitle: "設備・サービス",
    services: { 주차: "駐車場あり", 발렛파킹: "バレーパーキング", 픽업: "送迎サービス", 대리운전: "運転代行", "카드 결제": "カード決済可", 당일: "当日予約可" },
    servicesNote: "サービスの料金、送迎エリア、定休日は確認できていないため掲載していません。お問い合わせ時に店舗に確認してご案内します。",
    photosTitle: "個室の写真",
    reserveTitle: "ザ・クラウンの予約問い合わせ",
    reserveNote: "料金は公開しておらず、お問い合わせ時にご案内します。追加料金と付加価値税は別途です。日時と人数をお知らせいただければ、個室の空き状況を確認してご連絡します。",
    disclaimer: "ザ・クラウンは運営者の直営店ではない提携店舗で、この住所は運営者の事業所ではありません。",
  },
  "zh-cn": {
    title: "大邱黄金洞卡拉OK合作门店 · The Crown（더크라운）",
    intro:
      "The Crown 位于大邱寿城区黄金洞黄金酒店别馆3楼，是取得大邱广域市寿城区厅营业许可的游兴酒店。它是合作门店，并非本网站运营者直接经营的门店。预订咨询由运营者受理，向门店确认后回复您。",
    labels: { name: "店名", license: "营业类别", address: "地址", area: "营业面积", opened: "开业日期", hours: "营业时间", rooms: "包厢", time: "使用时间", price: "价格" },
    name: "The Crown（더크라운）",
    license: "游兴酒店营业（大邱广域市寿城区厅许可）",
    addressLocal: "大邱广域市寿城区东大邱路117 黄金酒店别馆3楼",
    area: "220㎡",
    opened: "2026年7月23日",
    hours: "下午6点至次日早上6点",
    rooms: "6间 · 每间最多20人",
    time: "不限时",
    price: "不公开（咨询预订时告知）",
    extra: "附加费用和增值税另计。",
    servicesTitle: "设施与服务",
    services: { 주차: "可停车", 발렛파킹: "代客泊车", 픽업: "接送服务", 대리운전: "代驾", "카드 결제": "可刷卡", 당일: "可当日预订" },
    servicesNote: "服务费用、接送范围和休息日尚未确认，因此没有列出。咨询时我们会向门店确认后告知。",
    photosTitle: "包厢照片",
    reserveTitle: "咨询 The Crown 预订",
    reserveNote: "价格不公开，咨询预订时告知。附加费用和增值税另计。告诉我们日期、时间和人数，我们会确认包厢是否有空并联系您。",
    disclaimer: "The Crown 是合作门店，并非运营者直营，此地址也不是运营者的营业地址。",
  },
  "zh-tw": {
    title: "大邱黃金洞卡拉OK合作店家 · The Crown（더크라운）",
    intro:
      "The Crown 位在大邱壽城區黃金洞黃金飯店別館3樓，是取得大邱廣域市壽城區廳營業許可的遊興酒店。它是合作店家，不是本網站經營者直接經營的店。預約諮詢由經營者受理，向店家確認後再回覆您。",
    labels: { name: "店名", license: "營業類別", address: "地址", area: "營業面積", opened: "開幕日", hours: "營業時間", rooms: "包廂", time: "使用時間", price: "價格" },
    name: "The Crown（더크라운）",
    license: "遊興酒店營業（大邱廣域市壽城區廳許可）",
    addressLocal: "大邱廣域市壽城區東大邱路117 黃金飯店別館3樓",
    area: "220㎡",
    opened: "2026年7月23日",
    hours: "晚上6點至隔天早上6點",
    rooms: "6間 · 每間最多20人",
    time: "不限時",
    price: "不公開（預約諮詢時說明）",
    extra: "額外費用與增值稅另計。",
    servicesTitle: "設施與服務",
    services: { 주차: "可停車", 발렛파킹: "代客泊車", 픽업: "接送服務", 대리운전: "代駕", "카드 결제": "可刷卡", 당일: "可當日預約" },
    servicesNote: "服務費用、接送範圍和公休日尚未確認，所以沒有列出。諮詢時我們會向店家確認後告訴您。",
    photosTitle: "包廂照片",
    reserveTitle: "諮詢 The Crown 預約",
    reserveNote: "價格不公開，預約諮詢時說明。額外費用與增值稅另計。告訴我們日期、時間和人數，我們會確認包廂有沒有空位再聯絡您。",
    disclaimer: "The Crown 是合作店家，不是經營者的直營店，這個地址也不是經營者的營業地址。",
  },
  "zh-hk": {
    title: "大邱黃金洞卡拉OK合作店舖 · The Crown（더크라운）",
    intro:
      "The Crown 位於大邱壽城區黃金洞黃金酒店別館3樓，是持有大邱廣域市壽城區廳營業牌照的遊興酒店。它是合作店舖，並非本網站營運者直接經營的店舖。預約查詢由營運者處理，向店舖確認後回覆您。",
    labels: { name: "店名", license: "營業類別", address: "地址", area: "營業面積", opened: "開業日期", hours: "營業時間", rooms: "房間", time: "使用時間", price: "收費" },
    name: "The Crown（더크라운）",
    license: "遊興酒店營業（大邱廣域市壽城區廳發牌）",
    addressLocal: "大邱廣域市壽城區東大邱路117 黃金酒店別館3樓",
    area: "220平方米",
    opened: "2026年7月23日",
    hours: "晚上6時至翌日早上6時",
    rooms: "6間 · 每間最多20人",
    time: "不限時間",
    price: "不公開（預約查詢時告知）",
    extra: "額外費用及增值稅另計。",
    servicesTitle: "設施及服務",
    services: { 주차: "設停車位", 발렛파킹: "代客泊車", 픽업: "接載服務", 대리운전: "代駕", "카드 결제": "可用信用卡", 당일: "可即日預約" },
    servicesNote: "服務收費、接載範圍及休息日未經確認，所以沒有列出。查詢時我們會向店舖確認後告知。",
    photosTitle: "房間相片",
    reserveTitle: "查詢 The Crown 預約",
    reserveNote: "收費不公開，預約查詢時告知。額外費用及增值稅另計。告訴我們日期、時間及人數，我們會確認房間是否有空並聯絡您。",
    disclaimer: "The Crown 是合作店舖，並非營運者直營，此地址亦不是營運者的營業地址。",
  },
};

export const partnerText = (l: LocaleKey) => PARTNER_TEXT[l];
export type { IntlLocaleKey };
