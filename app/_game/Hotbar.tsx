"use client";

import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { advancements } from "./advancements";
import { ItemSprite, type ItemIcon } from "./pixels";
import { githubProfileUrl, xProfileUrl } from "../_components/links";
import { setState, toggleDebug, useGame } from "./store";

type Router = ReturnType<typeof useRouter>;

export interface HotbarSlot {
  label: string;
  icon: ItemIcon;
  href?: string;
  activate: (router: Router) => void;
}

const pageSlot = (label: string, icon: ItemIcon, href: string): HotbarSlot => ({
  label,
  icon,
  href,
  activate: (router) => router.push(href),
});

const linkSlot = (label: string, icon: ItemIcon, url: string): HotbarSlot => ({
  label,
  icon,
  activate: () => window.open(url, "_blank", "noopener,noreferrer"),
});

export const hotbarSlots: HotbarSlot[] = [
  pageSlot("タイトル", "grass", "/"),
  pageSlot("プロフィール", "head", "/profile"),
  pageSlot("スキル", "book", "/skills"),
  pageSlot("実績", "diamond", "/achievements"),
  linkSlot("GitHub", "chest", githubProfileUrl),
  linkSlot("X (Twitter)", "feather", xProfileUrl),
  pageSlot("作品一覧", "pickaxe", "/works"),
  { label: "デバッグ画面 (F3)", icon: "clock", activate: toggleDebug },
  { label: "メニュー (Esc)", icon: "redstone", activate: () => setState({ overlay: "pause" }) },
];

export function activateSlot(slot: HotbarSlot, router: Router) {
  setState({ hintSeen: true });
  slot.activate(router);
}

export function Hotbar() {
  const pathname = usePathname();
  const router = useRouter();
  const unlockedCount = useGame((state) => Object.keys(state.unlocked).length);
  const showHint = useGame((state) => state.hydrated && !state.hintSeen);
  const activeSlot = hotbarSlots.find((slot) => slot.href === pathname);
  const progress = (unlockedCount / advancements.length) * 100;

  return (
    <div className="hud">
      {showHint && (
        <div className="hud-hint" role="status">
          <span>
            ホットバーをクリック、または <kbd>1</kbd>〜<kbd>9</kbd> キーでページを移動できます
          </span>
          <button type="button" className="hud-hint-close" onClick={() => setState({ hintSeen: true })} aria-label="ヒントを閉じる">
            ×
          </button>
        </div>
      )}
      <p key={pathname} className="hud-item-name">
        {activeSlot?.label}
      </p>

      <div className="hud-xp" title={`進捗 ${unlockedCount} / ${advancements.length}`}>
        <span className="hud-level">{unlockedCount}</span>
        <div
          className="hud-xp-bar"
          role="progressbar"
          aria-label="進捗の達成度"
          aria-valuenow={unlockedCount}
          aria-valuemin={0}
          aria-valuemax={advancements.length}
        >
          <div className="hud-xp-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <nav className="hotbar" aria-label="ホットバー">
        {hotbarSlots.map((slot, index) => (
          <button
            key={slot.label}
            type="button"
            title={`${slot.label} [${index + 1}]`}
            aria-label={slot.label}
            aria-current={slot === activeSlot ? "page" : undefined}
            className={`hotbar-slot ${slot === activeSlot ? "is-active" : ""}`}
            onClick={() => activateSlot(slot, router)}
          >
            {slot.icon === "head" ? (
              <Image src="/face.png" alt="" width={28} height={28} className="hotbar-face" />
            ) : (
              <ItemSprite icon={slot.icon} size={28} />
            )}
            <span className="hotbar-key">{index + 1}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
