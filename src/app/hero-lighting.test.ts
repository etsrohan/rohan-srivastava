import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";
// Node's built-in TypeScript test runner requires the extension on this import.
// @ts-expect-error Node resolves the source TypeScript file directly.
import { CERAMIC_MODEL_PATH, CERAMIC_POSTER_PATH } from "./hero-lighting.ts";

test("the ceramic bust and its Rembrandt Gold fallback both ship", () => {
  assert.equal(CERAMIC_MODEL_PATH, "/models/rohan-bust.glb");
  assert.equal(CERAMIC_POSTER_PATH, "/images/hero/bust-rembrandt-poster.webp");
  for (const asset of [CERAMIC_MODEL_PATH, CERAMIC_POSTER_PATH]) {
    assert(existsSync(new URL(`../../public${asset}`, import.meta.url)), `Missing hero asset ${asset}`);
  }
});
