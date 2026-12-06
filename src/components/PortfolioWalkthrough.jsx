import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { PROJECTS } from "../data/projects";
import { EXPERIENCE, RECOGNITION } from "../data/experience";
import { SKILL_ROWS } from "../data/skills";
import { CERTIFICATE_PROOFS } from "../data/content";

const STATIONS = [
  {
    id: "work",
    label: "Selected work",
    sub: "Products, decisions, outcomes",
    image: "/projects/cheretanet/cheretanet-auction-detail.png",
    target: "/projects",
    x: -3.7,
    z: -2.6,
    color: 0x7dd9c8,
    prompt: "Step into the work",
  },
  {
    id: "stack",
    label: "Engineering stack",
    sub: "Tools used to build real systems",
    image: "/projects/bikattech/cv-studio-builder.png",
    target: "/about",
    x: -1.25,
    z: -5.1,
    color: 0x9bb7ff,
    prompt: "Inspect the toolkit",
  },
  {
    id: "experience",
    label: "Experience",
    sub: "Ownership, teams, delivery",
    image: "/projects/greateam-ems/ems-dashboard.png",
    target: "/experience",
    x: 1.25,
    z: -5.1,
    color: 0xe5bd83,
    prompt: "See where the work happened",
  },
  {
    id: "proof",
    label: "Proof & recognition",
    sub: "Certificates and milestones",
    image: "/certificates/gdg-hackathon-first-place.jpg",
    target: "/cert-blogs",
    x: 3.7,
    z: -2.6,
    color: 0xd5a8ed,
    prompt: "Inspect the evidence",
  },
  {
    id: "about",
    label: "The person behind it",
    sub: "Background and principles",
    image: "/hero-lelisa-editorial.jpg",
    target: "/about",
    x: -2.55,
    z: -8.2,
    color: 0x9bc7a9,
    prompt: "Get to know the builder",
  },
  {
    id: "contact",
    label: "Start a conversation",
    sub: "A real next step",
    image: "/projects/reunite/reunite-home.png",
    target: "#contact",
    x: 2.55,
    z: -8.2,
    color: 0xe2a987,
    prompt: "Open a conversation",
  },
];

