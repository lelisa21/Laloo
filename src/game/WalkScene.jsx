import { useEffect, useRef } from "react";
import * as THREE from "three";
import { STATIONS } from "../data/stations";
import { makeAvatar } from "./avatar";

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

export default function WalkScene({ onNear, onVisited, onInteract, onStats, onCollect, moveTarget, resetToken }) {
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
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.domElement.setAttribute("aria-hidden", "true");
    el.appendChild(renderer.domElement);
    el.tabIndex = 0;
    el.style.outline = "none";
    scene.add(new THREE.HemisphereLight(0xe5f5f1, 0x26302d, 2.65));
    const key = new THREE.DirectionalLight(0xffe5c6, 3.1);
    key.position.set(-5, 9, 5);
    key.castShadow = true;
    key.shadow.mapSize.set(1536, 1536);
    key.shadow.camera.near = 0.5;
    key.shadow.camera.far = 24;
    key.shadow.bias = -0.00018;
    key.shadow.normalBias = 0.025;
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
    avatar.traverse((node) => {
      if (!node.isMesh) return;
      node.castShadow = true;
      node.receiveShadow = false;
      node.renderOrder = 2;
    });
    scene.add(avatar);

    // A soft contact shadow stays directly under the character, even when
    // the directional shadow map is low-resolution or the avatar crosses props.
    const shadowCanvas = document.createElement("canvas");
    shadowCanvas.width = shadowCanvas.height = 128;
    const shadowContext = shadowCanvas.getContext("2d");
    const gradient = shadowContext.createRadialGradient(64, 64, 5, 64, 64, 62);
    gradient.addColorStop(0, "rgba(0,0,0,0.42)");
    gradient.addColorStop(0.48, "rgba(0,0,0,0.2)");
    gradient.addColorStop(1, "rgba(0,0,0,0)");
    shadowContext.fillStyle = gradient;
    shadowContext.fillRect(0, 0, 128, 128);
    const contactShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(1.2, 0.82),
      new THREE.MeshBasicMaterial({
        map: new THREE.CanvasTexture(shadowCanvas),
        transparent: true,
        depthWrite: false,
        opacity: 0.9,
      }),
    );
    contactShadow.rotation.x = -Math.PI / 2;
    contactShadow.position.set(0, -0.06, 3.2);
    contactShadow.renderOrder = 1;
    scene.add(contactShadow);

    // A restrained moving fill light prevents the plum sweatshirt and face
    // from disappearing into the darker areas of the world.
    const avatarFill = new THREE.PointLight(0xb4e8dc, 4.2, 7.5, 2);
    avatarFill.position.set(0, 2.35, 3.8);
    scene.add(avatarFill);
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
    const stationOccluders = stations.map((station) => station.group);
    const artifactDefinitions = [
      { id: "signal", label: "Signal fragment", x: -5.05, z: 1.05 },
      { id: "blueprint", label: "Builder's blueprint", x: 5.05, z: 1.05 },
      { id: "spark", label: "Community spark", x: -5.0, z: -6.15 },
      { id: "north-star", label: "North star", x: 5.0, z: -6.15 },
      { id: "easter-egg", label: "A note for the curious", x: 0, z: -9.25 },
    ];
    const artifacts = artifactDefinitions.map((item, index) => {
      const group = new THREE.Group();
      group.position.set(item.x, 0.65, item.z);
      const crystal = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.19, 0),
        new THREE.MeshStandardMaterial({ color: index % 2 ? 0x9bb7ff : 0x7dd9c8, emissive: index % 2 ? 0x263c78 : 0x164d43, emissiveIntensity: 1.4, metalness: 0.45, roughness: 0.2 }),
      );
      crystal.castShadow = true;
      group.add(crystal);
      const halo = new THREE.Mesh(new THREE.TorusGeometry(0.31, 0.012, 6, 32), new THREE.MeshBasicMaterial({ color: 0x8de8d1, transparent: true, opacity: 0.8 }));
      halo.rotation.x = Math.PI / 2;
      group.add(halo);
      const light = new THREE.PointLight(0x75dfc4, 3.2, 2.8);
      group.add(light);
      scene.add(group);
      return { ...item, group, crystal, halo, collected: false, index };
    });
    const motePositions = new Float32Array(180 * 3);
    for (let i = 0; i < 180; i += 1) {
      motePositions[i * 3] = (Math.random() - 0.5) * 15;
      motePositions[i * 3 + 1] = 0.35 + Math.random() * 4.8;
      motePositions[i * 3 + 2] = -9 + Math.random() * 14;
    }
    const moteGeometry = new THREE.BufferGeometry();
    moteGeometry.setAttribute("position", new THREE.BufferAttribute(motePositions, 3));
    const motes = new THREE.Points(moteGeometry, new THREE.PointsMaterial({ color: 0x9edbcb, size: 0.035, transparent: true, opacity: 0.48, depthWrite: false }));
    scene.add(motes);
    const cameraRaycaster = new THREE.Raycaster();
    const cameraLookTarget = new THREE.Vector3();
    const cameraDirection = new THREE.Vector3();
    const cameraCandidates = [
      new THREE.Vector3(),
      new THREE.Vector3(),
      new THREE.Vector3(),
      new THREE.Vector3(),
    ];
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
    let arrivalCandidate = "";
    let arrivalDwell = 0;
    let statsClock = 0;
    const visited = new Set();
    const resize = () => {
      const w = el.clientWidth || 1;
      const h = el.clientHeight || 1;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    const keydown = (event) => {
      const tag = event.target?.tagName?.toLowerCase();
      if (["input", "textarea", "select"].includes(tag) || event.target?.isContentEditable) return;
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
    const focusScene = (event) => {
      el.focus({ preventScroll: true });
      if (event.button !== 0) return;
      const rect = renderer.domElement.getBoundingClientRect();
      const pointer = new THREE.Vector2(
        ((event.clientX - rect.left) / rect.width) * 2 - 1,
        -((event.clientY - rect.top) / rect.height) * 2 + 1,
      );
      const raycaster = new THREE.Raycaster();
      raycaster.setFromCamera(pointer, camera);
      const ground = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
      const point = new THREE.Vector3();
      if (raycaster.ray.intersectPlane(ground, point)) {
        let x = THREE.MathUtils.clamp(point.x, -5.1, 5.1);
        let z = THREE.MathUtils.clamp(point.z, -9.5, 4.2);
        // Click-to-walk targets stop just outside station collision volumes.
        for (const station of stations) {
          const dx = x - station.x;
          const dz = z - station.z;
          const distance = Math.hypot(dx, dz);
          if (distance < 1.22) {
            const angle = distance > 0.001 ? Math.atan2(dz, dx) : Math.PI / 2;
            x = station.x + Math.cos(angle) * 1.24;
            z = station.z + Math.sin(angle) * 1.24;
          }
        }
        player.target = {
          x: THREE.MathUtils.clamp(x, -5.1, 5.1),
          z: THREE.MathUtils.clamp(z, -9.5, 4.2),
        };
      }
    };
    el.addEventListener("pointerdown", focusScene);
    window.addEventListener("resize", resize);
    window.addEventListener("keydown", keydown);
    window.addEventListener("keyup", keyup);
    window.addEventListener("blur", blur);
    resize();
    camera.position.set(0, 4.05, 9.85);
    camera.lookAt(0, 1.12, 2.48);
    api.current = { player, keys, stations, visited, avatar, artifacts };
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
      const previousX = player.x;
      const previousZ = player.z;
      if (len > 0) {
        dx /= len;
        dz /= len;
        const nextX = THREE.MathUtils.clamp(player.x + dx * 2.35 * dt, -5.1, 5.1);
        const nextZ = THREE.MathUtils.clamp(player.z + dz * 2.35 * dt, -9.5, 4.2);
        const clear = (x, z) => stations.every((station) =>
          Math.hypot(x - station.x, z - station.z) >= 1.08
        );
        if (clear(nextX, nextZ)) {
          player.x = nextX;
          player.z = nextZ;
        } else {
          // Resolve each axis independently so the avatar can smoothly slide
          // around a plinth instead of becoming trapped against its corner.
          if (clear(nextX, player.z)) player.x = nextX;
          if (clear(player.x, nextZ)) player.z = nextZ;
        }
        player.yaw = Math.atan2(dx, dz);
      }
      player.walking = Math.hypot(player.x - previousX, player.z - previousZ) > 0.008;
      player.speedBlend = THREE.MathUtils.damp(
        player.speedBlend,
        player.walking ? 1 : 0,
        7.5,
        dt,
      );
      player.gait += dt * (5.6 + player.speedBlend * 2.2) * player.speedBlend;
      statsClock += dt;
      if (statsClock > 0.12) { onStats({ x: player.x, z: player.z }); statsClock = 0; }
      artifacts.forEach((artifact) => {
        if (artifact.collected) return;
        artifact.group.position.y = 0.65 + Math.sin(now * 0.0018 + artifact.index) * 0.09;
        artifact.crystal.rotation.y += dt * 0.9;
        artifact.crystal.rotation.x = Math.sin(now * 0.0012 + artifact.index) * 0.18;
        artifact.halo.rotation.z += dt * (artifact.index % 2 ? -0.55 : 0.55);
        const distance = Math.hypot(artifact.x - player.x, artifact.z - player.z);
        artifact.group.scale.setScalar(distance < 1.15 ? 1 + (1.15 - distance) * 0.22 : 1);
        if (distance < 0.62) {
          artifact.collected = true;
          artifact.group.visible = false;
          onCollect({ id: artifact.id, label: artifact.label });
        }
      });
      motes.rotation.y = Math.sin(now * 0.00012) * 0.035;
      avatar.position.set(player.x, 0, player.z);
      contactShadow.position.set(player.x, -0.06, player.z);
      contactShadow.material.opacity = 0.78 + player.speedBlend * 0.12;
      avatarFill.position.set(player.x - 1.1, 2.45, player.z + 1.8);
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
      cameraLookTarget.set(player.x * 0.28, 1.12, player.z - 0.72);
      cameraCandidates[0].set(player.x * 0.34, 4.05, player.z + 6.65);
      cameraCandidates[1].set(player.x + 4.8, 5.15, player.z + 4.4);
      cameraCandidates[2].set(player.x - 4.8, 5.15, player.z + 4.4);
      cameraCandidates[3].set(player.x, 8.2, player.z + 1.8);

      // The follow camera tests several safe shoulders. When a destination
      // display sits between the camera and the avatar, it moves to a clear
      // angle rather than letting the character vanish behind the prop.
      let cameraGoal = cameraCandidates[0];
      let cameraOccluded = false;
      for (let index = 0; index < cameraCandidates.length; index += 1) {
        const candidate = cameraCandidates[index];
        cameraDirection.copy(candidate).sub(cameraLookTarget);
        const distance = cameraDirection.length();
        cameraRaycaster.set(cameraLookTarget, cameraDirection.normalize());
        const obstruction = cameraRaycaster
          .intersectObjects(stationOccluders, true)
          .find((hit) => hit.distance < distance - 0.55);
        if (!obstruction) {
          cameraGoal = candidate;
          cameraOccluded = index !== 0;
          break;
        }
        cameraOccluded = true;
      }
      camera.position.lerp(
        cameraGoal,
        1 - Math.exp(-dt * (cameraOccluded ? 5.8 : 2.7)),
      );
      camera.lookAt(cameraLookTarget);
      let nearest = null;
      let nearestDist = 999;
      stations.forEach((station) => {
        station.ring.rotation.z += dt * 0.22;
        const discovered = visited.has(station.id);
        station.ring.material.opacity = discovered
          ? 0.98
          : 0.48 + (Math.sin(now * 0.002 + station.index) + 1) * 0.12;
        station.marker.intensity = discovered
          ? 13
          : 7.5 + (Math.sin(now * 0.0018 + station.index) + 1) * 1.1;
        const d = Math.hypot(station.x - player.x, station.z - player.z);
        if (d < nearestDist) {
          nearestDist = d;
          nearest = station;
        }
      });
      const nextNear = nearestDist < 1.72 ? nearest.id : "";
      if (nextNear === arrivalCandidate) arrivalDwell += dt;
      else {
        arrivalCandidate = nextNear;
        arrivalDwell = 0;
      }
      // Reveal destination data only after the player has actually reached
      // and settled near the station. The wider exit radius prevents flicker.
      const shouldShow = activeNear
        ? nearestDist < 2.05 && nearest?.id === activeNear
        : !!nextNear && arrivalDwell > 0.24;
      if (shouldShow && nearest?.id !== activeNear) {
        activeNear = nearest.id;
        onNear(nearest);
      } else if (!shouldShow && activeNear) {
        activeNear = "";
        onNear(null);
      }
      if (keys.has("e") && activeNear && nearest?.id === activeNear && nearestDist < 2.05) {
        keys.delete("e");
        onInteract(nearest);
      }
      if (nearest && nearestDist < 1.72 && !visited.has(nearest.id)) {
        visited.add(nearest.id);
        onVisited([...visited]);
      }
      route.material.opacity = 0.52 + (Math.sin(now * 0.0014) + 1) * 0.11;
      renderer.render(scene, camera);
    };
    animate(performance.now());
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointerdown", focusScene);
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
  }, [onNear, onVisited, onInteract, onStats, onCollect]);
  useEffect(() => {
    if (!api.current || !moveTarget) return;
    api.current.player.target = {
      x: THREE.MathUtils.clamp(api.current.player.x + moveTarget.x, -5.1, 5.1),
      z: THREE.MathUtils.clamp(api.current.player.z + moveTarget.z, -9.5, 4.2),
    };
  }, [moveTarget]);
  useEffect(() => {
    if (!api.current || !resetToken) return;
    api.current.player.x = 0;
    api.current.player.z = 3.2;
    api.current.player.target = null;
    api.current.player.yaw = 0;
    api.current.avatar.rotation.y = 0;
    api.current.visited.clear();
    api.current.artifacts.forEach((artifact) => { artifact.collected = false; artifact.group.visible = true; });
  }, [resetToken]);
  return (
    <div
      className="walk-scene"
      ref={host}
      aria-label="Playable Three.js portfolio walkthrough. Move the character with WASD or arrow keys."
    />
  );
}
