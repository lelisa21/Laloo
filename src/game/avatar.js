import * as THREE from "three";

export function makeAvatar() {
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
