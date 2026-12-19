import { BackToTitle } from "../_components/BackToTitle";
import { ExternalLink } from "../_components/ExternalLink";
import { ItemSprite } from "../_game/pixels";
import { achievementSections, type Achievement } from "./data";
import { Gallery } from "./Gallery";
import "./achievements.css";

function AchievementNode({ achievement }: { achievement: Achievement }) {
  const { date, description, highlights, icon, images, links, role, tags, title, type } = achievement;

  return (
    <article className="adv-node">
      <div className={`adv-icon-frame type-${type}`} aria-hidden="true">
        <ItemSprite icon={icon} size={32} />
      </div>
      <div className="adv-content">
        <h3 className={`adv-title title-${type}`}>{title}</h3>
        {role && <p className="adv-role">{role}</p>}

        {highlights && (
          <ul className="adv-highlights">
            {highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        )}

        {tags && (
          <ul className="adv-tags" aria-label="担当業務">
            {tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        )}

        {description && <p className="adv-desc">{description}</p>}
        {images && <Gallery images={images} />}

        {links && (
          <ul className="adv-links" aria-label="関連リンク">
            {links.map(({ href, label }) => (
              <li key={href}>
                <ExternalLink href={href}>{label}</ExternalLink>
              </li>
            ))}
          </ul>
        )}

        {date && <time className="adv-date">期間: {date}</time>}
      </div>
    </article>
  );
}

export default function AchievementsPage() {
  return (
    <main className="mc-container achievements-page">
      <h1 className="page-title">ADVANCEMENTS</h1>

      <section className="adv-window" aria-label="実績一覧">
        <h2 className="adv-header">MY ACHIEVEMENTS</h2>
        <div className="adv-body">
          <div className="adv-columns">
            {achievementSections.map(({ id, items, title }) => (
              <section key={id} className="adv-section">
                <h2 className="adv-section-heading">{title}</h2>
                {items.length > 0 ? (
                  items.map((achievement) => <AchievementNode key={achievement.id} achievement={achievement} />)
                ) : (
                  <p className="adv-section-empty">準備中</p>
                )}
              </section>
            ))}
          </div>
        </div>
      </section>

      <BackToTitle className="achievements-back-button" />
    </main>
  );
}
