import {
  ACESFilmicToneMapping, AmbientLight, Box3, DirectionalLight, Group, Mesh,
  OrthographicCamera, Scene, SpotLight, Texture, Vector3, WebGLRenderer,
} from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { CERAMIC_MODEL_PATH, REMBRANDT_GOLD } from "./hero-lighting";
import { fitCeramicBreath } from "./hero-breath";
import { fitMarbleEyes } from "./hero-eyes";
import { watchPortraitMotion } from "./hero-motion";

const CERAMIC_REST_YAW = -1.8;

function createPortraitLights(scene: Scene) {
  const { key: keyLight, rim: rimLight, ambient } = REMBRANDT_GOLD;
  const key = new SpotLight(keyLight.color, keyLight.intensity, 5, keyLight.angle, keyLight.penumbra);
  key.position.fromArray(keyLight.position);
  key.target.position.set(0, 0.19, 0.14);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.near = 0.5;
  key.shadow.bias = -0.00015;
  key.shadow.normalBias = 0.004;
  key.shadow.radius = 2;
  const rim = new DirectionalLight(rimLight.color, rimLight.intensity);
  rim.position.fromArray(rimLight.position);
  scene.add(key, key.target, rim, new AmbientLight(ambient.color, ambient.intensity));
  return key;
}

function disposeBust(bust: Group) {
  const textures = new Set<Texture>();
  bust.traverse((object) => {
    if (!(object instanceof Mesh)) return;
    object.geometry.dispose();
    for (const material of [object.material].flat()) {
      for (const value of Object.values(material)) {
        if (value instanceof Texture) textures.add(value);
      }
      material.dispose();
    }
  });
  for (const texture of textures) {
    if (texture.image instanceof ImageBitmap) texture.image.close();
    texture.dispose();
  }
}

export async function mountHeroScene(canvas: HTMLCanvasElement, signal: AbortSignal) {
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!context) return;
  const renderer = new WebGLRenderer({ canvas, context, alpha: true });
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.autoUpdate = false;
  const scene = new Scene();
  const key = createPortraitLights(scene);
  const camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
  camera.position.set(0, 0.09, 2.5);
  camera.lookAt(0, 0.09, 0);
  camera.zoom = 1.2;
  let bust: Group | undefined;
  let observer: ResizeObserver | undefined;
  let motion: ReturnType<typeof watchPortraitMotion> | undefined;

  const draw = () => {
    if (context.isContextLost()) return;
    renderer.render(scene, camera);
    canvas.dataset.ready = "true";
  };

  const render = () => {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height || renderer.getContext().isContextLost()) return;
    const aspect = width / height;
    const halfHeight = Math.max(0.56, 0.38 / aspect);
    camera.top = halfHeight;
    camera.bottom = -halfHeight;
    camera.left = -halfHeight * aspect;
    camera.right = halfHeight * aspect;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height, false);
    draw();
  };
  const showPoster = () => delete canvas.dataset.ready;
  const restore = () => {
    renderer.shadowMap.needsUpdate = true;
    render();
  };
  const dispose = () => {
    showPoster();
    motion?.dispose();
    observer?.disconnect();
    canvas.removeEventListener("webglcontextlost", showPoster);
    canvas.removeEventListener("webglcontextrestored", restore);
    if (bust) disposeBust(bust);
    key.shadow.dispose();
    renderer.dispose();
  };

  try {
    const response = await fetch(CERAMIC_MODEL_PATH, { signal });
    if (!response.ok) throw new Error(`Could not load the bust (${response.status})`);
    const buffer = await response.arrayBuffer();
    signal.throwIfAborted();
    ({ scene: bust } = await new GLTFLoader().parseAsync(buffer, ""));
    signal.throwIfAborted();

    const pose = new Group();
    const center = new Box3().setFromObject(bust).getCenter(new Vector3());
    bust.position.sub(center);
    pose.rotation.y = CERAMIC_REST_YAW;

    bust.traverse((object) => {
      if (object instanceof Mesh) object.castShadow = object.receiveShadow = true;
    });
    pose.add(bust);
    scene.add(pose);
    const updateEyes = fitMarbleEyes(pose);
    const updateBreath = fitCeramicBreath(pose);
    const hero = canvas.closest<HTMLElement>(".hero");
    if (hero && (updateEyes || updateBreath)) {
      motion = watchPortraitMotion(hero, Boolean(updateBreath), (expression) => {
        updateEyes?.(expression);
        updateBreath?.(expression.breath);
        pose.rotation.set(-expression.y * 0.022, CERAMIC_REST_YAW + expression.x * 0.035, 0);
        renderer.shadowMap.needsUpdate = true;
        draw();
      });
    }
    canvas.addEventListener("webglcontextlost", showPoster);
    canvas.addEventListener("webglcontextrestored", restore);
    restore();
    observer = new ResizeObserver(render);
    observer.observe(canvas);
    return { dispose };
  } catch (error) {
    dispose();
    throw error;
  }
}
