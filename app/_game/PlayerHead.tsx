"use client";

import { useEffect, useRef } from "react";
import { getState, setState, unlock } from "./store";

const faces = ["front", "back", "left", "right", "top", "bottom"] as const;

const restingTiltX = -18;
const idleSpinSpeed = 0.35;
const dragSensitivity = 0.6;
const maxTiltX = 80;
const clickMoveThreshold = 6;
const hitSpinBoost = 25;
const headbonkClicks = 10;

function replayHurtAnimation(cube: HTMLElement) {
  cube.classList.remove("is-hurt");
  void cube.offsetWidth;
  cube.classList.add("is-hurt");
}

export function PlayerHead() {
  const cubeRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cube = cubeRef.current;
    const scene = sceneRef.current;
    if (!cube || !scene) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const idleSpin = reducedMotion ? 0 : idleSpinSpeed;
    const rotation = { x: restingTiltX, y: -30, vx: 0, vy: idleSpin };
    let drag: { x: number; y: number; moved: number } | null = null;
    let frame = 0;

    const render = () => {
      if (!drag) {
        rotation.y += rotation.vy;
        rotation.x += rotation.vx;
        rotation.vx *= 0.94;
        rotation.vy = rotation.vy * 0.96 + idleSpin * 0.04;
        rotation.x += (restingTiltX - rotation.x) * 0.02;
      }
      cube.style.transform = `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`;
      frame = requestAnimationFrame(render);
    };

    const onDown = (event: PointerEvent) => {
      drag = { x: event.clientX, y: event.clientY, moved: 0 };
      scene.setPointerCapture(event.pointerId);
    };
    const onMove = (event: PointerEvent) => {
      if (!drag) return;
      const dx = event.clientX - drag.x;
      const dy = event.clientY - drag.y;
      drag.moved += Math.abs(dx) + Math.abs(dy);
      rotation.y += dx * dragSensitivity;
      rotation.x = Math.max(-maxTiltX, Math.min(maxTiltX, rotation.x - dy * dragSensitivity));
      rotation.vy = dx * dragSensitivity;
      rotation.vx = -dy * 0.3;
      drag.x = event.clientX;
      drag.y = event.clientY;
    };
    const onUp = () => {
      if (drag && drag.moved < clickMoveThreshold) {
        replayHurtAnimation(cube);
        rotation.vy += hitSpinBoost;
        setState((current) => ({ headClicks: current.headClicks + 1 }));
        if (getState().headClicks >= headbonkClicks) unlock("headbonk");
      }
      drag = null;
    };

    scene.addEventListener("pointerdown", onDown);
    scene.addEventListener("pointermove", onMove);
    scene.addEventListener("pointerup", onUp);
    scene.addEventListener("pointercancel", onUp);
    frame = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(frame);
      scene.removeEventListener("pointerdown", onDown);
      scene.removeEventListener("pointermove", onMove);
      scene.removeEventListener("pointerup", onUp);
      scene.removeEventListener("pointercancel", onUp);
    };
  }, []);

  return (
    <div ref={sceneRef} className="head-scene" role="img" aria-label="Kazutti のアバター（ドラッグで回転、クリックで叩ける）">
      <div ref={cubeRef} className="head-cube">
        {faces.map((face) => (
          <div key={face} className={`head-face head-${face}`} />
        ))}
      </div>
      <div className="head-shadow" />
    </div>
  );
}