function makeAvatar() {
  // A bespoke, stylised-realistic likeness based on Lelisa's supplied full-body photo:
  // plum sweatshirt, blue jeans, black trainers, slim build, short dark hair.
  const root = new THREE.Group();
  const mat = (color, roughness = 0.78, metalness = 0) =>
    new THREE.MeshStandardMaterial({ color, roughness, metalness });
  const skin = mat(0x956044, 0.88);
  const skinLight = mat(0xa96f52, 0.86);
  const hair = mat(0x171718, 0.96);
  const hairSoft = mat(0x252426, 0.94);
  const sweatshirt = mat(0x87566f, 0.96);
  const sweatshirtLight = mat(0x98677f, 0.95);
  const sweatshirtDark = mat(0x70445b, 0.98);
  const denim = mat(0x354f70, 0.98);
  const denimLight = mat(0x496687, 0.98);
  const shoe = mat(0x151719, 0.82);
  const sole = mat(0xd9d9d2, 0.72);
  const eyeWhite = mat(0xf0e9df, 0.65);
  const iris = mat(0x211b19, 0.5);
  const mouth = mat(0x4b2926, 0.92);
  const detail = mat(0x5e3e37, 0.9);

  const mesh = (geometry, material, parent, position, scale) => {
    const item = new THREE.Mesh(geometry, material);
    if (position) item.position.set(...position);
    if (scale) item.scale.set(...scale);
    item.castShadow = true;
    item.receiveShadow = true;
    parent.add(item);
    return item;
  };
  const sphere = (
    r,
    material,
    parent,
    position,
    scale = [1, 1, 1],
    w = 20,
    h = 16,
  ) =>
    mesh(new THREE.SphereGeometry(r, w, h), material, parent, position, scale);
  const capsule = (
    radius,
    length,
    material,
    parent,
    position,
    rotation = [0, 0, 0],
  ) => {
    const item = mesh(
      new THREE.CapsuleGeometry(radius, length, 6, 12),
      material,
      parent,
      position,
    );
    item.rotation.set(...rotation);
    return item;
  };
  const roundedBox = (size, radius, material, parent, position) => {
    const shape = new THREE.Shape();
    const x = -size[0] / 2,
      y = -size[1] / 2;
    shape.moveTo(x + radius, y);
    shape.lineTo(x + size[0] - radius, y);
    shape.quadraticCurveTo(x + size[0], y, x + size[0], y + radius);
    shape.lineTo(x + size[0], y + size[1] - radius);
    shape.quadraticCurveTo(
      x + size[0],
      y + size[1],
      x + size[0] - radius,
      y + size[1],
    );
    shape.lineTo(x + radius, y + size[1]);
    shape.quadraticCurveTo(x, y + size[1], x, y + size[1] - radius);
    shape.lineTo(x, y + radius);
    shape.quadraticCurveTo(x, y, x + radius, y);
    const geometry = new THREE.ExtrudeGeometry(shape, {
      depth: size[2],
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 1,
      bevelSize: radius * 0.35,
      bevelThickness: radius * 0.35,
    });
    geometry.translate(0, 0, -size[2] / 2);
    return mesh(geometry, material, parent, position);
  };

  // Proportions: tall, lean silhouette with relaxed shoulders.
  const pelvis = new THREE.Group();
  pelvis.position.y = 0.98;
  root.add(pelvis);
  capsule(0.205, 0.19, denim, pelvis, [0, -0.03, 0]);
  // Sweatshirt torso, slightly tapered at the waist.
  const torso = new THREE.Group();
  torso.position.set(0, 1.43, 0);
  root.add(torso);
  const torsoProfile = [
    [0.19, -0.32], [0.23, -0.27], [0.245, -0.17], [0.27, -0.02],
    [0.31, 0.13], [0.32, 0.24], [0.27, 0.33], [0.17, 0.4],
    [0.1, 0.43], [0, 0.44],
  ].map(([radius, height]) => new THREE.Vector2(radius, height));
  mesh(
    new THREE.LatheGeometry(torsoProfile, 32),
    sweatshirt,
    torso,
    [0, 0, 0],
    [1, 1, 0.76],
  );
  // Crew neck and subtle ribbing.
  const collar = new THREE.Mesh(
    new THREE.TorusGeometry(0.105, 0.025, 8, 28),
    sweatshirtDark,
  );
  collar.position.set(0, 0.29, 0.005);
  collar.rotation.x = Math.PI / 2;
  torso.add(collar);
  const hem = new THREE.Mesh(
    new THREE.TorusGeometry(0.22, 0.015, 6, 32),
    sweatshirtDark,
  );
  hem.position.y = -0.285;
  hem.scale.set(1, 1, 0.76);
  torso.add(hem);
  // Neck and head, with an oval face and a natural short haircut.
  capsule(0.085, 0.12, skin, root, [0, 1.78, 0]);
  const head = new THREE.Group();
  head.position.set(0, 2.02, 0.015);
  root.add(head);
  const limbs = {
    arms: [],
    forearms: [],
    hands: [],
    legs: [],
    calves: [],
    feet: [],
    eyes: [],
    head,
    torso,
    pelvis,
  };
  sphere(0.205, skin, head, [0, 0, 0], [0.84, 1.08, 0.82], 32, 24);
  // Jaw/chin and cheek planes keep the face less toy-like.
  sphere(
    0.145,
    skinLight,
    head,
    [0, -0.075, 0.055],
    [0.98, 0.56, 0.78],
    22,
    16,
  );
  sphere(0.045, skinLight, head, [-0.17, -0.015, 0.015], [0.55, 0.85, 0.65]);
  sphere(0.045, skinLight, head, [0.17, -0.015, 0.015], [0.55, 0.85, 0.65]);
  // Close-cropped hair: low sides and a slightly fuller top/front silhouette.
  sphere(0.205, hair, head, [0, 0.13, -0.012], [0.94, 0.44, 0.86], 30, 20);
  // Ears.
  for (const side of [-1, 1]) {
    sphere(
      0.045,
      skin,
      head,
      [side * 0.188, -0.005, 0.005],
      [0.55, 0.85, 0.62],
    );
    sphere(0.019, detail, head, [side * 0.195, -0.005, 0.034], [0.5, 0.8, 0.5]);
    // Brows, eyes, and pupils face toward the station direction (-Z).
    const brow = capsule(
      0.012,
      0.065,
      hair,
      head,
      [side * 0.073, 0.045, 0.174],
      [0, 0, side * -0.08],
    );
    brow.scale.set(1, 1, 0.7);
    const eye = sphere(
      0.024,
      eyeWhite,
      head,
      [side * 0.071, 0.006, 0.183],
      [1.0, 0.72, 0.45],
      14,
      10,
    );
    const pupil = sphere(
      0.011,
      iris,
      head,
      [side * 0.071, 0.004, 0.194],
      [1, 1, 0.55],
      12,
      8,
    );
    limbs.eyes.push({ eye, pupil });
  }
  // Nose bridge and tip, small mouth line.
  capsule(0.018, 0.045, skinLight, head, [0, -0.018, 0.192], [0.12, 0, 0]);
  sphere(0.022, skinLight, head, [0, -0.047, 0.205], [1.0, 0.62, 0.7], 14, 10);
  // A very subtle moustache and mouth detail echo the supplied portrait without caricature.
  sphere(
    0.018,
    hairSoft,
    head,
    [-0.027, -0.078, 0.181],
    [1.2, 0.52, 0.55],
    12,
    8,
  );
  sphere(
    0.018,
    hairSoft,
    head,
    [0.027, -0.078, 0.181],
    [1.2, 0.52, 0.55],
    12,
    8,
  );
  const smile = capsule(
    0.008,
    0.045,
    mouth,
    head,
    [0, -0.112, 0.174],
    [0, 0, Math.PI / 2],
  );
  smile.scale.set(1, 0.7, 1);
  const chin = sphere(0.066, skin, head, [0, -0.128, 0.058], [0.9, 0.42, 0.72], 18, 12);
  chin.castShadow = false;

  for (const side of [-1, 1]) {
    // Arms hang naturally from the sweatshirt shoulder; elbows are separate joints.
    const arm = new THREE.Group();
    arm.position.set(side * 0.265, 1.64, 0);
    root.add(arm);
    sphere(0.105, sweatshirt, arm, [0, -0.015, 0], [1.08, 0.9, 0.96], 18, 14);
    capsule(
      0.09,
      0.245,
      sweatshirt,
      arm,
      [side * 0.012, -0.17, 0],
      [0, 0, side * -0.09],
    );
    const elbow = new THREE.Group();
    elbow.position.set(0, -0.34, 0);
    arm.add(elbow);
    capsule(0.075, 0.25, sweatshirtLight, elbow, [0, -0.14, 0.005]);
    const cuff = new THREE.Mesh(
      new THREE.CylinderGeometry(0.073, 0.078, 0.065, 14),
      sweatshirtDark,
    );
    cuff.position.y = -0.285;
    elbow.add(cuff);
    const hand = new THREE.Group();
    hand.position.set(0, -0.37, 0.015);
    elbow.add(hand);
    sphere(0.068, skin, hand, [0, -0.015, 0], [0.82, 1.08, 0.7], 16, 12);
    const fingerLengths = [0.058, 0.074, 0.068, 0.052];
    for (let f = 0; f < fingerLengths.length; f++) {
      const fingerX = (f - 1.5) * 0.026;
      capsule(
        0.01,
        fingerLengths[f],
        skinLight,
        hand,
        [fingerX, -0.06, 0.022],
        [0.12, 0, (f - 1.5) * 0.035],
      );
      sphere(0.011, skinLight, hand, [fingerX, -0.091, 0.024], [0.9, 0.85, 0.8], 10, 8);
    }
    capsule(
      0.014,
      0.04,
      skin,
      hand,
      [side * -0.055, -0.012, 0.025],
      [0, 0, side * -0.65],
    );
    limbs.arms.push(arm);
    limbs.forearms.push(elbow);
    limbs.hands.push(hand);

    // Straight-cut jeans with knee joints and visible folds.
    const leg = new THREE.Group();
    leg.position.set(side * 0.115, 0.91, 0);
    root.add(leg);
    capsule(0.105, 0.34, denim, leg, [0, -0.21, 0]);
    sphere(
      0.105,
      denimLight,
      leg,
      [side * 0.006, -0.3, 0.018],
      [0.94, 0.38, 0.95],
      16,
      12,
    );
    const knee = new THREE.Group();
    knee.position.set(0, -0.43, 0);
    leg.add(knee);
    capsule(0.082, 0.34, denim, knee, [0, -0.19, 0.005]);
    // Denim hem.
    const cuffJeans = new THREE.Mesh(
      new THREE.CylinderGeometry(0.078, 0.082, 0.045, 16),
      denimLight,
    );
    cuffJeans.position.y = -0.38;
    knee.add(cuffJeans);
    const foot = new THREE.Group();
    foot.position.set(0, -0.405, -0.035);
    knee.add(foot);
    // Black low-top trainers, white midsole and dark outsole.
    roundedBox([0.19, 0.115, 0.31], 0.045, shoe, foot, [0, -0.012, 0.075]);
    roundedBox([0.195, 0.045, 0.32], 0.025, sole, foot, [0, -0.077, 0.075]);
    roundedBox(
      [0.19, 0.018, 0.3],
      0.012,
      mat(0x252729, 0.8),
      foot,
      [0, -0.105, 0.075],
    );
    // Tongue and laces.
    roundedBox([0.095, 0.055, 0.11], 0.025, shoe, foot, [0, 0.035, 0.015]);
    for (let lace = 0; lace < 3; lace++) {
      const line = new THREE.Mesh(
        new THREE.BoxGeometry(0.07, 0.008, 0.009),
        sole,
      );
      line.position.set(0, 0.058, 0.045 + lace * 0.027);
      foot.add(line);
    }
    limbs.legs.push(leg);
    limbs.calves.push(knee);
    limbs.feet.push(foot);
  }
  // A restrained sweatshirt seam and pocket-free front, matching the supplied plain top.
  const seam = new THREE.Mesh(
    new THREE.BoxGeometry(0.008, 0.31, 0.008),
    sweatshirtDark,
  );
  seam.position.set(0, 1.43, 0.196);
  root.add(seam);
  root.userData.limbs = limbs;
  root.traverse((obj) => {
    if (obj.isMesh) {
      obj.castShadow = true;
      obj.receiveShadow = true;
    }
  });
  return root;
}

