import { MathUtils } from "three";
import { sampleBreath } from "./hero-breath";

export type PortraitMotion = Readonly<{ x: number; y: number; blink: number; breath: number }>;

const REST: PortraitMotion = { x: 0, y: 0, blink: 0, breath: 0 };
const BREATH_FRAME_MS = 1000 / 30;
const BLINK_DURATION = 220;
const GAZE_EPSILON = 0.004;

export function watchPortraitMotion(hero: HTMLElement, hasBreath: boolean, update: (pose: PortraitMotion) => void) {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const listeners = new AbortController();
  const { signal } = listeners;
  let target: Pick<PortraitMotion, "x" | "y"> = REST;
  let pose = REST;
  let inView = false;
  let frame = 0;
  let timer = 0;
  let lastFrame: number | undefined;
  let lastDraw = -Infinity;
  let breathElapsed = 0;
  let blinkStart: number | undefined;
  // Read this once and follow change events; polling can consume the change in Chromium.
  let prefersStill = reduceMotion.matches;

  const isActive = () => inView && !document.hidden && !prefersStill;
  const publish = (next: PortraitMotion) => {
    if (next.x !== pose.x || next.y !== pose.y || next.blink !== pose.blink || next.breath !== pose.breath) update(next);
    pose = next;
  };

  function tick(now: number) {
    frame = 0;
    if (!isActive()) return;
    const elapsed = lastFrame === undefined ? 0 : now - lastFrame;
    const dt = lastFrame === undefined ? 1 / 60 : Math.min(elapsed / 1000, 0.08);
    lastFrame = now;
    breathElapsed += elapsed;
    const glide = (value: number, goal: number) => Math.abs(value - goal) < GAZE_EPSILON
      ? goal : MathUtils.damp(value, goal, 12, dt);
    if (blinkStart === -1) blinkStart = now;
    const progress = blinkStart === undefined ? 1 : Math.min((now - blinkStart) / BLINK_DURATION, 1);
    const blink = progress < 0.38
      ? MathUtils.smoothstep(progress, 0, 0.38)
      : 1 - MathUtils.smoothstep(progress, 0.43, 1);
    const x = glide(pose.x, target.x);
    const y = glide(pose.y, target.y);
    // Keep gaze and blink responsive, but limit idle breath and shadow draws to 30 fps.
    if (x !== pose.x || y !== pose.y || blink !== pose.blink || (hasBreath && now - lastDraw >= BREATH_FRAME_MS - 1)) {
      publish({ x, y, blink, breath: hasBreath ? sampleBreath(breathElapsed) : 0 });
      lastDraw = now;
    }
    if (hasBreath || pose.x !== target.x || pose.y !== target.y || progress < 1) scheduleFrame();
    else lastFrame = undefined;
    if (blinkStart !== undefined && progress >= 1) {
      blinkStart = undefined;
      scheduleBlink();
    }
  }

  function scheduleFrame() {
    if (!frame && isActive()) frame = requestAnimationFrame(tick);
  }

  function scheduleBlink() {
    timer = window.setTimeout(() => {
      timer = 0;
      if (!isActive()) return;
      blinkStart = -1;
      scheduleFrame();
    }, 2600 + Math.random() * 2800);
  }

  function cancel() {
    cancelAnimationFrame(frame);
    clearTimeout(timer);
    frame = timer = breathElapsed = 0;
    lastFrame = undefined;
    lastDraw = -Infinity;
    blinkStart = undefined;
  }

  function sync() {
    if (isActive()) {
      if (!timer && blinkStart === undefined) scheduleBlink();
      if (hasBreath) scheduleFrame();
      return;
    }
    cancel();
    target = REST;
    publish(REST);
  }

  hero.addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch" || !isActive()) return;
    const bounds = hero.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    target = {
      x: MathUtils.clamp(2 * (event.clientX - bounds.left) / bounds.width - 1, -1, 1),
      y: MathUtils.clamp(1 - 2 * (event.clientY - bounds.top) / bounds.height, -1, 1),
    };
    scheduleFrame();
  }, { passive: true, signal });
  hero.addEventListener("pointerleave", () => {
    target = REST;
    scheduleFrame();
  }, { signal });

  const visibility = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    sync();
  });
  visibility.observe(hero);
  reduceMotion.addEventListener("change", (event) => {
    prefersStill = event.matches;
    sync();
  }, { signal });
  document.addEventListener("visibilitychange", sync, { signal });

  return {
    dispose() {
      cancel();
      visibility.disconnect();
      listeners.abort();
    },
  };
}
