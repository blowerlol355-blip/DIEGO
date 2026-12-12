import {
  BufferGeometry,
  Color,
  DoubleSide,
  Euler,
  ExtrudeGeometry,
  FrontSide,
  Group,
  IcosahedronGeometry,
  Matrix4,
  Mesh,
  Quaternion,
  ShaderMaterial,
  Shape,
  SphereGeometry,
  Vector3,
} from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import accessoryVertexShader from "../../shaders/avatar-accessory/vertex.glsl";
import accessoryFragmentShader from "../../shaders/avatar-accessory/fragment.glsl";

import type { Material } from "three";

interface SharedAvatarUniforms {
  uProgress: { value: number };
  uAmbientStrength: { value: number };
}

const mergeSafe = (geos: BufferGeometry[]): BufferGeometry => {
  const normalized = geos.map((g) => (g.index ? g.toNonIndexed() : g));
  const merged = mergeGeometries(normalized);
  if (!merged) {
    throw new Error("Failed to merge avatar accessory geometries");
  }
  return merged;
};

const smoothstep = (edge0: number, edge1: number, x: number): number => {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
};

const mix = (a: number, b: number, t: number): number => a + (b - a) * t;

const createSolidMaterial = (
  sharedUniforms: SharedAvatarUniforms,
  hexColor: string | number,
  options: {
    opacity?: number;
    shadeStrength?: number;
    specular?: number;
    doubleSide?: boolean;
    depthWrite?: boolean;
  } = {},
): ShaderMaterial => {
  const color = new Color(hexColor);
  return new ShaderMaterial({
    vertexShader: accessoryVertexShader,
    fragmentShader: accessoryFragmentShader,
    transparent: true,
    depthWrite: options.depthWrite ?? true,
    side: options.doubleSide ? DoubleSide : FrontSide,
    uniforms: {
      uColor: { value: color },
      uOpacity: { value: options.opacity ?? 1.0 },
      uShadeStrength: { value: options.shadeStrength ?? 0.65 },
      uSpecular: { value: options.specular ?? 0.06 },
      uUseMap: { value: 0.0 },
      uMap: { value: null },
      uProgress: sharedUniforms.uProgress,
      uAmbientStrength: sharedUniforms.uAmbientStrength,
    },
  });
};

/**
 * Smoothly removes the bulky original sculpted hair helmet from a cloned `head` BufferGeometry.
 * Uses only continuous 3D rest-space coordinates (no UV discontinuities), keeping the head 100% watertight
 * while leaving face features and ears completely intact for both main avatar and hologram.
 */
export const reshapeHeadGeometryForFade = (geometry: BufferGeometry): BufferGeometry => {
  const posAttr = geometry.attributes.position;
  if (!posAttr) return geometry;

  const cx = 0.506;
  const cz = 0.88;

  for (let i = 0; i < posAttr.count; i++) {
    let x = posAttr.getX(i);
    let y = posAttr.getY(i);
    let z = posAttr.getZ(i);

    // Protect ears (|x - cx| > 0.55, y in [5.18..5.58], z in [0.64..1.02])
    const earDistX = smoothstep(0.53, 0.60, Math.abs(x - cx));
    const earBandY = (1 - smoothstep(5.52, 5.64, y)) * smoothstep(5.12, 5.24, y);
    const earBandZ = (1 - smoothstep(0.96, 1.08, z)) * smoothstep(0.60, 0.70, z);
    const earProtect = earDistX * earBandY * earBandZ;

    // Protect front facial features (eyes, nose, cheeks, forehead below hairline)
    const frontFaceProtect = (1 - smoothstep(0.58, 0.78, z)) * (1 - smoothstep(5.80, 5.98, y));
    const protect = Math.max(earProtect, frontFaceProtect);

    // 1) Upper hair dome removal: pull sides/crown inward & flatten tall helmet top (y up to 6.33 -> ~6.01)
    const crownT = smoothstep(5.42, 5.96, y) * (1 - protect);
    x = mix(x, cx, crownT * 0.25);
    z = mix(z, cz, crownT * 0.21);

    const heightDrop = smoothstep(5.52, 6.33, y) * (1 - frontFaceProtect * 0.8);
    y -= heightDrop * 0.31;

    // 2) Back & upper-temple hair shelf tightening for a clean barbershop taper-fade silhouette
    const sideBackT = smoothstep(5.14, 5.55, y) * smoothstep(0.74, 1.06, z) * (1 - protect);
    x = mix(x, cx, sideBackT * 0.16);
    z = mix(z, cz, sideBackT * 0.15);

    posAttr.setXYZ(i, x, y, z);
  }

  posAttr.needsUpdate = true;
  geometry.computeVertexNormals();
  return geometry;
};