function closestGreetingAmount(player, stations) {
  let nearest = Infinity;
  for (const station of stations)
    nearest = Math.min(
      nearest,
      Math.hypot(station.x - player.x, station.z - player.z),
    );
  return THREE.MathUtils.clamp((2.35 - nearest) / 0.9, 0, 1);
}

function makeStationLabel(title, color) {
  const canvas = document.createElement("canvas");
  canvas.width = 768;
  canvas.height = 220;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#0d1517";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = "rgba(255,255,255,.22)";
  ctx.lineWidth = 3;
  ctx.strokeRect(3, 3, 762, 214);
  ctx.fillStyle = `#${color.toString(16).padStart(6, "0")}`;
  ctx.fillRect(34, 36, 7, 145);
  ctx.fillStyle = "#eef3ef";
  ctx.font = "700 48px Arial";
  ctx.fillText(title.toUpperCase(), 68, 105);
  ctx.fillStyle = "#8fa09d";
  ctx.font = "24px Arial";
  ctx.fillText("PORTFOLIO DESTINATION", 68, 154);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function WalkScene({ onNear, onVisited, onInteract, moveTarget, resetToken }) {
  const host = useRef(null);
  const api = useRef(null);
  useEffect(() => {
    const el = host.current;
    if (!el) return undefined;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b1112);
    scene.fog = new THREE.Fog(0x0b1112, 11, 26);
    const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 80);
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    el.appendChild(renderer.domElement);
    scene.add(new THREE.HemisphereLight(0xd9f1ee, 0x17201f, 2.1));
    const key = new THREE.DirectionalLight(0xffe5c6, 3.1);
    key.position.set(-5, 9, 5);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    scene.add(key);
    const rim = new THREE.PointLight(0x63d7c1, 22, 15);
    rim.position.set(4, 3, -5);
    scene.add(rim);
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(18, 24),
      new THREE.MeshStandardMaterial({
        color: 0x172021,
        roughness: 0.92,
        metalness: 0.08,
      }),
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, -0.08, -1);
    floor.receiveShadow = true;
    scene.add(floor);
    const grid = new THREE.GridHelper(18, 36, 0x36504c, 0x263735);
    grid.position.set(0, -0.055, -1);
    scene.add(grid);
    const routePoints = [
      new THREE.Vector3(0, 0.012, 3.2),
      new THREE.Vector3(0, 0.012, 0.4),
      new THREE.Vector3(-3.7, 0.012, -2.6),
      new THREE.Vector3(-1.25, 0.012, -5.1),
      new THREE.Vector3(1.25, 0.012, -5.1),
      new THREE.Vector3(3.7, 0.012, -2.6),
      new THREE.Vector3(-2.55, 0.012, -8.2),
      new THREE.Vector3(2.55, 0.012, -8.2),
    ];
    const route = new THREE.Mesh(
      new THREE.TubeGeometry(
        new THREE.CatmullRomCurve3(routePoints),
        90,
        0.025,
        8,
        false,
      ),
      new THREE.MeshBasicMaterial({
        color: 0x69cbb8,
        transparent: true,
        opacity: 0.75,
      }),
    );
    scene.add(route);
    const avatar = makeAvatar();
    avatar.position.set(0, 0, 3.2);
    scene.add(avatar);
    const stations = STATIONS.map((station, index) => {
      const group = new THREE.Group();
      group.position.set(station.x, 0, station.z);
      scene.add(group);
      const pedestal = new THREE.Mesh(
        new THREE.BoxGeometry(1.7, 0.16, 1.12),
        new THREE.MeshStandardMaterial({
          color: 0x253334,
          metalness: 0.45,
          roughness: 0.38,
        }),
      );
      pedestal.position.y = 0.08;
      pedestal.castShadow = true;
      group.add(pedestal);
      const frame = new THREE.Mesh(
        new THREE.BoxGeometry(1.66, 1.24, 0.12),
        new THREE.MeshStandardMaterial({
          color: 0x344547,
          metalness: 0.72,
          roughness: 0.24,
        }),
      );
      frame.position.set(0, 1.02, -0.2);
      group.add(frame);
      const screen = new THREE.Mesh(
        new THREE.PlaneGeometry(1.48, 1.05),
        new THREE.MeshBasicMaterial({ color: 0x152022 }),
      );
      screen.position.set(0, 1.03, -0.126);
      group.add(screen);
      new THREE.TextureLoader().load(station.image, (texture) => {
        const source = texture.image;
        const canvas = document.createElement("canvas");
        canvas.width = 1024;
        canvas.height = 724;
        const context = canvas.getContext("2d");
        context.fillStyle = "#111a1b";
        context.fillRect(0, 0, canvas.width, canvas.height);
        const scale = Math.min(
          canvas.width / source.width,
          canvas.height / source.height,
        );
        const width = source.width * scale;
        const height = source.height * scale;
        context.drawImage(
          source,
          (canvas.width - width) / 2,
          (canvas.height - height) / 2,
          width,
          height,
        );
        const mapped = new THREE.CanvasTexture(canvas);
        mapped.colorSpace = THREE.SRGBColorSpace;
        mapped.anisotropy = renderer.capabilities.getMaxAnisotropy();
        screen.material.map = mapped;
        screen.material.needsUpdate = true;
        texture.dispose();
      });
      const label = new THREE.Mesh(
        new THREE.PlaneGeometry(1.7, 0.48),
        new THREE.MeshBasicMaterial({
          map: makeStationLabel(station.label, station.color),
          transparent: false,
        }),
      );
      label.position.set(0, 1.84, -0.13);
      group.add(label);
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.72, 0.018, 8, 64),
        new THREE.MeshBasicMaterial({
          color: station.color,
          transparent: true,
          opacity: 0.8,
        }),
      );
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 0.19;
      group.add(ring);
      const marker = new THREE.PointLight(station.color, 9, 4);
      marker.position.set(0, 1.6, 0.3);
      group.add(marker);
      return { ...station, group, ring, marker, index };
    });
    for (let i = 0; i < 8; i++) {
      const bar = new THREE.Mesh(
        new THREE.BoxGeometry(0.035, 2.2, 0.035),
        new THREE.MeshBasicMaterial({ color: i % 2 ? 0x38514d : 0x8a765a }),
      );
      bar.position.set(i % 2 ? -7.5 : 7.5, 1.05, 3 - i * 1.6);
      scene.add(bar);
    }
    const player = {
      x: 0,
      z: 3.2,
      target: null,
      yaw: 0,
      walking: false,
      gait: 0,
      speedBlend: 0,
      greeting: 0,
    };
    avatar.rotation.y = 0;
    const keys = new Set();
    let raf = 0;
    let last = performance.now();
    let activeNear = "";
    const visited = new Set();
    const resize = () => {
      const w = el.clientWidth || 1;
      const h = el.clientHeight || 1;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    const keydown = (event) => {
      const keyName = event.key.toLowerCase();
      if (
        [
          "w",
          "a",
          "s",
          "d",
          "arrowup",
          "arrowdown",
          "arrowleft",
          "arrowright",
          " ",
        ].includes(keyName)
      )
        event.preventDefault();
      keys.add(keyName);
    };
    const keyup = (event) => keys.delete(event.key.toLowerCase());
    const blur = () => keys.clear();
    window.addEventListener("resize", resize);
    window.addEventListener("keydown", keydown);
    window.addEventListener("keyup", keyup);
    window.addEventListener("blur", blur);
    resize();
    api.current = { player, keys, stations, visited, avatar };
    const animate = (now) => {
      raf = requestAnimationFrame(animate);
      const dt = Math.min((now - last) / 1000, 0.04);
      last = now;
      let dx = 0,
        dz = 0;
      if (keys.has("a") || keys.has("arrowleft")) dx -= 1;
      if (keys.has("d") || keys.has("arrowright")) dx += 1;
      if (keys.has("w") || keys.has("arrowup")) dz -= 1;
      if (keys.has("s") || keys.has("arrowdown")) dz += 1;
      if (player.target) {
        const tx = player.target.x - player.x;
        const tz = player.target.z - player.z;
        const dist = Math.hypot(tx, tz);
        if (dist > 0.24) {
          dx += tx / dist;
          dz += tz / dist;
        } else player.target = null;
      }
      const len = Math.hypot(dx, dz);
      player.walking = len > 0.08;
      if (len > 0) {
        dx /= len;
        dz /= len;
        player.x += dx * 2.35 * dt;
        player.z += dz * 2.35 * dt;
        player.yaw = Math.atan2(dx, dz);
      }
      player.x = THREE.MathUtils.clamp(player.x, -5.1, 5.1);
      player.z = THREE.MathUtils.clamp(player.z, -9.5, 4.2);
      player.speedBlend = THREE.MathUtils.damp(
        player.speedBlend,
        player.walking ? 1 : 0,
        7.5,
        dt,
      );
      player.gait += dt * (5.6 + player.speedBlend * 2.2) * player.speedBlend;
      avatar.position.set(player.x, 0, player.z);
      const yawDelta = Math.atan2(
        Math.sin(player.yaw - avatar.rotation.y),
        Math.cos(player.yaw - avatar.rotation.y),
      );
      avatar.rotation.y += yawDelta * (1 - Math.exp(-dt * 7.5));
      const limbs = avatar.userData.limbs;
      const phase = player.gait;
      const stride = player.speedBlend;
      player.greeting = THREE.MathUtils.damp(
        player.greeting,
        closestGreetingAmount(player, stations),
        4.5,
        dt,
      );
      const greeting = player.greeting;
      const idle = 1 - stride;
      const weightShift = Math.sin(now * 0.00115);
      const leftPhase = phase;
      const rightPhase = phase + Math.PI;
      const leftStep = Math.sin(leftPhase),
        rightStep = Math.sin(rightPhase);
      const leftLift = Math.max(0, Math.cos(leftPhase));
      const rightLift = Math.max(0, Math.cos(rightPhase));
      // A layered, articulated gait: hips lead, knees flex, feet roll, and arms counter-swing.
      limbs.pelvis.rotation.y =
        Math.sin(phase) * 0.045 * stride + weightShift * 0.014 * idle;
      limbs.pelvis.rotation.z = weightShift * 0.01 * idle;
      limbs.legs.forEach((leg, i) => {
        const step = i === 0 ? leftStep : rightStep;
        const lift = i === 0 ? leftLift : rightLift;
        const stanceBend =
          Math.max(0, i === 0 ? -weightShift : weightShift) * 0.045 * idle;
        leg.rotation.x = step * 0.36 * stride;
        leg.rotation.z =
          (i === 0 ? -1 : 1) * (0.012 * stride + stanceBend * 0.3);
        limbs.calves[i].rotation.x =
          lift * 0.72 * stride + 0.018 + stanceBend;
        limbs.feet[i].rotation.x =
          -lift * 0.22 * stride + Math.max(0, -step) * 0.12 * stride;
      });
      limbs.arms.forEach((arm, i) => {
        const direction = i ? -1 : 1;
        const step = i === 0 ? rightStep : leftStep;
        const waveSide = i === 1 ? 1 : 0;
        arm.rotation.x =
          step * 0.3 * stride +
          Math.sin(now * 0.0011 + i) * 0.018 * idle -
          greeting * waveSide * 0.78;
        arm.rotation.z =
          direction * (0.035 + stride * 0.025) +
          weightShift * 0.018 * idle +
          greeting * waveSide * 1.08;
        limbs.forearms[i].rotation.x =
          -0.1 -
          Math.max(0, Math.cos(phase + (i ? Math.PI : 0))) * 0.2 * stride -
          greeting * waveSide * 0.88;
        limbs.forearms[i].rotation.z =
          greeting * waveSide * Math.sin(now * 0.0045) * 0.12;
        limbs.hands[i].rotation.z =
          direction * (0.06 + Math.sin(phase + i) * 0.025 * stride) +
          greeting * waveSide * Math.sin(now * 0.005) * 0.32;
      });
      const breath = Math.sin(now * 0.00145);
      limbs.torso.rotation.z =
        Math.sin(phase) * 0.018 * stride +
        breath * 0.009 -
        weightShift * 0.012 * idle;
      limbs.torso.rotation.x =
        -0.025 * stride +
        Math.sin(phase * 2) * 0.012 * stride +
        greeting * Math.sin(now * 0.0018) * 0.012;
      limbs.torso.scale.y = 1 + breath * 0.006;
      // Look toward the nearby portfolio station; return to a gentle idle gaze when alone.
      let lookYaw = Math.sin(now * 0.00055) * 0.045;
      let lookPitch = Math.sin(now * 0.0008) * 0.018;
      let closestForGaze = null,
        gazeDistance = 999;
      stations.forEach((station) => {
        const d = Math.hypot(station.x - player.x, station.z - player.z);
        if (d < gazeDistance) {
          gazeDistance = d;
          closestForGaze = station;
        }
      });
      if (closestForGaze && gazeDistance < 3.1) {
        const worldYaw = Math.atan2(
          closestForGaze.x - player.x,
          closestForGaze.z - player.z,
        );
        lookYaw = THREE.MathUtils.clamp(
          Math.atan2(
            Math.sin(worldYaw - avatar.rotation.y),
            Math.cos(worldYaw - avatar.rotation.y),
          ),
          -0.48,
          0.48,
        );
        lookPitch = -0.035;
      }
      limbs.head.rotation.y +=
        (lookYaw - limbs.head.rotation.y) * (1 - Math.exp(-dt * 4.5));
      limbs.head.rotation.x +=
        (lookPitch +
          Math.sin(phase * 2) * 0.012 * stride -
          limbs.head.rotation.x) *
        (1 - Math.exp(-dt * 5));
      const blinkPhase = now % 4200;
      const blink = blinkPhase < 140 ? Math.sin((blinkPhase / 140) * Math.PI) : 0;
      limbs.eyes.forEach(({ eye, pupil }) => {
        eye.scale.y = 0.72 * (1 - blink * 0.9);
        pupil.scale.y = 1 - blink * 0.98;
      });
      avatar.position.y =
        Math.sin(phase * 2) * 0.025 * stride +
        Math.sin(now * 0.0018) * 0.008 +
        greeting * Math.sin(now * 0.0018) * 0.012;
      // Soft shoulder and weight shifts make standing feel less like a frozen mannequin.
      limbs.arms.forEach((arm, i) => {
        if (!stride) arm.rotation.x = Math.sin(now * 0.0012 + i * 1.7) * 0.018;
      });
      camera.position.lerp(
        new THREE.Vector3(player.x * 0.38, 4.35, player.z + 7.45),
        1 - Math.exp(-dt * 2.1),
      );
      camera.lookAt(player.x * 0.3, 1.18, player.z - 1.0);
      let nearest = null;
      let nearestDist = 999;
      stations.forEach((station) => {
        station.ring.rotation.z += dt * 0.22;
        const d = Math.hypot(station.x - player.x, station.z - player.z);
        if (d < nearestDist) {
          nearestDist = d;
          nearest = station;
        }
      });
      const nextNear = nearestDist < 2.35 ? nearest.id : "";
      if (nextNear !== activeNear) {
        activeNear = nextNear;
        onNear(activeNear ? nearest : null);
      }
      if (keys.has("e") && nearest && nearestDist < 2.35) {
        keys.delete("e");
        onInteract(nearest);
      }
      if (nearest && nearestDist < 1.8 && !visited.has(nearest.id)) {
        visited.add(nearest.id);
        onVisited([...visited]);
      }
      renderer.render(scene, camera);
    };
    animate(performance.now());
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("keydown", keydown);
      window.removeEventListener("keyup", keyup);
      window.removeEventListener("blur", blur);
      renderer.dispose();
      scene.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) {
          const mats = Array.isArray(o.material) ? o.material : [o.material];
          mats.forEach((m) => {
            if (m.map) m.map.dispose();
            m.dispose();
          });
        }
      });
      renderer.domElement.remove();
      api.current = null;
    };
  }, [onNear, onVisited, onInteract]);
  useEffect(() => {
    if (!api.current || !moveTarget) return;
    api.current.player.target = { x: moveTarget.x, z: moveTarget.z };
  }, [moveTarget]);
  useEffect(() => {
    if (!api.current || !resetToken) return;
    api.current.player.x = 0;
    api.current.player.z = 3.2;
    api.current.player.target = null;
    api.current.player.yaw = Math.PI;
    api.current.avatar.rotation.y = 0;
    api.current.player.yaw = 0;
    api.current.visited.clear();
  }, [resetToken]);
  return (
    <div
      className="walk-scene"
      ref={host}
      aria-label="Playable Three.js portfolio walkthrough. Move the character with WASD or arrow keys."
    />
  );
}

