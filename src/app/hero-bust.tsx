"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { CERAMIC_POSTER_PATH } from "./hero-lighting";

export default function HeroBust() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const controller = new AbortController();
    let dispose: (() => void) | undefined;
    const frame = requestAnimationFrame(async () => {
      try {
        const { mountHeroScene } = await import("./hero-scene");
        if (controller.signal.aborted) return;
        const scene = await mountHeroScene(canvas, controller.signal);
        if (controller.signal.aborted) scene?.dispose();
        else dispose = scene?.dispose;
      } catch (error) {
        if (!controller.signal.aborted) console.warn("Using the hero portrait fallback", error);
      }
    });

    return () => {
      cancelAnimationFrame(frame);
      controller.abort();
      dispose?.();
    };
  }, []);

  return (
    <div className="hero-portrait" role="img" aria-label="Ceramic bust portrait">
      <canvas ref={canvasRef} aria-hidden="true" />
      <Image
        src={CERAMIC_POSTER_PATH}
        alt=""
        fill
        sizes="(max-width: 700px) 260px, (max-width: 950px) 430px, 780px"
        loading="eager"
      />
    </div>
  );
}
