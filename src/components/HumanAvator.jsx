import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";

/**
 * Loads a rigged human GLB (Mixamo rig / Avaturn / MetaHuman export / etc.)
 * and returns a controller you call every frame.
 *
 * Expected (all optional, it degrades gracefully):
 *  - animation clips whose names match /idle/, /walk/, /wave|greet/
 *  - bones named *Head, *Neck, *LeftEye, *RightEye
 *  - ARKit-style morph targets: eyeBlinkLeft/Right, mouthSmileLeft/Right,
 *    browInnerUp, browOuterUpLeft/Right, cheekSquintLeft/Right
 */
export async function loadHumanAvatar(url, opts = {}) {
  const { height = 1.78, dracoPath = "/draco/", walkSpeedScale = 1 } = opts;

  const loader = new GLTFLoader();
  const draco = new DRACOLoader();
  draco.setDecoderPath(dracoPath);
  loader.setDRACOLoader(draco);
  loader.setMeshoptDecoder(MeshoptDecoder);
  const gltf = await loader.loadAsync(url);

  // Normalise size and put the feet on y = 0.
  const model = gltf.scene;
  const box = new THREE.Box3().setFromObject(model);
  const scale = height / (box.max.y - box.min.y);
  model.scale.setScalar(scale);
  model.updateMatrixWorld(true);
  const box2 = new THREE.Box3().setFromObject(model);
  model.position.y -= box2.min.y;
  const root = new THREE.Group();
  root.add(model);

  // Materials / shadows.
  const morphMeshes = [];
  const bones = {};
  model.traverse((o) => {
    if (o.isMesh || o.isSkinnedMesh) {
      o.castShadow = true;
      o.receiveShadow = true;
      o.frustumCulled = false; // avoids skinned-mesh pop-out
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      mats.forEach((m) => {
        if (m.map) m.map.anisotropy = 8;
        if ("envMapIntensity" in m) m.envMapIntensity = 0.9;
      });
      if (o.morphTargetDictionary) morphMeshes.push(o);
    }
    if (o.isBone) {
      const n = o.name;
      if (/head$/i.test(n)) bones.head = o;
      else if (/neck$/i.test(n)) bones.neck = o;
      else if (/(left|_l|\.l)eye$|eye_?l$/i.test(n)) bones.eyeL = o;
      else if (/(right|_r|\.r)eye$|eye_?r$/i.test(n)) bones.eyeR = o;
    }
  });

  // Animation set.
  const mixer = new THREE.AnimationMixer(model);
  const pick = (re) => gltf.animations.find((c) => re.test(c.name));
  const actions = {};
  const idleClip = pick(/idle|stand|breath/i) || gltf.animations[0];
  const walkClip = pick(/walk/i);
  const waveClip = pick(/wave|greet|hello/i);
  if (idleClip) actions.idle = mixer.clipAction(idleClip);
  if (walkClip) actions.walk = mixer.clipAction(walkClip);
  if (waveClip) actions.wave = mixer.clipAction(waveClip);
  Object.values(actions).forEach((a) => {
    a.play();
    a.setEffectiveWeight(0);
  });
  if (actions.idle) actions.idle.setEffectiveWeight(1);

  // Facial morphs (smoothed so expressions never snap).
  const morphState = {};
  const setMorph = (name, target, dt, rate = 14) => {
    const cur = morphState[name] ?? 0;
    const next = cur + (target - cur) * (1 - Math.exp(-dt * rate));
    morphState[name] = next;
    for (const m of morphMeshes) {
      const i = m.morphTargetDictionary[name];
      if (i !== undefined) m.morphTargetInfluences[i] = next;
    }
  };

  let blinkAt = 1.5;
  let blinkT = -1;
  let yaw = 0;
  let pitch = 0;
  let waveW = 0;

  function update(dt, now, s) {
    const t = now / 1000;
    const speed = THREE.MathUtils.clamp(s.speed ?? 0, 0, 1);
    const greeting = THREE.MathUtils.clamp(s.greeting ?? 0, 0, 1);

    // --- Body animation blending ---
    const wantWave = actions.wave ? greeting * (1 - speed) : 0;
    waveW += (wantWave - waveW) * (1 - Math.exp(-dt * 6));
    if (actions.walk) {
      actions.walk.setEffectiveWeight(speed);
      actions.walk.setEffectiveTimeScale((0.85 + speed * 0.3) * walkSpeedScale);
    }
    if (actions.wave) actions.wave.setEffectiveWeight(waveW);
    if (actions.idle)
      actions.idle.setEffectiveWeight(Math.max(0, 1 - speed - waveW));
    mixer.update(dt);

    // --- Gaze: add on top of the animation after the mixer has written bones ---
    yaw += ((s.lookYaw ?? 0) - yaw) * (1 - Math.exp(-dt * 5));
    pitch += ((s.lookPitch ?? 0) - pitch) * (1 - Math.exp(-dt * 5));
    // tiny living drift so the head is never frozen
    const driftY = Math.sin(t * 0.7) * 0.025 + Math.sin(t * 1.9) * 0.01;
    const driftX = Math.sin(t * 0.9 + 1) * 0.012;
    if (bones.neck) {
      bones.neck.rotation.y += (yaw + driftY) * 0.35;
      bones.neck.rotation.x += (pitch + driftX) * 0.35;
    }
    if (bones.head) {
      bones.head.rotation.y += (yaw + driftY) * 0.55;
      bones.head.rotation.x += (pitch + driftX) * 0.55;
    }
    // Eyes lead the head slightly.
    for (const eye of [bones.eyeL, bones.eyeR]) {
      if (eye) {
        eye.rotation.y += yaw * 0.25;
        eye.rotation.x += pitch * 0.25;
      }
    }

    // --- Blinking (random 2-6s, ~160ms, occasional double blink) ---
    blinkAt -= dt;
    if (blinkAt <= 0 && blinkT < 0) {
      blinkT = 0;
      blinkAt = 2 + Math.random() * 4;
      if (Math.random() < 0.18) blinkAt = 0.35;
    }
    let blink = 0;
    if (blinkT >= 0) {
      blinkT += dt;
      blink = Math.sin(Math.min(blinkT / 0.16, 1) * Math.PI);
      if (blinkT > 0.16) blinkT = -1;
    }
    setMorph("eyeBlinkLeft", blink, dt, 40);
    setMorph("eyeBlinkRight", blink, dt, 40);

    // --- Expression: warm smile + raised brows when someone "arrives" ---
    const smile = greeting * 0.55 + Math.max(0, Math.sin(t * 0.3)) * 0.05;
    setMorph("mouthSmileLeft", smile, dt, 6);
    setMorph("mouthSmileRight", smile, dt, 6);
    setMorph("cheekSquintLeft", greeting * 0.3, dt, 6);
    setMorph("cheekSquintRight", greeting * 0.3, dt, 6);
    setMorph("browInnerUp", greeting * 0.25 + 0.04, dt, 6);
    setMorph("browOuterUpLeft", greeting * 0.2, dt, 6);
    setMorph("browOuterUpRight", greeting * 0.2, dt, 6);
  }

  function dispose() {
    mixer.stopAllAction();
    model.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      mats.forEach((m) => {
        if (!m) return;
        Object.values(m).forEach((v) => v && v.isTexture && v.dispose());
        m.dispose();
      });
    });
    draco.dispose();
  }

  return { root, update, dispose, hasWave: !!actions.wave };
}