/**
 * Diego Bosques's lowered, evenly distributed short curly haircut:
 * Uses a Fibonacci golden-angle dome closely fitted to the skull so curls are 100% organic
 * (zero grid rows or shelf lines), lowered smoothly onto the forehead hairline to cover the base cap,
 * and tapered cleanly at the temples into the side fade without puffing past the ears.
 */
export const createDiegoHair = (
  sharedUniforms: SharedAvatarUniforms,
  overrideMaterial?: Material,
): Mesh => {
  let seed = 73129;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  const geos: BufferGeometry[] = [];
  const mat4 = new Matrix4();
  const pos = new Vector3();
  const quat = new Quaternion();
  const euler = new Euler();
  const scale = new Vector3();

  // Lowered, compact skull-hugging ellipsoid in headBone space
  const centerX = 0.006;
  const centerY = 0.285;
  const centerZ = -0.095;
  const rx = 0.525;
  const ry = 0.415;
  const rz = 0.525;

  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  // 1) Snug inner curl bed so zero gaps or flat skull surface peek through between curls
  const coreCount = 95;
  for (let i = 0; i < coreCount; i++) {
    const t = i / (coreCount - 1);
    const polar = Math.sqrt(t) * 1.24;
    const theta = i * goldenAngle + 0.65;

    const sinP = Math.sin(polar);
    const cosP = Math.cos(polar);
    const dirX = Math.cos(theta) * sinP;
    const dirZ = Math.sin(theta) * sinP;
    const dirY = cosP;

    const px = centerX + dirX * (rx * 0.93);
    const py = centerY + dirY * (ry * 0.93);
    const pz = centerZ + dirZ * (rz * 0.94);

    // Clean forehead arch right above the eyebrows (covers the base painted hairline smoothly)
    const foreheadLineY = 0.368 + (1 - Math.min(1, (px * px) / 0.16)) * 0.016;
    if (pz > 0.24 && py < foreheadLineY && Math.abs(px) < 0.40) continue;
    // Keep ears & lower side-fade clean
    if (Math.abs(px) > 0.46 && py < 0.31 && pz > -0.20 && pz < 0.22) continue;
    if (py < 0.20) continue;

    const g = new IcosahedronGeometry(0.072, 1);
    pos.set(px, py, pz);
    euler.set(rand() * Math.PI, rand() * Math.PI, rand() * Math.PI);
    quat.setFromEuler(euler);
    scale.set(1.04, 0.86, 1.04);
    mat4.compose(pos, quat, scale);
    g.applyMatrix4(mat4);
    geos.push(g);
  }

  // 2) Evenly distributed Fibonacci outer curls: low crown profile + smooth taper toward temples/back
  const totalCurls = 270;
  for (let i = 0; i < totalCurls; i++) {
    const t = i / (totalCurls - 1);
    const polar = Math.sqrt(t) * 1.32;
    const theta = i * goldenAngle;

    const sinP = Math.sin(polar);
    const cosP = Math.cos(polar);
    const dirX = Math.cos(theta) * sinP;
    const dirZ = Math.sin(theta) * sinP;
    const dirY = cosP;

    // Slight organic jitter so there are zero mechanical rows, while keeping a neat barbershop contour
    const jitter = 0.975 + rand() * 0.045;
    // Gently pull upper-side width inward so the silhouette stays compact rather than wide/round
    const sidePull = 1 - Math.pow(Math.abs(dirX), 2) * 0.06;
    const px = centerX + dirX * rx * sidePull * jitter;
    const py = centerY + dirY * ry * jitter;
    const pz = centerZ + dirZ * rz * jitter;

    // Lowered natural curly fringe across upper forehead (well clear of eyebrows at Y ~ 0.30)
    const foreheadLineY = 0.358 + (1 - Math.min(1, (px * px) / 0.16)) * 0.018;
    if (pz > 0.23 && py < foreheadLineY && Math.abs(px) < 0.40) continue;
    if (pz > 0.32 && py < 0.33) continue;
    // Clean taper above ears into the skin-fade temples
    if (Math.abs(px) > 0.45 && py < 0.31 && pz > -0.20 && pz < 0.22) continue;
    // Taper smoothly at the back/sides into the mid fade
    if (py < 0.21) continue;

    // Curls are fuller on top crown and taper smaller toward the fade line & hairline
    const heightFactor = smoothstep(0.22, 0.62, py);
    const baseRadius = 0.038 + heightFactor * 0.024 + rand() * 0.011;

    const g = new IcosahedronGeometry(baseRadius, 1);
    pos.set(px, py, pz);
    euler.set(rand() * Math.PI, rand() * Math.PI, rand() * Math.PI);
    quat.setFromEuler(euler);
    scale.set(0.94 + rand() * 0.18, 0.76 + rand() * 0.18, 0.94 + rand() * 0.18);

    mat4.compose(pos, quat, scale);
    g.applyMatrix4(mat4);
    geos.push(g);
  }

  const merged = mergeSafe(geos);
  const hairMat =
    overrideMaterial ??
    createSolidMaterial(sharedUniforms, "#141418", {
      shadeStrength: 0.9,
      specular: 0.08,
    });

  const hairMesh = new Mesh(merged, hairMat);
  hairMesh.name = "avatar-diego-hair";
  hairMesh.renderOrder = overrideMaterial ? 23 : 24;
  hairMesh.frustumCulled = false;
  return hairMesh;
};

