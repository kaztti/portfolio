import type { Metadata } from "next";
import { BackToTitle } from "../_components/BackToTitle";
import { workSections } from "./data";
import { WorksCarousel } from "./WorksCarousel";
import "./works.css";

export const metadata: Metadata = {
  title: "作品一覧 | Kazutti Portfolio",
  description: "Kazutti が Minecraft 向けに作ったプラグインなどの作品一覧です。",
};

const visibleSections = workSections.filter(({ items }) => items.length > 0);

export default function WorksPage() {
  return (
    <main className="mc-container works-page">
      <header className="works-intro">
        <h1 className="page-title">WORKS</h1>
        <p className="works-lead">Minecraft 向けに作ったものです。動画は X の投稿から再生できます。</p>
      </header>

      {visibleSections.map(({ id, items, title }) => (
        <section key={id} className="works-section" aria-labelledby={`works-${id}`}>
          <div className="works-section-header">
            <h2 id={`works-${id}`} className="works-section-title">
              {title}
            </h2>
          </div>
          <WorksCarousel items={items} label={title} />
          {items.length > 3 && <p className="works-hint">横にスクロールすると、ほかの作品も見られます。</p>}
        </section>
      ))}

      <BackToTitle />
    </main>
  );
}
