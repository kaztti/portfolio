"use client";

import { useEffect, useRef, useState } from "react";

type Twttr = { widgets: { load: (element?: HTMLElement) => void } };

const widgetsSrc = "https://platform.twitter.com/widgets.js";

function loadWidgets(): Promise<Twttr | undefined> {
  const existing = (window as Window & { twttr?: Twttr }).twttr;
  if (existing?.widgets) return Promise.resolve(existing);

  return new Promise((resolve) => {
    let script = document.querySelector<HTMLScriptElement>(`script[src="${widgetsSrc}"]`);
    if (!script) {
      script = document.createElement("script");
      script.src = widgetsSrc;
      script.async = true;
      document.body.appendChild(script);
    }
    script.addEventListener("load", () => resolve((window as Window & { twttr?: Twttr }).twttr));
    script.addEventListener("error", () => resolve(undefined));
  });
}

type Status = "loading" | "loaded" | "failed";

export function TweetEmbed({ url, title }: { url: string; title: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<Status>("loading");

  useEffect(() => {
    const target = ref.current;
    if (!target) return;

    let cancelled = false;
    let timeout: ReturnType<typeof setTimeout> | undefined;

    const observer = new MutationObserver(() => {
      if (target.querySelector("iframe") && !target.querySelector("blockquote")) {
        setStatus("loaded");
        observer.disconnect();
      }
    });
    observer.observe(target, { childList: true, subtree: true });

    const start = () => {
      timeout = setTimeout(() => setStatus((current) => (current === "loading" ? "failed" : current)), 8000);
      loadWidgets().then((twttr) => {
        if (cancelled) return;
        if (twttr) twttr.widgets.load(target);
        else setStatus("failed");
      });
    };

    const visibility = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          visibility.disconnect();
          start();
        }
      },
      { rootMargin: "300px" },
    );
    visibility.observe(target);

    return () => {
      cancelled = true;
      observer.disconnect();
      visibility.disconnect();
      clearTimeout(timeout);
    };
  }, [url]);

  return (
    <div className={`work-tweet is-${status}`}>
      {status !== "loaded" && (
        <a href={url} target="_blank" rel="noopener noreferrer" className="work-tweet-placeholder">
          <span className="work-tweet-title">{title}</span>
          <span className="work-tweet-status">{status === "failed" ? "X で開く ↗" : "投稿を読み込んでいます"}</span>
        </a>
      )}
      <div ref={ref}>
        <blockquote className="twitter-tweet" data-lang="ja" data-dnt="true">
          <a href={url}>{title}</a>
        </blockquote>
      </div>
    </div>
  );
}