/**
 * Diego Bosques's facial hair: natural fine dark mustache, subtle soul patch,
 * and smooth continuous chin goatee contour (NO glasses, NO ear studs).
 */
export const createDiegoFacialDetails = (
  sharedUniforms: SharedAvatarUniforms,
  overrideMaterial?: Material,
): Group => {
  const group = new Group();
  group.name = "avatar-diego-facial-details";

  const isHologram = !!overrideMaterial;
  const beardGeos: BufferGeometry[] = [];
  const mat4 = new Matrix4();
  const quat = new Quaternion();
  const euler = new Euler();

  const addTuft = (
    x: number,
    y: number,
    z: number,
    sx: number,
    sy: number,
    sz: number,
    rx = 0,
    ry = 0,
    rz = 0,
  ) => {
    const g = new SphereGeometry(1, 8, 6);
    euler.set(rx, ry, rz);
    quat.setFromEuler(euler);
    mat4.compose(new Vector3(x, y, z), quat, new Vector3(sx, sy, sz));
    g.applyMatrix4(mat4);
    beardGeos.push(g);
  };

  const cx = 0.025;

  // 1) Fine, natural trimmed mustache clearly visible above the mouth line
  addTuft(cx, -0.015, 0.490, 0.038, 0.013, 0.020, 0.05, 0, 0);
  addTuft(cx - 0.044, -0.020, 0.486, 0.042, 0.014, 0.020, 0.05, -0.08, 0.15);
  addTuft(cx + 0.044, -0.020, 0.486, 0.042, 0.014, 0.020, 0.05, 0.08, -0.15);
  addTuft(cx - 0.084, -0.033, 0.476, 0.032, 0.012, 0.018, 0.05, -0.16, 0.32);
  addTuft(cx + 0.084, -0.033, 0.476, 0.032, 0.012, 0.018, 0.05, 0.16, -0.32);

  // 2) Subtle small soul patch below lower lip
  addTuft(cx, -0.184, 0.440, 0.017, 0.013, 0.014, 0.25, 0, 0);

  // 3) Smooth continuous chin & lower-jaw contour (overlapping tufts so there are no beaded gaps)
  addTuft(cx, -0.236, 0.415, 0.056, 0.022, 0.028, 0.35, 0, 0);
  addTuft(cx - 0.044, -0.237, 0.407, 0.048, 0.020, 0.026, 0.35, -0.15, 0.10);
  addTuft(cx + 0.044, -0.237, 0.407, 0.048, 0.020, 0.026, 0.35, 0.15, -0.10);
  addTuft(cx - 0.086, -0.234, 0.390, 0.044, 0.017, 0.023, 0.32, -0.26, 0.20);
  addTuft(cx + 0.086, -0.234, 0.390, 0.044, 0.017, 0.023, 0.32, 0.26, -0.20);
  addTuft(cx - 0.126, -0.222, 0.366, 0.038, 0.014, 0.020, 0.26, -0.38, 0.30);
  addTuft(cx + 0.126, -0.222, 0.366, 0.038, 0.014, 0.020, 0.26, 0.38, -0.30);

  const beardMat =
    overrideMaterial ??
    createSolidMaterial(sharedUniforms, "#232024", {
      shadeStrength: 0.68,
      specular: 0.03,
    });

  const beardMesh = new Mesh(mergeSafe(beardGeos), beardMat);
  beardMesh.renderOrder = isHologram ? 23 : 26;
  beardMesh.frustumCulled = false;
  group.add(beardMesh);

  return group;
};

