"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { ExternalLink } from "../_components/ExternalLink";
import type { Work } from "./data";
import { TweetEmbed } from "./TweetEmbed";

function WorkCard({ work }: { work: Work }) {
  const { date, description, id, inProgress, links, tags, title, tweetUrl } = work;

  return (
    <li id={id} className="work-card">
      <TweetEmbed url={tweetUrl} title={title} />
      <div className="work-caption">
        {inProgress && <p className="work-status">制作中</p>}
        {description && <p className="work-desc">{description}</p>}
        <div className="work-meta">
          {tags && (
            <ul className="work-tags" aria-label="使用技術">
              {tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          )}
          <time className="work-date">{date}</time>
        </div>
        {links && (
          <ul className="work-links" aria-label="関連リンク">
            {links.map(({ href, label }) => (
              <li key={href}>
                <ExternalLink href={href}>{label}</ExternalLink>
              </li>
            ))}
          </ul>
        )}
      </div>
    </li>
  );
}

function useScrollEdges(trackRef: RefObject<HTMLUListElement | null>) {
  const [edges, setEdges] = useState({ atStart: true, atEnd: true });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const update = () =>
      setEdges({
        atStart: track.scrollLeft <= 1,
        atEnd: track.scrollLeft + track.clientWidth >= track.scrollWidth - 1,
      });
    const observer = new ResizeObserver(update);

    update();
    observer.observe(track);
    track.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      track.removeEventListener("scroll", update);
    };
  }, [trackRef]);

  return edges;
}

export function WorksCarousel({ items, label }: { items: Work[]; label: string }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const { atStart, atEnd } = useScrollEdges(trackRef);
  const fitsOnScreen = atStart && atEnd;

  const scroll = (direction: 1 | -1) => {
    const track = trackRef.current;
    track?.scrollBy({ left: direction * track.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <div className="works-carousel">
      <div className={`works-carousel-controls ${fitsOnScreen ? "is-hidden" : ""}`}>
        <span className="works-count">{items.length}件</span>
        <button type="button" className="works-arrow" onClick={() => scroll(-1)} disabled={atStart} aria-label={`${label}を前へ`}>
          ‹
        </button>
        <button type="button" className="works-arrow" onClick={() => scroll(1)} disabled={atEnd} aria-label={`${label}を次へ`}>
          ›
        </button>
      </div>
      <ul ref={trackRef} className="works-track" aria-label={label}>
        {items.map((work) => (
          <WorkCard key={work.id} work={work} />
        ))}
      </ul>
    </div>
  );
}