function ProjectDetailPanel({ project, onSelect, navigate }) {
  const [imageIndex, setImageIndex] = useState(0);
  useEffect(() => setImageIndex(0), [project?.id]);
  if (!project) return null;
  const activeImage = project.images?.[imageIndex] || project.images?.[0];
  return (
    <div className="arrival-project">
      <div className="arrival-project-tabs" aria-label="Choose a project">
        {PROJECTS.map((item) => (
          <button
            key={item.id}
            className={item.id === project.id ? "is-active" : ""}
            onClick={() => onSelect(item.id)}
          >
            {item.name.replace("bikatTech · ", "")}
          </button>
        ))}
      </div>
      {activeImage && (
        <>
          <img
            className="arrival-project-image"
            src={activeImage.src}
            alt={activeImage.alt || `${project.name} interface`}
          />
          <div className="arrival-image-caption">{activeImage.caption}</div>
          <div className="arrival-image-rail">
            {project.images?.map((image, index) => (
              <button
                key={image.src}
                className={index === imageIndex ? "is-active" : ""}
                onClick={() => setImageIndex(index)}
                aria-label={`Show ${image.caption || `project image ${index + 1}`}`}
              >
                <img src={image.src} alt="" />
              </button>
            ))}
          </div>
        </>
      )}
      <div className="arrival-project-meta">
        <span>{project.kind}</span>
        <span>{project.timeline}</span>
        <span>{project.status}</span>
      </div>
      <h3>{project.name}</h3>
      <p>{project.overview || project.summary}</p>
      <div className="arrival-two-col">
        <div>
          <b>The problem</b>
          <p>{project.problem || project.cardSummary}</p>
        </div>
        <div>
          <b>What I built</b>
          <p>{project.solution || project.summary}</p>
        </div>
      </div>
      <div className="arrival-highlights">
        {(project.highlights || []).map((item) => (
          <span key={item}>↗ {item}</span>
        ))}
      </div>
      {project.features?.length > 0 && (
        <div className="arrival-detail-section">
          <b>HOW THE PRODUCT WORKS</b>
          <div className="arrival-feature-grid">
            {project.features.map((feature) => (
              <article key={feature.title}>
                <strong>{feature.title}</strong>
                <p>{feature.text}</p>
              </article>
            ))}
          </div>
        </div>
      )}
      {project.architecture?.length > 0 && (
        <div className="arrival-detail-section">
          <b>SYSTEM SHAPE</b>
          <div className="arrival-architecture">
            {project.architecture.map((part) => (
              <div key={part.label}>
                <span>{part.label}</span>
                <strong>{part.value}</strong>
              </div>
            ))}
          </div>
        </div>
      )}
      {project.outcome && (
        <div className="arrival-outcome">
          <b>WHAT SHIPPED</b>
          <p>{project.outcome}</p>
        </div>
      )}
      {project.lessons?.length > 0 && (
        <div className="arrival-detail-section">
          <b>ENGINEERING TAKEAWAYS</b>
          {project.lessons.map((lesson) => (
            <p className="arrival-lesson" key={lesson}>
              “{lesson}”
            </p>
          ))}
        </div>
      )}
      <div className="arrival-stack">
        {(project.stack || project.tags || []).map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
      <div className="arrival-actions">
        <button
          className="arrival-primary"
          onClick={() => navigate(`/projects/${project.id}`)}
        >
          Open full case study ↗
        </button>
        {project.live && project.url && (
          <a href={project.url} target="_blank" rel="noreferrer">
            Visit live product ↗
          </a>
        )}
      </div>
    </div>
  );
}

function ArrivalContent({ station, navigate }) {
  const [projectId, setProjectId] = useState(PROJECTS[0]?.id);
  useEffect(() => {
    if (station?.id === "work") setProjectId(PROJECTS[0]?.id);
  }, [station?.id]);
  if (!station) return null;
  const project = PROJECTS.find((item) => item.id === projectId) || PROJECTS[0];
  return (
    <div className="arrival-content">
      <div className="arrival-eyebrow">
        <span>DESTINATION REACHED</span>
        <span>FIELD NOTE / {station.id.toUpperCase()}</span>
      </div>
      {station.id === "work" && (
        <ProjectDetailPanel
          project={project}
          onSelect={setProjectId}
          navigate={navigate}
        />
      )}
      {station.id === "stack" && (
        <div className="arrival-stack-detail">
          <h3>The tools behind the products.</h3>
          <p>
            Not a logo wall: these are the technologies represented in the
            projects and engineering work across this portfolio.
          </p>
          {SKILL_ROWS.map((row) => (
            <div className="arrival-skill-row" key={row.id}>
              <b>
                {row.id === "build"
                  ? "BUILD & APPLICATIONS"
                  : "DATA, WORKFLOW & TOOLS"}
              </b>
              <div>
                {row.items.map((item) => (
                  <span key={item.name}>{item.name}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
      {station.id === "experience" && (
        <div className="arrival-experience">
          <h3>Responsibility grows through real delivery.</h3>
          <p>Roles, environments and the work attached to each one.</p>
          {EXPERIENCE.map((item, index) => (
            <article key={item.id}>
              <span>
                0{index + 1} / {item.period}
              </span>
              <h4>{item.role}</h4>
              <b>
                {item.org} · {item.location}
              </b>
              <p>{item.detail}</p>
              <div>
                {item.focus.map((focus) => (
                  <small key={focus}>{focus}</small>
                ))}
              </div>
            </article>
          ))}
        </div>
      )}
      {station.id === "proof" && (
        <div className="arrival-proof">
          <h3>Evidence, not adjectives.</h3>
          <p>Selected certificates and milestones from the portfolio record.</p>
          <div className="arrival-proof-grid">
            {CERTIFICATE_PROOFS.slice(0, 6).map((item) => (
              <figure key={`${item.issuer}-${item.title}`}>
                <img src={item.src} alt={item.alt} />
                <figcaption>
                  <b>{item.title}</b>
                  <span>{item.issuer}</span>
                  <small>{item.caption}</small>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="arrival-recognition">
            {RECOGNITION.map((item) => (
              <div key={item.label}>
                <b>{item.label}</b>
                <span>{item.text}</span>
              </div>
            ))}
          </div>
          <button
            className="arrival-primary"
            onClick={() => navigate("/cert-blogs")}
          >
            Open all credentials & writing ↗
          </button>
        </div>
      )}
      {station.id === "about" && (
        <div className="arrival-about">
          <div className="arrival-about-photo">
            <img
              src="/hero-lelisa-editorial.jpg"
              alt="Lelisa working at his laptop"
            />
          </div>
          <div>
            <h3>Lelisa Hailu</h3>
            <span>Full-stack developer · Addis Ababa, Ethiopia</span>
            <p>
              I enjoy turning ideas into useful applications, working across
              frontend, backend and data, and taking products from early
              sketches through to delivery. My work spans client collaborations,
              internships, hackathons and community leadership.
            </p>
            <p>
              I care about clear interfaces, maintainable systems and solving
              the actual problem rather than decorating around it.
            </p>
            <div className="arrival-stack">
              <span>BSc Software Engineering · AASTU</span>
              <span>Expected May 2028</span>
              <span>English · Amharic · Afaan Oromo</span>
            </div>
            <button
              className="arrival-primary"
              onClick={() => navigate("/about")}
            >
              Read the full profile ↗
            </button>
          </div>
        </div>
      )}
      {station.id === "contact" && (
        <div className="arrival-contact">
          <h3>Have a meaningful problem to solve?</h3>
          <p>
            If you are hiring, building a product or looking for an engineering
            collaborator, start with a direct conversation.
          </p>
          <a className="arrival-primary" href="mailto:lelisahailu22@gmail.com">
            Email Lelisa ↗
          </a>
          <div className="arrival-contact-links">
            <a
              href="https://github.com/lelisa21"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
            <a
              href="https://linkedin.com/in/lelisa21"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
            <a
              href="https://leetcode.com/lelisa21"
              target="_blank"
              rel="noreferrer"
            >
              LeetCode ↗
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

export default function PortfolioWalkthrough({ navigate }) {
  const [near, setNear] = useState(null);
  const [visited, setVisited] = useState([]);
  const [moveTarget, setMoveTarget] = useState(null);
  const [resetToken, setResetToken] = useState(0);
  const activeStation = useMemo(
    () => STATIONS.find((station) => station.id === near?.id) || null,
    [near],
  );
  const enterStation = useCallback(
    (station) => {
      if (!station) return;
      navigate(station.target);
    },
    [navigate],
  );
  const nudge = (x, z) =>
    setMoveTarget((current) =>
      current ? { x: current.x + x, z: current.z + z } : { x, z },
    );
  return (
    <section
      className="walkthrough-hero"
      id="top"
      aria-labelledby="walkthrough-title"
    >
      <div className="wrap">
        <div className="walkthrough-topline">
          <span>
            <i /> OPEN TO FULL-STACK ROLES
          </span>
          <div className="walkthrough-identity">
            <img
              src="/hero-lelisa-editorial.jpg"
              alt="Lelisa working at his laptop"
            />
            <div>
              <b>Lelisa Hailu</b>
              <span>Product-minded full-stack engineer</span>
              <small>Addis Ababa, Ethiopia</small>
            </div>
          </div>
        </div>
        <div className="walkthrough-intro">
          <div>
            <h1 id="walkthrough-title">
              Walk through <em>what I build.</em>
            </h1>
            <p className="walkthrough-copy">
              Move through my work like a playable portfolio. Each destination
              reveals the actual projects, decisions, tools and evidence behind
              the work.
            </p>
          </div>
         
        </div>
        <div className="walkthrough-game walk-game-single">
          <div className="walk-scene-wrap">
            <WalkScene
              onNear={setNear}
              onVisited={setVisited}
              onInteract={enterStation}
              moveTarget={moveTarget}
              resetToken={resetToken}
            />
            <div className="walk-scene-vignette" />
            <div className="walk-game-top">
              <span>
                <b>THE PORTFOLIO FLOOR</b>
                <small>Move freely. The world responds when you arrive.</small>
              </span>
              <span className="walk-progress">
                {visited.length} / {STATIONS.length} DISCOVERED
              </span>
            </div>
            <div className="walk-controls">
              <span>
                <kbd>W</kbd>
                <kbd>A</kbd>
                <kbd>S</kbd>
                <kbd>D</kbd> or arrows <em>MOVE</em>
              </span>
              <span>
                <kbd>E</kbd> <em>OPEN FULL DESTINATION</em>
              </span>
            </div>
            <div className="walk-mobile-controls">
              <button onClick={() => nudge(0, -1.4)} aria-label="Move forward">
                ↑
              </button>
              <div>
                <button onClick={() => nudge(-1.4, 0)} aria-label="Move left">
                  ←
                </button>
                <button
                  onClick={() => nudge(0, 1.4)}
                  aria-label="Move backward"
                >
                  ↓
                </button>
                <button onClick={() => nudge(1.4, 0)} aria-label="Move right">
                  →
                </button>
              </div>
            </div>
            {activeStation && (
              <div className="arrival-panel" key={activeStation.id}>
                <div className="arrival-heading">
                  <div>
                    <span className="arrival-status">
                      <i /> YOU ARRIVED / {activeStation.id.toUpperCase()}
                    </span>
                    <h2>{activeStation.label}</h2>
                    <p>{activeStation.sub}</p>
                  </div>
                  <button
                    className="arrival-close"
                    onClick={() => setNear(null)}
                    aria-label="Close destination details"
                  >
                    ×
                  </button>
                </div>
                <ArrivalContent station={activeStation} navigate={navigate} />
              </div>
            )}
            {!activeStation && (
              <div className="walk-idle-prompt">
                <span>YOUR NEXT DISCOVERY</span>
                <b>Walk toward a lit destination</b>
                <small>
                  Approach a station to reveal its story and evidence.
                </small>
              </div>
            )}
          </div>
        </div>
        <div className="walkthrough-foot">
          <span>
            DESTINATIONS APPEAR IN CONTEXT — NO STATIC MENU OF SECTIONS
          </span>
          <button
            onClick={() => {
              setVisited([]);
              setNear(null);
              setMoveTarget(null);
              setResetToken((value) => value + 1);
            }}
          >
            RESET YOUR WALK ↺
          </button>
        </div>
      </div>
    </section>
  );
}
