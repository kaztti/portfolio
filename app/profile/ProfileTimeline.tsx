"use client";

import { useState } from "react";

export interface TimelineEvent {
  date: string;
  period: string;
  title: string;
  color: string;
}

const visibleCount = 3;

export function ProfileTimeline({ events }: { events: readonly TimelineEvent[] }) {
  const [expanded, setExpanded] = useState(false);
  const hiddenCount = Math.max(events.length - visibleCount, 0);
  const shown = expanded ? events : events.slice(-visibleCount);

  return (
    <>
      {hiddenCount > 0 && (
        <button type="button" className="profile-timeline-toggle" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
          {expanded ? "最近の歩みだけ表示" : `それ以前の歩みを見る（${hiddenCount}件）`}
        </button>
      )}
      <ol className="profile-timeline">
        {shown.map(({ date, period, title, color }) => (
          <li key={date} className={`profile-event dot-${color}`}>
            <p className="profile-event-date">
              <time>{date}</time>
              <span>{period}</span>
            </p>
            <p className="profile-event-title">{title}</p>
          </li>
        ))}
      </ol>
    </>
  );
}
