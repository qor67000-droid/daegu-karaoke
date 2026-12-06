import type { LocaleKey } from "@/lib/i18n/locales";

/**
 * 더크라운 단독 페이지(/the-crown/, /{locale}/the-crown/) 문구.
 * 검색 의도: 황금동·수성구 가라오케(위치), 대구 가라오케 가격(요금), 단체룸(객실), 예약(방법).
 * 홈은 '대구 가라오케 예약 문의'(넓은 의도), 유흥주점·단란주점 페이지는 업종 의도를 맡으므로 여기서는 매장 사실 정보에 집중한다.
 * 사실 정보는 config/site.ts partners[0] 와 partner-text.ts 의 확인된 내용만 쓴다.
 * 미확인(휴무일, 픽업 지역·서비스 비용, 기본 주대 구성·적용 단위, 룸비·TC 금액, 할인, 가까운 역·출구)은 어떤 언어에도 쓰지 않는다.
 */
export interface VenueText {
  nav: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lead: string;
  quickTitle: string;
  sameDayLabel: string;
  sameDay: string;
  groupTitle: string;
  groupBody: string;
  locationTitle: string;
  locationBody: string;
  mapLabel: string;
  howTitle: string;
  steps: string[];
  contactTitle: string;
  faqTitle: string;
  faq: { q: string; a: string }[];
  homeLink: string;
}

