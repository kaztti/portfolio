"use client";

import Link from "next/link";
import { latestWorkId } from "./works/data";
import { useGame } from "./_game/store";

const menuItems = [
  { href: "/profile", label: "プロフィール" },
  { href: "/skills", label: "私のスキル" },
  { href: "/achievements", label: "実績一覧" },
  { href: "/works", label: "作品一覧" },
];

export function TitleMenu() {
  const hasNewWork = useGame((state) => state.hydrated && latestWorkId !== null && state.seenWork !== latestWorkId);

  return (
    <>
      {menuItems.map(({ href, label }) => (
        <Link key={href} href={href} className="mc-button">
          {label}
          {href === "/works" && hasNewWork && <span className="title-new">NEW</span>}
        </Link>
      ))}
    </>
  );
}
