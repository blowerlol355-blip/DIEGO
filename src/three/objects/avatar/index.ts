import { resources } from "../../../utils/resources";
import { Mesh, Vector3, Euler, Group, ShaderMaterial, LinearSRGBColorSpace } from "three";
import { scene } from "../../core/scene";
import { animations } from "./animations";
import { sceneWeights, sceneWeightsInOut } from "../../../animations/scenes";
import { clone as cloneSkeleton } from "three/examples/jsm/utils/SkeletonUtils.js";
import { face } from "./face";
import { leftDesktop as avatarLeftDesktop } from "./left-desktop";
import {
  createDiegoHair,
  createDiegoFacialDetails,
  createOpenShirtCollar,
  reshapeHeadGeometryForFade,
} from "./accessories";
import matcapVertexShader from "../../shaders/avatar-matcap/vertex.glsl";
import matcapFragmentShader from "../../shaders/avatar-matcap/fragment.glsl";
import headVertexShader from "../../shaders/avatar-head/vertex.glsl";
import headFragmentShader from "../../shaders/avatar-head/fragment.glsl";
import gsap from "gsap";
import { aboutProgress } from "../../../animations/transitions/about";

import type { Material, Bone, Texture } from "three";

let mesh: Mesh | null = null;
let rightHandBone: Bone | null = null;

const tIdleIntensity = { value: 0 };

const waypointsPosition = new Vector3();
const waypointsRotation = new Euler();
const transform = new Group();
const uniforms = {
  uProgress: { value: 0 },
  uAmbientStrength: { value: 0 },
  // Light-medium warm olive-tan skin tone matching Diego Bosques's reference photo
  uSkinColor: { value: new Vector3(0.84, 0.63, 0.49) },
};
const contactPosition = new Vector3(0, -13, 0);
const contactRotation = new Euler(0, -Math.PI, 0);

const init = () => {
  setupMesh();
  animations.init();
  face.init();
  avatarLeftDesktop.init();
  gsap.ticker.add(tick);
};

interface MatcapStyle {
  texture: Texture;
  tint: Vector3;
  lowerTint: Vector3;
  splitY: number;
  partId: number;
}

const getMatcapStyle = (name: string): MatcapStyle => {
  const matcapSkin: Texture = resources.items["matcap-skin"];
  const matcapGray: Texture = resources.items["matcap-gray"];
  const matcapBlack: Texture = resources.items["matcap-black"];
  const matcapWhite: Texture = resources.items["matcap-white"];

  matcapSkin.colorSpace = LinearSRGBColorSpace;
  matcapSkin.generateMipmaps = false;
  matcapGray.colorSpace = LinearSRGBColorSpace;
  matcapGray.generateMipmaps = false;
  matcapBlack.colorSpace = LinearSRGBColorSpace;
  matcapBlack.generateMipmaps = false;
  matcapWhite.colorSpace = LinearSRGBColorSpace;
  matcapWhite.generateMipmaps = false;

  if (name === "skin") {
    // Neck, lower forearms, and hands matched seamlessly to Diego's face skin tone
    // (Upper arms & mid-forearms are rendered as oversized 3/4 rolled striped sleeves via uPartId = 2)
    const skinTint = new Vector3(1.22, 1.15, 1.08);
    return {
      texture: matcapSkin,
      tint: skinTint,
      lowerTint: skinTint,
      splitY: -999,
      partId: 2,
    };
  }

  if (name === "gray") {
    // Upper mesh (Y >= 3.2): Diego's oversized sky-blue & white striped open shirt over white crew-neck tee (uPartId = 1)
    // Lower mesh (Y < 3.2): Black pant cuffs matching Diego's black trousers
    return {
      texture: matcapWhite,
      tint: new Vector3(1.0, 1.0, 1.0),
      lowerTint: new Vector3(0.14, 0.15, 0.18),
      splitY: 3.2,
      partId: 1,
    };
  }

  if (name === "black") {
    // Diego's jet-black pants
    const pantsTint = new Vector3(0.20, 0.21, 0.25);
    return {
      texture: matcapGray,
      tint: pantsTint,
      lowerTint: pantsTint,
      splitY: -999,
      partId: 3,
    };
  }

  // "white" (sneakers) -> clean dark charcoal/black footwear
  const shoeTint = new Vector3(0.75, 0.76, 0.82);
  return {
    texture: matcapBlack,
    tint: shoeTint,
    lowerTint: shoeTint,
    splitY: -999,
    partId: 0,
  };
};

