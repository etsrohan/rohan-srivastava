import { BufferAttribute, MathUtils, Mesh, MeshStandardMaterial, Vector2, Vector3, type Group } from "three";
import type { PortraitMotion } from "./hero-motion";

// Calibrated on the neutral bust pose, before interactive head rotation.
// Coordinates are in model units, with +Z facing the camera.
const EYES = [
  { left: -0.171, right: -0.092, y: 0.138, upper: 0.019, lower: 0.011 },
  { left: -0.011, right: 0.076, y: 0.141, upper: 0.019, lower: 0.014 },
] as const;

export function fitMarbleEyes(pose: Group) {
  pose.updateMatrixWorld(true);
  const mesh = pose.getObjectByProperty("isMesh", true);

  if (!(mesh instanceof Mesh) || !(mesh.material instanceof MeshStandardMaterial)) return;
  const geometry = mesh.geometry;
  const positions = geometry.getAttribute("position");
  // Landmarks are only valid for the original marble mesh, not arbitrary busts.
  if (positions.count !== 34621 || geometry.morphAttributes.position?.length) return;

  const offsets = new Float32Array(positions.count * 3);
  const closedGeometry = geometry.clone();
  const closedPositions = closedGeometry.getAttribute("position");
  const socketPosition = new Vector3();
  const localDelta = new Vector3();
  const inverse = mesh.matrixWorld.clone().invert();
  inverse.setPosition(0, 0, 0);

  for (let index = 0; index < positions.count; index++) {
    socketPosition.fromBufferAttribute(positions, index).applyMatrix4(mesh.matrixWorld);
    if (socketPosition.z < 0.16) continue;
    for (const eye of EYES) {
      const width = eye.right - eye.left;
      const u = (socketPosition.x - eye.left) / width;
      if (u <= 0 || u >= 1) continue;
      const arch = Math.sin(Math.PI * u);
      const top = eye.y + eye.upper * arch;
      const bottom = eye.y - eye.lower * arch;
      const crease = MathUtils.lerp(bottom, top, 0.24);
      const y = socketPosition.y;
      const spread = 0.018 * arch;
      const blend = MathUtils.smoothstep(y, bottom - spread, bottom)
        * (1 - MathUtils.smoothstep(y, top, top + spread));
      if (blend === 0) continue;
      const shift = (MathUtils.clamp(y, bottom, top) - crease) * -0.86 * blend;
      localDelta.set(0, shift, 0).applyMatrix4(inverse);
      localDelta.toArray(offsets, index * 3);
      closedPositions.setXYZ(index, positions.getX(index) + localDelta.x, positions.getY(index) + localDelta.y, positions.getZ(index) + localDelta.z);
    }
  }

  const normal = geometry.getAttribute("normal");
  const normalDeltas = new Float32Array(normal.count * 3);
  const referenceGeometry = geometry.clone();
  referenceGeometry.computeVertexNormals();
  closedGeometry.computeVertexNormals();
  const neutral = referenceGeometry.getAttribute("normal");
  const closed = closedGeometry.getAttribute("normal");
  for (let i = 0; i < normal.count; i++) {
    normalDeltas.set([closed.getX(i) - neutral.getX(i), closed.getY(i) - neutral.getY(i), closed.getZ(i) - neutral.getZ(i)], i * 3);
  }
  referenceGeometry.dispose();
  closedGeometry.dispose();
  geometry.morphTargetsRelative = true;
  geometry.morphAttributes.position = [new BufferAttribute(offsets, 3)];
  geometry.morphAttributes.normal = [new BufferAttribute(normalDeltas, 3)];
  mesh.updateMorphTargets();
  if (!mesh.morphTargetInfluences) return;

  // Stone irises are shaded onto the existing eye surface, not separate glossy spheres.
  const gaze = { value: new Vector2() };
  const blink = { value: 0 };
  const calibration = { value: mesh.matrixWorld.clone() };
  const shaderEyes = EYES.map(({ left, right, y, upper, lower }) =>
    `marbleIris(vec2(${left}, ${right}), ${y}, ${upper}, ${lower})`).join(" + ");
  mesh.material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, { marbleGaze: gaze, marbleBlink: blink, marbleEyeCalibration: calibration });
    shader.vertexShader = `uniform mat4 marbleEyeCalibration;\nvarying vec3 marbleEyePosition;\n${shader.vertexShader}`
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nmarbleEyePosition = (marbleEyeCalibration * vec4(position, 1.0)).xyz;");
    shader.fragmentShader = `
      uniform vec2 marbleGaze;
      uniform float marbleBlink;
      varying vec3 marbleEyePosition;
      float marbleIris(vec2 corners, float axisY, float upper, float lower) {
        float u = (marbleEyePosition.x - corners.x) / (corners.y - corners.x);
        if (u <= 0.0 || u >= 1.0 || marbleEyePosition.z < 0.16) return 0.0;
        float arch = sin(u * 3.14159265);
        float aperture = smoothstep(axisY - lower * arch, axisY - lower * arch + 0.003, marbleEyePosition.y)
          * (1.0 - smoothstep(axisY + upper * arch - 0.003, axisY + upper * arch, marbleEyePosition.y));
        vec2 center = vec2(mix(corners.x, corners.y, 0.5), axisY + 0.002) + marbleGaze;
        float r = distance(center, marbleEyePosition.xy);
        float iris = 1.0 - smoothstep(0.010, 0.013, r);
        float pupil = 1.0 - smoothstep(0.004, 0.006, r);
        return aperture * (1.0 - marbleBlink) * (0.29 * iris + 0.13 * pupil);
      }
      ${shader.fragmentShader}`.replace("#include <map_fragment>", `#include <map_fragment>\ndiffuseColor.rgb *= 1.0 - (${shaderEyes});`);
  };

  return ({ x, y, blink: amount }: PortraitMotion) => {
    gaze.value.set(x * 0.014, y * 0.006);
    blink.value = MathUtils.smoothstep(amount, 0, 0.85);
    // Adding the breath morph rebuilds the influence array during setup.
    if (mesh.morphTargetInfluences) mesh.morphTargetInfluences[0] = amount;
  };
}
