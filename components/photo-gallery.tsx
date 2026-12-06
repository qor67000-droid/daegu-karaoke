"use client";

import { useEffect, useRef, useState } from "react";
import type { PartnerPhoto } from "@/lib/types";
import type { LocaleKey } from "@/lib/i18n/locales";

/**
 * 제휴 매장 실사진 갤러리.
 * - <img srcset> + width/height 명시(CLS 방지) + loading="lazy"(첫 화면 밖)
 * - 확대 보기: <dialog>. JS가 없으면 링크가 원본 크기 WebP 파일을 그대로 연다(검색엔진도 링크·이미지를 수집 가능).
 * - 사진 보호(이 갤러리 한정): 우클릭 메뉴·드래그 차단, 모바일 길게 누르기 메뉴 억제(.photo-protect, globals.css).
 *   완전한 차단은 불가능(개발자 도구·캡처·네트워크로 저장 가능). 크롤링용 <img>/href는 유지한다.
 */
const block = (e: { preventDefault: () => void }) => e.preventDefault();
const BASE = (() => {
  const raw = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/^\/+|\/+$/g, "");
  return raw ? `/${raw}` : "";
})();
const src = (p: PartnerPhoto, w: number) => `${BASE}/images/the-crown/${p.file}-${w}.webp`;

const LABELS: Record<LocaleKey, { open: string; close: string; prev: string; next: string }> = {
  ko: { open: "크게 보기", close: "닫기", prev: "이전 사진", next: "다음 사진" },
  en: { open: "View larger", close: "Close", prev: "Previous photo", next: "Next photo" },
  ja: { open: "拡大して見る", close: "閉じる", prev: "前の写真", next: "次の写真" },
  "zh-cn": { open: "查看大图", close: "关闭", prev: "上一张", next: "下一张" },
  "zh-tw": { open: "查看大圖", close: "關閉", prev: "上一張", next: "下一張" },
  "zh-hk": { open: "查看大圖", close: "關閉", prev: "上一張", next: "下一張" },
};

export function PhotoGallery({ photos, locale = "ko" }: { photos: PartnerPhoto[]; locale?: LocaleKey }) {
  const [open, setOpen] = useState<number | null>(null);
  const ref = useRef<HTMLDialogElement>(null);
  const L = LABELS[locale];

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open !== null && !d.open) d.showModal();
    if (open === null && d.open) d.close();
  }, [open]);

  const cur = open !== null ? photos[open] : null;
  return (
    <>
      <ul
        className="grid grid-cols-2 gap-3 lg:grid-cols-4"
        data-testid="partner-gallery"
        onContextMenu={block}
        onDragStart={block}
      >
        {photos.map((p, i) => {
          const max = p.widths[p.widths.length - 1]!;
          return (
            <li key={p.file}>
              <a
                href={src(p, max)}
                onClick={(e) => {
                  e.preventDefault();
                  setOpen(i);
                }}
                className="photo-protect group overflow-hidden rounded-xl border border-line focus-visible:outline-2 focus-visible:outline-gold"
                aria-label={`${p.alt[locale]} — ${L.open}`}
                data-track="click_photo"
              >
                <img
                  src={src(p, p.widths[0]!)}
                  srcSet={p.widths.map((w) => `${src(p, w)} ${w}w`).join(", ")}
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  width={p.width}
                  height={p.height}
                  alt={p.alt[locale]}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className="h-auto w-full transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </a>
            </li>
          );
        })}
      </ul>
      <dialog
        ref={ref}
        onClose={() => setOpen(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setOpen(null);
        }}
        className="m-auto max-h-[92vh] max-w-[min(92vw,900px)] bg-transparent p-0 backdrop:bg-black/85"
        aria-label={cur?.alt[locale]}
        data-testid="photo-dialog"
      >
        {cur && (
          <figure className="relative" onContextMenu={block} onDragStart={block}>
            <span className="photo-protect rounded-xl">
            <img
              src={src(cur, cur.widths[cur.widths.length - 1]!)}
              width={cur.width}
              height={cur.height}
              alt={cur.alt[locale]}
              draggable={false}
              className="max-h-[82vh] w-auto rounded-xl object-contain"
            />
            </span>
            <figcaption className="mt-2 text-center text-sm text-ivory/85">{cur.alt[locale]}</figcaption>
            <div className="mt-3 flex justify-center gap-2">
              <button type="button" className="btn-ghost" onClick={() => setOpen((open! + photos.length - 1) % photos.length)}>
                {L.prev}
              </button>
              <button type="button" className="btn-gold" onClick={() => setOpen(null)} data-testid="photo-close">
                {L.close}
              </button>
              <button type="button" className="btn-ghost" onClick={() => setOpen((open! + 1) % photos.length)}>
                {L.next}
              </button>
            </div>
          </figure>
        )}
      </dialog>
    </>
  );
}
