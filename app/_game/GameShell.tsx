"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { DebugOverlay } from "./DebugOverlay";
import { activateSlot, Hotbar, hotbarSlots } from "./Hotbar";
import { Overlays } from "./Overlays";
import { getState, setState, toggleDebug, useGame, visit, type TimeMode } from "./store";
import { Toasts } from "./Toasts";
import { WorldCanvas } from "./WorldCanvas";

function isTyping(target: EventTarget | null) {
  return target instanceof HTMLElement && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));
}

function isNight(time: TimeMode) {
  if (time !== "auto") return time === "night";
  const hour = new Date().getHours();
  return hour >= 18 || hour < 6;
}

export function GameShell() {
  const pathname = usePathname();
  const router = useRouter();
  const time = useGame((state) => state.time);
  const weather = useGame((state) => state.weather);

  useEffect(() => {
    visit(pathname);
  }, [pathname]);

  useEffect(() => {
    const root = document.documentElement;
    const applyTime = () => {
      root.dataset.time = isNight(time) ? "night" : "day";
    };

    applyTime();
    root.dataset.weather = weather;
    const timer = setInterval(applyTime, 60_000);
    return () => clearInterval(timer);
  }, [time, weather]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (isTyping(event.target)) return;
      const { overlay } = getState();

      if (event.key === "Escape") {
        event.preventDefault();
        setState({ overlay: overlay === null ? "pause" : null });
        return;
      }
      if (overlay || event.ctrlKey || event.metaKey || event.altKey) return;

      if (event.key === "F3") {
        event.preventDefault();
        toggleDebug();
        return;
      }
      if (event.key.toLowerCase() === "l") {
        setState({ overlay: "advancements" });
        return;
      }
      const slot = hotbarSlots[Number(event.key) - 1];
      if (slot) {
        event.preventDefault();
        activateSlot(slot, router);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [router]);

  return (
    <>
      <WorldCanvas />
      <div className="world-tint" aria-hidden="true" />
      <Hotbar />
      <Toasts />
      <DebugOverlay />
      <Overlays />
    </>
  );
}