export const VENUE_TEXT: Record<LocaleKey, VenueText> = {
  ko: {
    nav: "더크라운",
    metaTitle: "황금동 가라오케 더크라운 | 대구 수성구 유흥주점 요금·객실·위치",
    metaDescription:
      "대구 수성구 황금동 황금호텔 별관 3층 유흥주점 더크라운의 기본 주대(25만 원, 룸비·접객원 TC·부가세 별도), 객실 6개·객실별 최대 20명, 영업시간, 위치와 예약 방법을 안내합니다.",
    h1: "대구 황금동 가라오케, 더크라운",
    lead: "더크라운은 대구 수성구 황금동 황금호텔 별관 3층에 있는 유흥주점입니다(수성구청 영업허가). 요금, 객실, 영업시간, 위치, 예약 방법을 이 페이지에서 한 번에 확인할 수 있습니다. 이 사이트 운영자의 직영점이 아닌 제휴 매장이며, 예약 문의는 운영자가 받아 매장에 확인한 뒤 안내합니다.",
    quickTitle: "한눈에 보기",
    sameDayLabel: "예약",
    sameDay: "당일 예약 가능",
    groupTitle: "객실과 단체 이용",
    groupBody:
      "객실은 6개이고 객실별로 최대 20명까지 이용할 수 있으며, 이용 시간 제한은 없습니다. 회식이나 모임처럼 인원이 많다면 문의할 때 정확한 인원을 알려 주세요. 20명이 넘을 때 객실을 나눠 이용할 수 있는지는 날짜별로 매장에 확인해 안내합니다.",
    locationTitle: "위치·찾아오는 길",
    locationBody:
      "주소는 대구광역시 수성구 동대구로 117, 황금동 황금호텔 별관 3층입니다. 주차와 발렛파킹이 가능하고 픽업과 대리운전도 이용할 수 있습니다. 서비스 비용과 픽업 가능 지역은 확인된 내용이 아니어서 문의 시 매장에 확인해 안내합니다.",
    mapLabel: "카카오맵에서 위치 보기",
    howTitle: "예약 방법",
    steps: [
      "전화·문자·카카오톡·LINE·텔레그램 중 편한 방법으로 날짜, 도착 시간, 인원을 보내 주세요.",
      "운영자가 더크라운에 해당 시간의 객실 이용 가능 여부를 확인합니다. 당일 예약도 가능합니다.",
      "확인 결과와 최종 이용 금액을 안내해 드리며, 내용에 동의하시면 예약이 확정됩니다.",
    ],
    contactTitle: "더크라운 예약 문의",
    faqTitle: "더크라운 자주 묻는 질문",
    faq: [
      { q: "기본 주대 25만 원이 전체 이용 금액인가요?", a: "아니요. 기본 주대 25만 원에 룸비, 접객원 TC, 부가세가 별도로 더해집니다. 최종 이용 금액은 예약 상담 시 안내합니다." },
      { q: "몇 명까지 이용할 수 있나요?", a: "객실은 6개이며 객실별 최대 20명까지 이용할 수 있습니다. 인원이 더 많으면 문의하실 때 알려 주세요. 객실 배정 가능 여부를 매장에 확인해 안내합니다." },
      { q: "영업시간은 어떻게 되나요? 당일 예약도 되나요?", a: "오후 6시부터 다음 날 오전 6시까지 영업하며 당일 예약이 가능합니다. 휴무일은 확인된 내용이 아니어서 문의 시 안내합니다." },
      { q: "더크라운은 노래방(노래연습장)인가요?", a: "아니요. 더크라운은 수성구청의 영업허가를 받은 유흥주점으로, 노래연습장과는 다른 업종입니다. 청소년유해업소이므로 만 19세 이상만 이용할 수 있습니다." },
      { q: "카드 결제가 되나요?", a: "네, 카드 결제가 가능합니다." },
    ],
    homeLink: "대구 가라오케 예약 문의 홈으로",
  },
  en: {
    nav: "The Crown",
    metaTitle: "The Crown Karaoke Bar, Hwanggeum-dong Daegu | Prices & Rooms",
    metaDescription:
      "The Crown, a licensed yuheung jujeom in Hwanggeum-dong, Daegu: base table charge ₩250,000 (room, TC and VAT extra), 6 rooms for up to 20 each, open 6 PM–6 AM.",
    h1: "The Crown, a karaoke bar in Hwanggeum-dong, Daegu",
    lead: "The Crown is a yuheung jujeom (licensed by Suseong-gu Office) on the 3rd floor of the Hwanggeum Hotel annex in Hwanggeum-dong, Suseong-gu, Daegu. This page gathers its prices, rooms, opening hours, location and how to book. It is a partner venue, not run by the operator of this website; the operator takes your inquiry and checks with the venue.",
    quickTitle: "At a glance",
    sameDayLabel: "Booking",
    sameDay: "Same-day booking available",
    groupTitle: "Rooms and groups",
    groupBody:
      "There are 6 rooms, each for up to 20 people, with no time limit. For a company dinner or a large group, tell us the exact number of people when you inquire. If you are more than 20, we check with the venue whether rooms can be split for your date.",
    locationTitle: "Location",
    locationBody:
      "Address: 3F, Hwanggeum Hotel annex, 117 Dongdaegu-ro, Suseong-gu, Daegu. Parking and valet parking are available, as are pickup and designated-driver services. Service fees and the pickup area have not been confirmed, so we check them with the venue when you inquire.",
    mapLabel: "View on Kakao Map",
    howTitle: "How to book",
    steps: [
      "Send your date, arrival time and group size by phone, SMS, KakaoTalk, LINE or Telegram.",
      "The operator checks room availability for that time with The Crown. Same-day bookings are possible.",
      "We reply with the result and the final total. The booking is confirmed only once you agree.",
    ],
    contactTitle: "Inquire about The Crown",
    faqTitle: "The Crown — FAQ",
    faq: [
      { q: "Is the ₩250,000 base table charge the total cost?", a: "No. The room charge, host/hostess service fee (TC) and VAT are added to the ₩250,000 base table charge. We tell you the final total when you inquire." },
      { q: "How many people can a room hold?", a: "There are 6 rooms, each for up to 20 people. If your group is larger, tell us when you inquire and we will check with the venue." },
      { q: "What are the opening hours? Can I book for today?", a: "It is open from 6 PM to 6 AM the next day, and same-day bookings are possible. Closing days have not been confirmed, so ask us." },
      { q: "Is The Crown a noraebang (singing room)?", a: "No. The Crown is a yuheung jujeom licensed by Suseong-gu Office, a different business type from a noraebang. Only adults aged 19 or over may enter." },
      { q: "Can I pay by card?", a: "Yes, card payment is accepted." },
    ],
    homeLink: "Back to Daegu karaoke booking",
  },
  ja: {
    nav: "ザ・クラウン",
    metaTitle: "大邱・黄金洞のカラオケ ザ・クラウン｜料金・個室・場所",
    metaDescription:
      "大邱市寿城区黄金洞、黄金ホテル別館3階の遊興酒店ザ・クラウン。基本酒代25万ウォン（ルーム料金・接客員TC・付加価値税は別途）、6室・1室最大20名、営業時間、場所と予約方法をご案内します。",
    h1: "大邱・黄金洞のカラオケ、ザ・クラウン",
    lead: "ザ・クラウンは、大邱市寿城区黄金洞の黄金ホテル別館3階にある遊興酒店（寿城区庁 営業許可）です。料金、個室、営業時間、場所、予約方法をこのページでまとめて確認できます。このサイトの運営者の直営店ではなく提携店舗で、予約のお問い合わせは運営者が受け付けて店舗に確認します。",
    quickTitle: "概要",
    sameDayLabel: "予約",
    sameDay: "当日予約可",
    groupTitle: "個室と団体利用",
    groupBody:
      "個室は6室で、1室最大20名まで利用でき、時間制限はありません。会食や団体など人数が多い場合は、お問い合わせ時に正確な人数をお知らせください。20名を超える場合に個室を分けて使えるかは、日付ごとに店舗に確認してご案内します。",
    locationTitle: "場所・アクセス",
    locationBody:
      "住所は大邱広域市 寿城区 東大邱路117、黄金ホテル別館3階です。駐車場とバレーパーキングがあり、送迎と運転代行も利用できます。サービスの料金と送迎エリアは確認できていないため、お問い合わせ時に店舗に確認してご案内します。",
    mapLabel: "カカオマップで場所を見る",
    howTitle: "予約方法",
    steps: [
      "電話・SMS・カカオトーク・LINE・テレグラムのいずれかで、日付・到着時間・人数をお送りください。",
      "運営者がザ・クラウンにその時間の個室の空きを確認します。当日予約も可能です。",
      "確認結果と最終的な利用金額をご案内し、ご同意いただいた時点で予約が確定します。",
    ],
    contactTitle: "ザ・クラウンの予約問い合わせ",
    faqTitle: "ザ・クラウン よくある質問",
    faq: [
      { q: "基本酒代25万ウォンが利用料金の総額ですか？", a: "いいえ。基本酒代25万ウォンに、ルーム料金、接客員TC、付加価値税が別途加算されます。最終的な利用金額は予約のご相談時にご案内します。" },
      { q: "何名まで利用できますか？", a: "個室は6室で、1室最大20名まで利用できます。それ以上の人数の場合はお問い合わせ時にお知らせください。店舗に確認してご案内します。" },
      { q: "営業時間は？当日予約はできますか？", a: "午後6時から翌朝6時まで営業しており、当日予約も可能です。定休日は確認できていないため、お問い合わせください。" },
      { q: "ザ・クラウンはノレバン（カラオケボックス）ですか？", a: "いいえ。ザ・クラウンは寿城区庁の営業許可を受けた遊興酒店で、ノレバン（歌練習場）とは異なる業種です。19歳以上の方のみ利用できます。" },
      { q: "カードは使えますか？", a: "はい、カード決済が可能です。" },
    ],
    homeLink: "大邱カラオケ予約のトップへ",
  },
  "zh-cn": {
    nav: "The Crown",
    metaTitle: "大邱黄金洞卡拉OK The Crown｜价格、包厢、位置",
    metaDescription:
      "The Crown 位于大邱寿城区黄金洞黄金酒店别馆3楼，是持证游兴酒店。基本酒水费25万韩元（包厢费、接待人员服务费TC、增值税另计），6间包厢、每间最多20人，介绍营业时间、位置和预订方法。",
    h1: "大邱黄金洞卡拉OK：The Crown",
    lead: "The Crown 是位于大邱寿城区黄金洞黄金酒店别馆3楼的游兴酒店（寿城区厅营业许可）。您可以在本页一次查看价格、包厢、营业时间、位置和预订方法。它是合作门店，并非本网站运营者直营；预订咨询由运营者受理并向门店确认。",
    quickTitle: "一览",
    sameDayLabel: "预订",
    sameDay: "可当日预订",
    groupTitle: "包厢与团体",
    groupBody:
      "共有6间包厢，每间最多20人，不限时。聚餐或团体人数较多时，请在咨询时告诉我们准确人数。超过20人时能否分开使用包厢，我们会按日期向门店确认后告知。",
    locationTitle: "位置与交通",
    locationBody:
      "地址：大邱广域市寿城区东大邱路117，黄金酒店别馆3楼。可停车和代客泊车，也提供接送和代驾。服务费用和接送范围尚未确认，咨询时我们会向门店确认后告知。",
    mapLabel: "在 Kakao 地图查看位置",
    howTitle: "预订方法",
    steps: [
      "通过电话、短信、KakaoTalk、LINE 或 Telegram 发送日期、到店时间和人数。",
      "运营者向 The Crown 确认该时段是否有空包厢。也可以当日预订。",
      "我们会告知确认结果和最终消费金额，您同意后预订才成立。",
    ],
    contactTitle: "咨询 The Crown 预订",
    faqTitle: "The Crown 常见问题",
    faq: [
      { q: "基本酒水费25万韩元是总消费金额吗？", a: "不是。在基本酒水费25万韩元之外，还需另外加收包厢费、接待人员服务费（TC）和增值税。最终消费金额在预订咨询时告知。" },
      { q: "最多可以几个人？", a: "共有6间包厢，每间最多20人。人数更多时请在咨询时告诉我们，我们会向门店确认。" },
      { q: "营业时间是？可以当日预订吗？", a: "营业时间为下午6点至次日早上6点，可以当日预订。休息日尚未确认，请咨询我们。" },
      { q: "The Crown 是 KTV 练歌房（노래방）吗？", a: "不是。The Crown 是取得寿城区厅营业许可的游兴酒店，与练歌房（노래연습장）属于不同业态。仅限19岁及以上成人进入。" },
      { q: "可以刷卡吗？", a: "可以，支持刷卡付款。" },
    ],
    homeLink: "返回大邱卡拉OK预订首页",
  },
  "zh-tw": {
    nav: "The Crown",
    metaTitle: "大邱黃金洞卡拉OK The Crown｜價格、包廂、位置",
    metaDescription:
      "The Crown 位在大邱壽城區黃金洞黃金飯店別館3樓，是持照遊興酒店。基本酒水費25萬韓元（包廂費、接待人員服務費TC、增值稅另計），6間包廂、每間最多20人，介紹營業時間、位置與預約方式。",
    h1: "大邱黃金洞卡拉OK：The Crown",
    lead: "The Crown 是位在大邱壽城區黃金洞黃金飯店別館3樓的遊興酒店（壽城區廳營業許可）。您可以在這一頁一次看到價格、包廂、營業時間、位置和預約方式。它是合作店家，不是本網站經營者直營；預約諮詢由經營者受理並向店家確認。",
    quickTitle: "一覽",
    sameDayLabel: "預約",
    sameDay: "可當日預約",
    groupTitle: "包廂與團體",
    groupBody:
      "共有6間包廂，每間最多20人，不限時。聚餐或團體人數較多時，請在諮詢時告訴我們確切人數。超過20人時能否分開使用包廂，我們會依日期向店家確認後說明。",
    locationTitle: "位置與交通",
    locationBody:
      "地址：大邱廣域市壽城區東大邱路117，黃金飯店別館3樓。可停車與代客泊車，也有接送和代駕服務。服務費用與接送範圍尚未確認，諮詢時我們會向店家確認後告訴您。",
    mapLabel: "在 Kakao 地圖查看位置",
    howTitle: "預約方式",
    steps: [
      "透過電話、簡訊、KakaoTalk、LINE 或 Telegram 傳送日期、到店時間和人數。",
      "經營者向 The Crown 確認該時段有沒有空包廂。也可以當日預約。",
      "我們會告知確認結果與最終消費金額，您同意後預約才成立。",
    ],
    contactTitle: "諮詢 The Crown 預約",
    faqTitle: "The Crown 常見問題",
    faq: [
      { q: "基本酒水費25萬韓元是總消費金額嗎？", a: "不是。基本酒水費25萬韓元之外，還會另外加收包廂費、接待人員服務費（TC）與增值稅。最終消費金額在預約諮詢時說明。" },
      { q: "最多可以幾個人？", a: "共有6間包廂，每間最多20人。人數更多時請在諮詢時告訴我們，我們會向店家確認。" },
      { q: "營業時間是？可以當日預約嗎？", a: "營業時間為晚上6點至隔天早上6點，可以當日預約。公休日尚未確認，請向我們詢問。" },
      { q: "The Crown 是 KTV 練歌房（노래방）嗎？", a: "不是。The Crown 是取得壽城區廳營業許可的遊興酒店，與練歌房（노래연습장）是不同業態。僅限19歲以上成人進入。" },
      { q: "可以刷卡嗎？", a: "可以，支援刷卡付款。" },
    ],
    homeLink: "回到大邱卡拉OK預約首頁",
  },
  "zh-hk": {
    nav: "The Crown",
    metaTitle: "大邱黃金洞卡拉OK The Crown｜收費、房間、位置",
    metaDescription:
      "The Crown 位於大邱壽城區黃金洞黃金酒店別館3樓，是持牌遊興酒店。基本酒水費25萬韓元（房間費、接待人員服務費TC、增值稅另計），6間房、每間最多20人，介紹營業時間、位置及預約方法。",
    h1: "大邱黃金洞卡拉OK：The Crown",
    lead: "The Crown 是位於大邱壽城區黃金洞黃金酒店別館3樓的遊興酒店（壽城區廳營業牌照）。您可在本頁一次查看收費、房間、營業時間、位置及預約方法。它是合作店舖，並非本網站營運者直營；預約查詢由營運者處理並向店舖確認。",
    quickTitle: "一覽",
    sameDayLabel: "預約",
    sameDay: "可即日預約",
    groupTitle: "房間及團體",
    groupBody:
      "共有6間房，每間最多20人，不限時間。聚餐或團體人數較多時，請於查詢時告訴我們確實人數。超過20人時可否分開使用房間，我們會按日期向店舖確認後告知。",
    locationTitle: "位置及交通",
    locationBody:
      "地址：大邱廣域市壽城區東大邱路117，黃金酒店別館3樓。設停車位及代客泊車，亦提供接載及代駕服務。服務收費及接載範圍未經確認，查詢時我們會向店舖確認後告知。",
    mapLabel: "在 Kakao 地圖查看位置",
    howTitle: "預約方法",
    steps: [
      "透過電話、短訊、KakaoTalk、LINE 或 Telegram 傳送日期、到達時間及人數。",
      "營運者向 The Crown 確認該時段是否有空房。亦可即日預約。",
      "我們會告知確認結果及最終消費金額，您同意後預約才算確定。",
    ],
    contactTitle: "查詢 The Crown 預約",
    faqTitle: "The Crown 常見問題",
    faq: [
      { q: "基本酒水費25萬韓元是總消費金額嗎？", a: "不是。基本酒水費25萬韓元以外，房間費、接待人員服務費（TC）及增值稅會另外收取。最終消費金額於預約查詢時告知。" },
      { q: "最多可以幾多人？", a: "共有6間房，每間最多20人。人數更多時請於查詢時告訴我們，我們會向店舖確認。" },
      { q: "營業時間是？可以即日預約嗎？", a: "營業時間為晚上6時至翌日早上6時，可即日預約。休息日未經確認，請向我們查詢。" },
      { q: "The Crown 是卡拉OK房（노래방）嗎？", a: "不是。The Crown 是持有壽城區廳營業牌照的遊興酒店，與卡拉OK房（노래연습장）屬不同業態。只限19歲或以上成人進入。" },
      { q: "可以用信用卡嗎？", a: "可以，接受信用卡付款。" },
    ],
    homeLink: "返回大邱卡拉OK預約主頁",
  },
};