const getMaterial = (name: string): Material | null => {
  if (name === "face") return face.getMaterial();
  if (name === "head") {
    const texture = resources.items["head-texture"];
    texture.flipY = false;
    texture.colorSpace = LinearSRGBColorSpace;
    texture.generateMipmaps = false;
    return new ShaderMaterial({
      vertexShader: headVertexShader,
      fragmentShader: headFragmentShader,
      transparent: true,
      uniforms: {
        uHeadTexture: { value: texture },
        ...uniforms,
      },
    });
  }

  const style = getMatcapStyle(name);

  return new ShaderMaterial({
    vertexShader: matcapVertexShader,
    fragmentShader: matcapFragmentShader,
    transparent: true,
    uniforms: {
      uMatcap: { value: style.texture },
      uTint: { value: style.tint },
      uLowerTint: { value: style.lowerTint },
      uSplitY: { value: style.splitY },
      uPartId: { value: style.partId },
      ...uniforms,
    },
  });
};

const setupMesh = () => {
  if (mesh) return;
  const resource = resources.items["avatar-model"];
  mesh = cloneSkeleton(resource.scene.children[0]) as Mesh;

  mesh.frustumCulled = false;

  mesh.traverse((child) => {
    if (child instanceof Mesh) {
      if (child.name === "head") {
        // First remove the old sculpted bulky hairstyle from a private clone of the head mesh
        child.geometry = reshapeHeadGeometryForFade(child.geometry.clone());
      }
      const mat = getMaterial(child.name);
      if (!mat) return;
      child.material = mat;
      child.frustumCulled = false;
      child.renderOrder = child.name === "face" ? 25 : 24;
    }
  });

  const brain = mesh.getObjectByName("brain") as Mesh;
  if (brain) {
    mesh.remove(brain);
  }

  // Diego Bosques head details: short textured top-crop + taper fade, NO glasses, NO ear studs, clean beard
  const headBone = mesh.getObjectByName("headBone") as Bone | undefined;
  if (headBone) {
    headBone.add(createDiegoHair(uniforms));
    headBone.add(createDiegoFacialDetails(uniforms));
  }

  // 3D open sky-blue shirt collar framing the neck above the white undershirt
  const spine2Bone = mesh.getObjectByName("spine2Bone");
  if (spine2Bone) {
    spine2Bone.add(createOpenShirtCollar(uniforms));
  }

  mesh.rotation.z = 0;

  transform.add(mesh);

  rightHandBone = mesh.getObjectByName("bone-right-hand") as Bone;

  scene.instance.add(transform);
};

const tick = () => {
  animations.update();

  const isContact = sceneWeights.contact > 0.001;

  if (isContact) {
    transform.position.copy(contactPosition);
    transform.rotation.copy(contactRotation);
    uniforms.uProgress.value = 0;
    uniforms.uAmbientStrength.value = 0;
    transform.visible = true;
    return;
  }

  transform.position.copy(waypointsPosition);
  transform.rotation.copy(waypointsRotation);

  uniforms.uProgress.value = aboutProgress.value * 1.1 - 0.1;
  uniforms.uAmbientStrength.value = sceneWeightsInOut.about.in;

  if (!mesh) return;
  if (uniforms.uProgress.value > 0.999 && sceneWeights.contact > 0.99) {
    mesh.visible = false;
  } else {
    mesh.visible = true;
  }
};

const destroy = () => {
  face.destroy();
  gsap.ticker.remove(tick);
};

export const avatar = {
  init,
  destroy,
  getMesh: () => mesh,
  getRightHandBone: () => rightHandBone,
  tIdleIntensity,
  waypointsPosition,
  waypointsRotation,
  uniforms,
  transform,
};
