import { BufferAttribute, MathUtils, Mesh, Vector3, type Group } from "three";

const INHALE_MS = 1800;
export const BREATH_CYCLE_MS = 4600;

export function sampleBreath(elapsed: number) {
  const phase = elapsed % BREATH_CYCLE_MS;
  return phase < INHALE_MS
    ? MathUtils.smootherstep(phase, 0, INHALE_MS)
    : 1 - MathUtils.smootherstep(phase, INHALE_MS, BREATH_CYCLE_MS);
}

export function fitCeramicBreath(pose: Group) {
  const mesh = pose.getObjectByProperty("isMesh", true);
  if (!(mesh instanceof Mesh)) return;
  const geometry = mesh.geometry;
  const positions = geometry.getAttribute("position");
  const positionMorphs = geometry.morphAttributes.position;
  const normalMorphs = geometry.morphAttributes.normal;
  // The shoulder and collar landmarks are calibrated on this exact ceramic mesh.
  if (positions.count !== 34621 || !geometry.morphTargetsRelative || !positionMorphs || !normalMorphs) return;

  pose.updateMatrixWorld(true);
  const inhaled = geometry.clone();
  const neutral = geometry.clone();
  const inhaledPositions = inhaled.getAttribute("position");
  const offsets = new Float32Array(positions.count * 3);
  const normalDeltas = new Float32Array(offsets.length);
  const toLocalDirection = mesh.matrixWorld.clone().invert().setPosition(0, 0, 0);
  const point = new Vector3();
  const delta = new Vector3();
  for (let i = 0; i < positions.count; i++) {
    point.fromBufferAttribute(positions, i).applyMatrix4(mesh.matrixWorld);
    const weight = MathUtils.smootherstep(point.y, -0.47, -0.35)
      * (1 - MathUtils.smootherstep(point.y, -0.27, -0.16));
    if (weight === 0) continue;
    const lateral = point.x - 0.025;
    const depth = point.z + 0.11;
    const shoulder = MathUtils.smoothstep(Math.abs(lateral), 0.07, 0.29);
    delta.set(lateral * 0.035, 0.0105 * (0.72 + 0.28 * shoulder), depth * 0.052)
      .multiplyScalar(weight).applyMatrix4(toLocalDirection).toArray(offsets, i * 3);
    point.fromBufferAttribute(positions, i).add(delta);
    inhaledPositions.setXYZ(i, point.x, point.y, point.z);
  }

  // Re-light the deforming surface without replacing the scan's baked normals.
  neutral.computeVertexNormals();
  inhaled.computeVertexNormals();
  const neutralNormals = neutral.getAttribute("normal");
  const inhaledNormals = inhaled.getAttribute("normal");
  for (let i = 0; i < positions.count; i++) {
    point.fromBufferAttribute(inhaledNormals, i).sub(delta.fromBufferAttribute(neutralNormals, i));
    point.toArray(normalDeltas, i * 3);
  }
  neutral.dispose();
  inhaled.dispose();

  const index = positionMorphs.length;
  geometry.morphAttributes.position = [...positionMorphs, new BufferAttribute(offsets, 3)];
  geometry.morphAttributes.normal = [...normalMorphs, new BufferAttribute(normalDeltas, 3)];
  geometry.boundingBox = null;
  geometry.boundingSphere = null;
  mesh.updateMorphTargets();
  const influences = mesh.morphTargetInfluences;
  if (influences) return (amount: number) => { influences[index] = amount; };
}