/**
 * 3D open button-up shirt collar lapels parented to `spine2Bone`, framing the neck
 * in sky-blue pinstripe tone right above the white crew-neck T-shirt.
 */
export const createOpenShirtCollar = (
  sharedUniforms: SharedAvatarUniforms,
  overrideMaterial?: Material,
): Group => {
  const group = new Group();
  group.name = "avatar-open-shirt-collar";

  const isHologram = !!overrideMaterial;
  const collarMat =
    overrideMaterial ??
    createSolidMaterial(sharedUniforms, "#bdd7f4", {
      shadeStrength: 0.55,
      specular: 0.05,
      doubleSide: true,
    });

  // Back/side collar stand hugging the rear & sides of the neckline in spine2Bone space
  // (+Z is front chest, -Z is back, Y ~ 0.12..0.19 is neckline)
  const bandGeos: BufferGeometry[] = [];
  const mat4 = new Matrix4();
  const quat = new Quaternion();
  const euler = new Euler();

  const segments = 12;
  // Arc from right-front (+0.52 rad) around the back (-PI/2) to left-front (-(PI + 0.52))
  const startAngle = 0.52;
  for (let i = 0; i < segments; i++) {
    const t0 = i / segments;
    const t1 = (i + 1) / segments;
    // Parameterize angle across back (-Z): theta from +0.52 down through -PI/2 to -(PI + 0.52)
    const a0 = mix(startAngle, -Math.PI - startAngle, t0);
    const a1 = mix(startAngle, -Math.PI - startAngle, t1);
    const aMid = (a0 + a1) * 0.5;

    const rx = 0.205;
    const rz = 0.195;
    const xm = Math.cos(aMid) * rx;
    const zm = Math.sin(aMid) * rz - 0.015;
    const ym = 0.155;

    const seg = new SphereGeometry(1, 6, 6);
    euler.set(0, -aMid, 0);
    quat.setFromEuler(euler);
    mat4.compose(new Vector3(xm, ym, zm), quat, new Vector3(0.018, 0.036, 0.044));
    seg.applyMatrix4(mat4);
    bandGeos.push(seg);
  }

  // Pointed open front collar wings flaring outward on left (-X) and right (+X) chest
  const wingShape = new Shape();
  wingShape.moveTo(0, 0);
  wingShape.lineTo(0.115, -0.025);
  wingShape.lineTo(0.135, -0.115); // crisp pointed collar tip
  wingShape.lineTo(0.020, -0.085);
  wingShape.closePath();

  const wingGeoR = new ExtrudeGeometry(wingShape, {
    depth: 0.014,
    bevelEnabled: true,
    bevelSegments: 1,
    steps: 1,
    bevelSize: 0.003,
    bevelThickness: 0.003,
  });

  // Right collar lapel (+X in spine2Bone space)
  const rightWing = new Mesh(wingGeoR, collarMat);
  rightWing.position.set(0.145, 0.168, 0.105);
  rightWing.rotation.set(0.42, 0.48, -0.18);
  rightWing.renderOrder = isHologram ? 23 : 25;
  rightWing.frustumCulled = false;
  group.add(rightWing);

  // Left collar lapel (-X in spine2Bone space, mirrored)
  const leftWing = new Mesh(wingGeoR, collarMat);
  leftWing.scale.x = -1;
  leftWing.position.set(-0.145, 0.168, 0.105);
  leftWing.rotation.set(0.42, -0.48, 0.18);
  leftWing.renderOrder = isHologram ? 23 : 25;
  leftWing.frustumCulled = false;
  group.add(leftWing);

  const bandMesh = new Mesh(mergeSafe(bandGeos), collarMat);
  bandMesh.renderOrder = isHologram ? 23 : 25;
  bandMesh.frustumCulled = false;
  group.add(bandMesh);

  return group;
};
