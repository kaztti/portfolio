"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { AchievementImage } from "./data";

export function Gallery({ images }: { images: AchievementImage[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const selected = index === null ? null : images[index];
  const hasMany = images.length > 1;

  const open = (next: number) => {
    setIndex(next);
    dialogRef.current?.showModal();
  };

  const move = (step: number) => setIndex((current) => (current === null ? current : (current + step + images.length) % images.length));

  return (
    <>
      <ul className="adv-gallery">
        {images.map((image, imageIndex) => (
          <li key={image.src}>
            <button type="button" className="adv-gallery-item" onClick={() => open(imageIndex)} aria-label={`拡大: ${image.alt}`}>
              <Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes="(max-width: 767px) 45vw, 260px" />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className="adv-lightbox"
        onKeyDown={(event) => {
          event.stopPropagation();
          if (!hasMany) return;
          if (event.key === "ArrowLeft") move(-1);
          if (event.key === "ArrowRight") move(1);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
        onClose={() => setIndex(null)}
      >
        {selected && (
          <figure className="adv-lightbox-figure">
            <Image src={selected.src} alt={selected.alt} width={selected.width} height={selected.height} sizes="90vw" />
            <figcaption>
              {hasMany && (
                <span className="adv-lightbox-count">
                  {(index ?? 0) + 1} / {images.length}
                </span>
              )}
              {selected.alt}
            </figcaption>
          </figure>
        )}
        <div className="adv-lightbox-actions">
          {hasMany && (
            <button type="button" className="mc-button" onClick={() => move(-1)} aria-label="前の画像">
              ← 前へ
            </button>
          )}
          <button type="button" className="mc-button" onClick={() => dialogRef.current?.close()}>
            閉じる
          </button>
          {hasMany && (
            <button type="button" className="mc-button" onClick={() => move(1)} aria-label="次の画像">
              次へ →
            </button>
          )}
        </div>
      </dialog>
    </>
  );
}
