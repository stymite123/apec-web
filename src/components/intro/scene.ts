import {
  ACESFilmicToneMapping,
  AdditiveBlending,
  AmbientLight,
  BoxGeometry,
  BufferGeometry,
  DirectionalLight,
  DoubleSide,
  ExtrudeGeometry,
  Float32BufferAttribute,
  Group,
  Material,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  OrthographicCamera,
  PerspectiveCamera,
  PMREMGenerator,
  Scene,
  ShaderMaterial,
  Vector2,
  Vector3,
  WebGLRenderer,
  type Shape,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

import { apexShapes } from "@/components/three/apex-shapes";

import { lerp, ramp, smooth } from "./math";

/*
 * The opening's 3D mark (ported 2026-12-31 from the single-file build approved on
 * 2026-10-30). `t` is the scroll progress of the pinned journey:
 *   0.065–0.42  the left stroke breaks into beads that fly up to the navigation
 *   0.17–0.37   the right stroke and the bars melt away
 *   0.18–0.55   the swoosh straightens, grows and floods the screen with morning light
 */

/** Vertical field of view 35°, camera at z = 8: world height at z = 0. */
const CAMERA_Z = 8;
const VIEW_HEIGHT = 2 * Math.tan((35 * Math.PI) / 360) * CAMERA_Z;
const ROWS = 24;
const COLS = 2;

/** Corners of the left stroke (same trace as apexShapes), as a bilinear patch. */
const point = (x: number, y: number) => new Vector3((x - 615) / 300, -(y - 581) / 300, 0);
const BL = point(200, 955);
const BR = point(330, 955);
const TL = point(640, 172);
const TR = point(712, 293);
const onStroke = (u: number, v: number) => BL.clone().lerp(BR, u).lerp(TL.clone().lerp(TR, u), v);

function buildBeads(material: Material) {
  return Array.from({ length: ROWS * COLS }, (_, index) => {
    const row = Math.floor(index / COLS);
    const col = index % COLS;
    const geometry = new BoxGeometry(1, 1, 1, 5, 5, 4);
    const position = geometry.attributes.position!;
    const home = onStroke((col + 0.5) / COLS, (row + 0.5) / ROWS);
    const radius = 0.066 + ((17 * index) % 9) * 0.0055;
    const brick: number[] = [];
    const ball: number[] = [];
    for (let i = 0; i < position.count; i++) {
      const x = position.getX(i);
      const y = position.getY(i);
      const z = position.getZ(i);
      const at = onStroke((col + x + 0.5) / COLS, (row + y + 0.5) / ROWS).sub(home);
      brick.push(at.x, at.y, 0.34 * z);
      const round = new Vector3(x, y, z).normalize().multiplyScalar(radius);
      ball.push(round.x, round.y, round.z);
    }
    geometry.setAttribute("position", new Float32BufferAttribute(brick, 3));
    geometry.computeVertexNormals();
    const sphere = geometry.clone();
    sphere.setAttribute("position", new Float32BufferAttribute(ball, 3));
    sphere.computeVertexNormals();
    geometry.morphAttributes.position = [sphere.attributes.position!.clone()];
    geometry.morphAttributes.normal = [sphere.attributes.normal!.clone()];
    sphere.dispose();
    const mesh = new Mesh(geometry, material);
    mesh.position.copy(home);
    mesh.frustumCulled = false;
    return { mesh, home, index, row, drift: Math.sin(13 * index) };
  });
}

/** The swoosh's second shape: the same vertices laid along a wide, even crescent. */
function unrollSwoosh(mesh: Mesh<BufferGeometry>, home: Vector3) {
  const outline = apexShapes.swoosh.getPoints(240);
  const xs = outline.map((p) => p.x);
  const min = Math.min(...xs);
  const max = Math.max(...xs);
  const mid = (min + max) / 2;
  /** Lowest and highest point of the outline at `x`. */
  const span = (x: number): [number, number] => {
    const ys: number[] = [];
    for (let i = 0; i < outline.length - 1; i++) {
      const a = outline[i]!;
      const b = outline[i + 1]!;
      const crosses = (a.x <= x && b.x >= x) || (b.x <= x && a.x >= x);
      if (crosses && Math.abs(b.x - a.x) > 1e-5) ys.push(lerp(a.y, b.y, (x - a.x) / (b.x - a.x)));
    }
    return ys.length ? [Math.min(...ys), Math.max(...ys)] : [0, 0];
  };
  const middle = span(mid);
  const anchor = new Vector3(mid - home.x, (middle[0] + middle[1]) / 2 - home.y, 0);

  const position = mesh.geometry.attributes.position!;
  const wide: number[] = [];
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i) + home.x;
    const y = position.getY(i) + home.y;
    const along = Math.max(0, Math.min(1, (x - min) / (max - min)));
    const [low, high] = span(Math.max(min + 1e-4, Math.min(max - 1e-4, x)));
    const across = Math.max(
      -1,
      Math.min(1, (y - (low + high) / 2) / Math.max(1e-4, (high - low) / 2)),
    );
    const thickness = 0.012 + 0.3 * Math.sin(Math.PI * along) ** 0.8;
    const bend = -0.45 * (2 * along - 1) ** 2;
    wide.push(x - mid, bend + across * thickness, position.getZ(i));
  }
  const target = mesh.geometry.clone();
  target.setAttribute("position", new Float32BufferAttribute(wide, 3));
  target.computeVertexNormals();
  mesh.geometry.morphAttributes.position = [target.attributes.position!.clone()];
  mesh.geometry.morphAttributes.normal = [target.attributes.normal!.clone()];
  mesh.updateMorphTargets();
  target.dispose();
  return anchor;
}

