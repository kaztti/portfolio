import type { Metadata } from "next";
import { Suspense } from "react";
import { BackToTitle } from "../_components/BackToTitle";
import { categories } from "./data";
import { SkillsBoard, SkillsFromQuery } from "./SkillsBoard";
import "./skills.css";

export const metadata: Metadata = {
  title: "スキル | Kazutti Portfolio",
  description: "Kazutti のスキル一覧。Minecraft のプラグイン開発、Java、Web 制作、建築 CAD など。",
};

export default function SkillsPage() {
  return (
    <main className="mc-container skills-page">
      <h1 className="page-title">MY SKILLS</h1>

      <Suspense fallback={<SkillsBoard category={categories[0].id} />}>
        <SkillsFromQuery />
      </Suspense>

      <BackToTitle />
    </main>
  );
}
