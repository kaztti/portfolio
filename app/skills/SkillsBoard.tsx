"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { allWorks } from "../works/data";
import { ItemSprite } from "../_game/pixels";
import { categories, skillList, type Skill, type SkillCategory } from "./data";

const maximumSkillLevel = 5;

const levelLabels = ["", "学習中", "基本を使える", "一人で作品を作れる", "実践で使っている", "得意分野"];

const isCategory = (value: string | null): value is SkillCategory => categories.some(({ id }) => id === value);

function SkillBadge({ badge }: { badge: Skill["badge"] }) {
  const size = badge.text.length <= 3 ? "is-short" : badge.text.length <= 5 ? "is-medium" : "is-long";
  return (
    <span className={`skill-badge ${size}`} style={{ background: badge.background, color: badge.color }} aria-hidden="true">
      {badge.text}
    </span>
  );
}

function SkillLevel({ level }: { level: number }) {
  return (
    <div className="skill-level" role="img" aria-label={`レベル ${level} / ${maximumSkillLevel}`}>
      {Array.from({ length: maximumSkillLevel }, (_, index) => (
        <span key={index} className={index < level ? "skill-level-cell is-filled" : "skill-level-cell"} />
      ))}
    </div>
  );
}

function SkillPanel({ category }: { category: SkillCategory }) {
  const visibleSkills = skillList.filter((skill) => skill.category === category);
  const [selectedId, setSelectedId] = useState(visibleSkills[0].id);
  const selected = visibleSkills.find(({ id }) => id === selectedId) ?? visibleSkills[0];
  const { name: categoryName, note }: { name: string; note?: string } = categories.find(({ id }) => id === category) ?? categories[0];
  const relatedWorks = allWorks.filter(({ skills }) => skills?.includes(selected.id));

  return (
    <div className="skills-panel" role="tabpanel" aria-label={categoryName}>
      <div className="skills-inventory">
        <h2 className="skills-heading">{categoryName}</h2>
        {note && <p className="skills-note">{note}</p>}
        <ul className="skills-grid">
          {visibleSkills.map((skill) => (
            <li key={skill.id}>
              <button
                type="button"
                className={`skill-slot ${skill.id === selected.id ? "is-selected" : ""}`}
                aria-pressed={skill.id === selected.id}
                aria-label={skill.name}
                title={skill.name}
                onClick={() => setSelectedId(skill.id)}
                onMouseEnter={() => setSelectedId(skill.id)}
              >
                <SkillBadge badge={skill.badge} />
              </button>
            </li>
          ))}
        </ul>

        <details className="skills-legend">
          <summary>レベルの目安</summary>
          <ol>
            {levelLabels.slice(1).map((label, index) => (
              <li key={label}>
                <span className="skills-legend-level">Lv{index + 1}</span>
                {label}
              </li>
            ))}
          </ol>
        </details>

        {category === "minecraft" && (
          <Link href="/works" className="link-button skills-works-link">
            作品一覧へ
          </Link>
        )}
      </div>

      <article className="skill-detail" aria-live="polite">
        <div className="skill-detail-header">
          <span className="skill-detail-icon">
            <SkillBadge badge={selected.badge} />
          </span>
          <h3 className={`skill-detail-name ${selected.level >= maximumSkillLevel ? "is-master" : ""}`}>{selected.name}</h3>
        </div>
        <dl className="skill-detail-meta">
          <div>
            <dt>レベル</dt>
            <dd>
              <SkillLevel level={selected.level} />
              <span className="skill-level-text">
                {selected.level} / {maximumSkillLevel}
              </span>
              <span className="skill-level-label">{levelLabels[selected.level]}</span>
            </dd>
          </div>
          <div>
            <dt>経験</dt>
            <dd>{selected.experience}</dd>
          </div>
        </dl>

        {relatedWorks.length > 0 && (
          <div className="skill-works">
            <p className="skill-works-heading">このスキルで作ったもの</p>
            <ul>
              {relatedWorks.map(({ id, title }) => (
                <li key={id}>
                  <Link href={`/works#${id}`}>{title}</Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </article>
    </div>
  );
}

export function SkillsBoard({ category }: { category: SkillCategory }) {
  const router = useRouter();

  return (
    <section className="skills-window" aria-label="スキル一覧">
      <div className="skills-tabs" role="tablist" aria-label="スキルカテゴリ">
        {categories.map(({ id, icon, name }) => {
          const isActive = category === id;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`skills-tab ${isActive ? "is-active" : ""}`}
              onClick={() => router.replace(id === categories[0].id ? "/skills" : `/skills?tab=${id}`, { scroll: false })}
            >
              <ItemSprite icon={icon} size={18} />
              {name}
            </button>
          );
        })}
      </div>

      <SkillPanel key={category} category={category} />
    </section>
  );
}

export function SkillsFromQuery() {
  const tab = useSearchParams().get("tab");
  return <SkillsBoard category={isCategory(tab) ? tab : categories[0].id} />;
}