export function createMark(host: HTMLElement) {
  const renderer = new WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(devicePixelRatio, innerWidth < 760 ? 1.25 : 1.5));
  renderer.setClearColor(0, 0);
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  host.appendChild(renderer.domElement);

  const scene = new Scene();
  const camera = new PerspectiveCamera(35, 1, 0.1, 100);
  camera.position.z = CAMERA_Z;
  const pmrem = new PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const environment = pmrem.fromScene(room, 0.04);
  scene.environment = environment.texture;
  room.dispose();
  pmrem.dispose();
  scene.add(new AmbientLight(0xffffff, 0.6));
  const key = new DirectionalLight(0xf1f4ff, 2.5);
  key.position.set(2, 5, 6);
  const rim = new DirectionalLight(0x8db8ff, 1.3);
  rim.position.set(-4, 1, 3);
  scene.add(key, rim);

  const mark = new Group();
  scene.add(mark);

  const pearl = new MeshPhysicalMaterial({
    color: 0xeef1f5,
    metalness: 0.52,
    roughness: 0.16,
    clearcoat: 1,
    clearcoatRoughness: 0.06,
    envMapIntensity: 1.75,
  });
  const beads = buildBeads(pearl);
  beads.forEach((bead) => mark.add(bead.mesh));

  const extrude = (shape: Shape, depth: number, material: Material) => {
    const geometry: BufferGeometry = new ExtrudeGeometry(shape, {
      depth,
      bevelEnabled: true,
      bevelThickness: 0.045,
      bevelSize: 0.028,
      bevelSegments: 3,
      curveSegments: 48,
    });
    geometry.translate(0, 0, -depth / 2);
    geometry.computeBoundingBox();
    const home = geometry.boundingBox!.getCenter(new Vector3());
    geometry.translate(-home.x, -home.y, -home.z);
    const mesh = new Mesh(geometry, material);
    mesh.position.copy(home);
    mark.add(mesh);
    return { mesh, home };
  };

  const blue = new MeshPhysicalMaterial({
    color: 0x2375d9,
    metalness: 0.38,
    roughness: 0.17,
    clearcoat: 1,
    clearcoatRoughness: 0.08,
    emissive: 0x3e87d6,
    emissiveIntensity: 0.08,
  });
  const right = extrude(apexShapes.rightStroke, 0.38, blue);
  const seed = Array.from(right.mesh.geometry.attributes.position!.array);
  for (let i = 0; i < seed.length; i += 3) {
    const p = new Vector3(seed[i], seed[i + 1], seed[i + 2]).normalize().multiplyScalar(0.065);
    seed[i] = p.x;
    seed[i + 1] = p.y;
    seed[i + 2] = p.z;
  }
  right.mesh.geometry.morphAttributes.position = [new Float32BufferAttribute(seed, 3)];
  right.mesh.updateMorphTargets();
  const bars = apexShapes.bars.map((shape) => extrude(shape, 0.2, blue));

  const light = new MeshStandardMaterial({
    color: 0x6e92cf,
    metalness: 0.28,
    roughness: 0.25,
    emissive: 0x6e92cf,
    emissiveIntensity: 0.24,
    transparent: true,
  });
  const swoosh = extrude(apexShapes.swoosh, 0.14, light);
  swoosh.home.z = 0.18;
  swoosh.mesh.position.z = 0.18;
  const anchor = unrollSwoosh(swoosh.mesh, swoosh.home);
  const halo = new Mesh(
    swoosh.mesh.geometry,
    new MeshBasicMaterial({
      color: 0x8db8ff,
      transparent: true,
      opacity: 0.13,
      depthWrite: false,
      blending: AdditiveBlending,
      side: DoubleSide,
    }),
  );
  halo.scale.set(1.035, 1.09, 1.05);
  swoosh.mesh.add(halo);

  let width = 1;
  let height = 1;
  let cleared = false;

  /** Screen pixels → world position on the plane at `z`. */
  const toWorld = (x: number, y: number, z = 0) => {
    const depth = (CAMERA_Z - z) / CAMERA_Z;
    return new Vector3(
      (x / width - 0.5) * VIEW_HEIGHT * (width / height) * depth,
      (0.5 - y / height) * VIEW_HEIGHT * depth,
      z,
    );
  };

  const resize = () => {
    width = host.clientWidth || 1;
    height = host.clientHeight || 1;
    renderer.setSize(width, height);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    cleared = false;
  };
  resize();

  const update = (t: number, time: number) => {
    if (t >= 0.55) {
      if (!cleared) renderer.clear();
      cleared = true;
      return;
    }
    cleared = false;

    // A tall screen (phone, or a monitor turned on its side) has its free space below the text.
    const tall = width >= 760 && height > width * 1.2;
    const phone = width < 760;
    const stage = Math.max(height, phone ? 740 : 560);
    const size =
      ((phone
        ? Math.min(0.65 * width, 300, 0.32 * height)
        : tall
          ? Math.min(0.62 * width, 0.4 * height)
          : Math.min(0.37 * width, 560, 0.53 * height)) /
        height) *
      (VIEW_HEIGHT / 3.2);
    mark.position.copy(
      toWorld(
        (phone ? 0.6 : tall ? 0.56 : 0.755) * width,
        phone ? Math.min(stage - 155, height - 125) : (tall ? 0.7 : 0.5) * height,
      ),
    );
    mark.position.y += 0.025 * Math.sin(0.65 * time) * (1 - ramp(t, 0.04, 0.14));
    mark.scale.setScalar(size);
    const settle = 1 - smooth(ramp(t, 0.27, 0.52));
    mark.rotation.set(
      (0.025 * Math.sin(0.45 * time) - 0.12) * settle,
      (0.48 + 0.085 * Math.sin(0.55 * time)) * settle,
      -0.025,
    );
    mark.updateMatrixWorld(true);

    const melt = ramp(t, 0.065, 0.19);
    const fly = smooth(ramp(t, 0.185, 0.345));
    const land = smooth(ramp(t, 0.34, 0.415));
    for (const bead of beads) {
      const round = smooth(ramp(1.3 * melt - 0.3 * (1 - bead.row / (ROWS - 1)), 0, 1));
      bead.mesh.morphTargetInfluences![0] = round;
      const loose = 1 - land;
      const target = toWorld(
        width / 2 +
          ((bead.index % 4) - 1.5) * stageGap() * loose +
          22 * Math.sin(7 * bead.index) * loose,
        (phone ? 43 : 55) + 20 * Math.cos(9 * bead.index) * loose,
      );
      const at = bead.home.clone().applyMatrix4(mark.matrixWorld).lerp(target, fly);
      const arc = Math.sin(Math.PI * fly);
      at.x += (0.2 * bead.drift + 0.045 * Math.sin(2 * time + bead.index)) * arc;
      at.y += Math.sin(3 * bead.index + 1.8 * time) * arc * 0.075;
      bead.mesh.position.copy(mark.worldToLocal(at));
      const wobble = 0.075 * Math.sin(2.6 * time + 1.7 * bead.index) * round * arc;
      const scale = 1 - 0.999 * land;
      bead.mesh.scale.set(scale * (1 + wobble), scale * (1 - wobble), scale * (1 + 0.35 * wobble));
      bead.mesh.visible = t < 0.418;
    }
    pearl.metalness = lerp(0.52, 0.18, smooth(melt));
    pearl.roughness = lerp(0.16, 0.065, smooth(melt));
    pearl.envMapIntensity = lerp(1.75, 2.3, smooth(melt));

    const shrink = smooth(ramp(t, 0.17, 0.29));
    right.mesh.morphTargetInfluences![0] = shrink;
    right.mesh.visible = t < 0.345;
    right.mesh.scale.setScalar(1 - smooth(ramp(t, 0.29, 0.345)));
    blue.emissiveIntensity = 0.12 + 2.6 * shrink;
    bars.forEach((bar, i) => {
      const go = smooth(ramp(t, 0.17 + 0.012 * i, 0.3));
      bar.mesh.position.copy(bar.home).lerp(right.home, go);
      bar.mesh.scale.setScalar(1 - 0.99 * go);
      bar.mesh.visible = t < 0.31;
    });

    const lift = smooth(ramp(t, 0.18, 0.27));
    const flood = smooth(ramp(t, 0.27, 0.52));
    const unroll = smooth(ramp(t, 0.235, 0.37));
    const slide = smooth(ramp(t, 0.23, 0.34));
    const centre = mark.worldToLocal(new Vector3(0, 0, 0));
    const body = swoosh.mesh;
    body.morphTargetInfluences![0] = unroll;
    halo.morphTargetInfluences![0] = unroll;
    body.rotation.z = -0.28 * flood;
    body.scale.set(1 + 0.5 * lift + 10 * flood, 1 + 0.5 * lift + 19 * flood, 1 + 0.5 * flood);
    const offset = anchor
      .clone()
      .multiplyScalar(1 - unroll)
      .multiply(body.scale)
      .applyEuler(body.rotation);
    body.position.set(
      lerp(swoosh.home.x, centre.x - offset.x, slide),
      lerp(swoosh.home.y, centre.y - offset.y, slide),
      0.18 + (2.4 * flood) / Math.max(size, 0.1),
    );
    light.opacity = 1 - smooth(ramp(t, 0.505, 0.55));
    light.emissiveIntensity = 0.24 + 0.25 * flood;

    renderer.render(scene, camera);
  };

  /** Distance between the four landing spots in the navigation. */
  const stageGap = () => Math.min(width < 760 ? 0.88 * width : 0.82 * width, 620) * 0.25;

  return {
    resize,
    update,
    dispose() {
      environment.dispose();
      scene.traverse((node) => {
        if (!(node instanceof Mesh)) return;
        node.geometry.dispose();
        (node.material as Material).dispose();
      });
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}

const FRAGMENT = /* glsl */ `
uniform float uTime;
uniform float uAspect;
uniform vec2 uPointer;
varying vec2 vUv;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p), u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1., 0.)), u.x),
             mix(hash(i + vec2(0., 1.)), hash(i + vec2(1.)), u.x), u.y);
}
void main() {
  float t = uTime * .09;
  vec2 p = vec2(vUv.x * min(uAspect, 1.8), vUv.y) + uPointer * .035;
  float n = noise(p * 1.9 + vec2(t, -t * .3));
  float flow = p.y * .95 - p.x * .42 + n * .37 + sin(p.x * 2.2 + t) * .13;
  float ribbon = exp(-pow((flow - .12 - sin(t * .7) * .05) * 7.0, 2.0));
  float edge = exp(-pow((flow - .24) * 40.0, 2.0));
  float second = exp(-pow((flow - .58) * 12.0, 2.0));
  vec3 color = mix(vec3(.025, .041, .095), vec3(.13, .27, .43), ribbon * .72);
  color = mix(color, vec3(.43, .57, .68), edge * .28);
  color = mix(color, vec3(.25, .095, .16), second * .45);
  color += vec3(.035, .065, .095) * exp(-length((vUv - vec2(.76, .52)) * vec2(1., 1.4)) * 3.);
  // The headline sits on the left: its navy field has to stay quiet.
  color *= mix(.52, 1., smoothstep(.12, .75, vUv.x));
  gl_FragColor = vec4(color + (hash(gl_FragCoord.xy) - .5) / 255., 1.);
}`;

/** Slow satin light behind the hero. Drawn at low resolution, at most 30 times a second. */
export function createSatin(host: HTMLElement) {
  const renderer = new WebGLRenderer({ antialias: false, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, innerWidth < 760 ? 0.65 : 0.85));
  host.appendChild(renderer.domElement);
  const scene = new Scene();
  const camera = new OrthographicCamera();
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
  const uniforms = {
    uTime: { value: 0 },
    uAspect: { value: 1 },
    uPointer: { value: new Vector2() },
  };
  const material = new ShaderMaterial({
    uniforms,
    depthTest: false,
    depthWrite: false,
    vertexShader:
      "varying vec2 vUv; void main() { vUv = position.xy * .5 + .5; gl_Position = vec4(position, 1.); }",
    fragmentShader: FRAGMENT,
  });
  const mesh = new Mesh(geometry, material);
  mesh.frustumCulled = false;
  scene.add(mesh);
  const pointer = new Vector2();
  let drawn = -1;

  const resize = () => {
    renderer.setSize(host.clientWidth || 1, host.clientHeight || 1);
    uniforms.uAspect.value = host.clientWidth / Math.max(host.clientHeight, 1);
    drawn = -1;
  };
  resize();
  return {
    resize,
    point: (x: number, y: number) => pointer.set(x / innerWidth - 0.5, 0.5 - y / innerHeight),
    update(time: number) {
      if (drawn >= 0 && time - drawn < 1 / 30) return;
      drawn = time;
      uniforms.uTime.value = time;
      uniforms.uPointer.value.lerp(pointer, 0.045);
      renderer.render(scene, camera);
    },
    dispose() {
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
