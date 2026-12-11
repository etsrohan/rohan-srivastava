import assert from "node:assert/strict";
import test from "node:test";
import { BufferAttribute, BufferGeometry, Group, Mesh } from "three";
// Node's built-in TypeScript test runner resolves the source file directly.
// @ts-expect-error The test runner requires the extension here.
import { BREATH_CYCLE_MS, sampleBreath, fitCeramicBreath } from "./hero-breath.ts";

test("breathing starts at rest, peaks on inhale, and eases through a longer exhale", () => {
  assert.equal(sampleBreath(0), 0);
  assert.equal(sampleBreath(1800), 1);
  assert(sampleBreath(900) > 0 && sampleBreath(900) < 1);
  assert(sampleBreath(2700) > sampleBreath(3900));
  assert(sampleBreath(1800 - 10) > 0.999 && sampleBreath(1800 + 10) > 0.999);
  assert.equal(sampleBreath(BREATH_CYCLE_MS), 0);
  assert(Math.abs(sampleBreath(BREATH_CYCLE_MS + 900) - sampleBreath(900)) < 1e-6);
});

test("inhaling expands the collar and shoulders but leaves the head and base fixed", () => {
  const geometry = new BufferGeometry();
  const positions = new Float32Array(34621 * 3);
  positions.set([
    0, 0.14, 0.2,     // eye / head
    0.2, -0.26, 0.12, // shoulder
    0, -0.29, 0.18,   // chest
    0.2, -0.49, 0.12, // base
  ]);
  geometry.setAttribute("position", new BufferAttribute(positions, 3));
  geometry.computeVertexNormals();
  const blankBlink = new BufferAttribute(new Float32Array(positions.length), 3);
  geometry.morphTargetsRelative = true;
  geometry.morphAttributes.position = [blankBlink];
  geometry.morphAttributes.normal = [blankBlink];
  const mesh = new Mesh(geometry);
  const pose = new Group().add(mesh);

  const setBreath = fitCeramicBreath(pose);
  assert(setBreath);
  assert.equal(geometry.morphAttributes.position[0], blankBlink);
  const breath = geometry.morphAttributes.position[1];
  assert.deepEqual(Array.from(breath.array.slice(0, 3)), [0, 0, 0]);
  assert(breath.getX(1) > 0 && breath.getY(1) > 0);
  assert(breath.getZ(2) > 0);
  assert.deepEqual(Array.from(breath.array.slice(9, 12)), [0, 0, 0]);
  mesh.morphTargetInfluences![0] = 0.7;
  setBreath(0.85);
  assert.deepEqual(mesh.morphTargetInfluences, [0.7, 0.85]);
});
