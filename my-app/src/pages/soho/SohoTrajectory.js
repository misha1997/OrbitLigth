import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader";

const SOHO_EPOCHS = [
  {
    year: "1995",
    dateUk: "2 грудня 1995",
    dateEn: "2 Dec 1995",
    titleUk: "Старт та введення на відлітну траєкторію",
    titleEn: "Atlas IIAS Launch & Trans-L1 Injection",
    bodyUk: "Ракета-носій Atlas IIAS-Centaur з мису Канаверал вивела SOHO на пряму траєкторію переходу до точки Лагранжа L1.",
    bodyEn: "Atlas IIAS-Centaur lifted off from CCAFS SLC-36B, injecting SOHO into a direct transfer orbit to Sun-Earth L1.",
    speedUk: "10.7 км/с (C3 = 1.8 км²/с²)",
    speedEn: "10.7 km/s (C3 = 1.8 km²/s²)",
    distUk: "0.00 млн км",
    distEn: "0.00M km",
  },
  {
    year: "1996",
    dateUk: "14 лютого 1996",
    dateEn: "14 Feb 1996",
    titleUk: "Вихід на гало-орбіту L1 та First Light",
    titleEn: "Sun-Earth L1 Halo Insertion & First Light",
    bodyUk: "Апарат успішно виконав гальмівний маневр ΔV і вийшов на 6-місячну гало-орбіту розмахом 666 672 км навколо точки L1.",
    bodyEn: "SOHO performed its ΔV insertion burn, establishing a 178-day Class 1 halo orbit spanning 666,672 km across L1.",
    speedUk: "1.02 км/с на орбіті",
    speedEn: "1.02 km/s orbital speed",
    distUk: "1.50 млн км до Землі",
    distEn: "1.50M km to Earth",
  },
  {
    year: "1998",
    dateUk: "Серпень — жовтень 1998",
    dateEn: "Aug — Oct 1998",
    titleUk: "Радарний порятунок з Аресібо та розморожування",
    titleEn: "Arecibo Radar Lock & Frozen Fuel Thawing",
    bodyUk: "Після аварійної розкрутки радар Аресібо зафіксував відлуння зонда. Інженери розморозили гідразин і повернули апарат до життя.",
    bodyEn: "After an attitude software spin, Arecibo radar tracked SOHO's echo. Teams thawed frozen hydrazine and restored all 12 instruments.",
    speedUk: "Розкрутка: 1 об/хв → 0",
    speedEn: "Tumble: 1 rpm → 0 nominal",
    distUk: "1.52 млн км (Утримано L1)",
    distEn: "1.52M km (Kept in L1)",
  },
  {
    year: "2003",
    dateUk: "Жовтень — листопад 2003",
    dateEn: "October — November 2003",
    titleUk: "Геловінські сонячні бурі (~X45)",
    titleEn: "The Historic Halloween Solar Storms (~X45)",
    bodyUk: "Активна область 10486 згенерувала спалах ~X45 і корональний викид маси зі швидкістю 2700 км/с. SOHO витримав протонний шквал.",
    bodyEn: "Active region 10486 unleashed a monster ~X45 flare and 2,700 km/s CME blast. SOHO weathered the extreme proton radiation blizzard.",
    speedUk: "Ударний фронт: 2700+ км/с",
    speedEn: "CME Blast: 2,700+ km/s",
    distUk: "Транзит до Землі: 19 год",
    distEn: "Earth Transit: 19 hours",
  },
  {
    year: "2024",
    dateUk: "25 березня 2024",
    dateEn: "25 Mar 2024",
    titleUk: "Ювілейна 5000-на навколосонячна комета",
    titleEn: "5,000th Comet Discovery Milestone",
    bodyUk: "Астроном-аматор Ханьчі Тан відкрив 5000-ну навколосонячну комету на знімках LASCO C3 за цивільним проєктом NASA Sungrazer.",
    bodyEn: "Amateur astronomer Hanchi Tan identified SOHO's 5,000th sungrazer in LASCO C3 frames via the NASA Sungrazer Project.",
    speedUk: "Перигелій комети: >600 км/с",
    speedEn: "Comet perihelion: >600 km/s",
    distUk: ">50% усіх комет в історії",
    distEn: ">50% of all history comets",
  },
  {
    year: "2025–2026+",
    dateUk: "2025–2026+",
    dateEn: "2025–2026+",
    titleUk: "30 років на варті максимуму 25-го циклу",
    titleEn: "30 Years in Service & Solar Cycle 25 Peak",
    bodyUk: "SOHO зустрічає 30-річний ювілей безперервної служби, цілодобово попереджаючи Землю про спалахи синхронно з SDO та Parker Solar Probe.",
    bodyEn: "SOHO marks 30 continuous years on station, guarding Earth from space weather in synergy with NASA's SDO and Parker Solar Probe.",
    speedUk: "Орбітальна швидкість: 1.02 км/с",
    speedEn: "Orbit Velocity: 1.02 km/s",
    distUk: "1.50 млн км · Затримка 5.0 с",
    distEn: "1.50M km · Delay: 5.0 s",
  },
];

export default function SohoTrajectory({ isUk }) {
  const mountRef = useRef(null);
  const [activeEpoch, setActiveEpoch] = useState(5);
  const [viewMode, setViewMode] = useState("halo"); // "halo", "earth_view", "ecliptic"
  const [isPlaying, setIsPlaying] = useState(true);
  const [simSpeed, setSimSpeed] = useState(1);

  const isPlayingRef = useRef(isPlaying);
  isPlayingRef.current = isPlaying;
  const simSpeedRef = useRef(simSpeed);
  simSpeedRef.current = simSpeed;

  const updateCameraFnRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 520;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x05060c, 0.0005);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 3000);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.minDistance = 0.8;
    controls.maxDistance = 500;

    const textureLoader = new THREE.TextureLoader();

    // --- CELESTIAL MECHANICS COORDINATES (Rotating Synodic Frame) ---
    // Origin (0, 0, 0) is Sun-Earth Lagrange Point 1 (L1)
    // Earth is at (+28, 0, 0) along +X (representing 1.496M km)
    // Sun is at (-65, 0, 0) along -X (~149.6M km heliocentric reference)
    // Z is in-ecliptic transverse axis (horizontal span)
    // Y is out-of-ecliptic vertical axis
    const l1Pos = new THREE.Vector3(0, 0, 0);
    const earthPos = new THREE.Vector3(28, 0, 0);
    const sunPos = new THREE.Vector3(-65, 0, 0);

    // Deep Space Starfield
    const starCount = 2200;
    const starGeo = new THREE.BufferGeometry();
    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 1200;
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 1200;
      starPositions[i * 3 + 2] = (Math.random() - 0.5) * 1200;
      const shade = 0.6 + Math.random() * 0.4;
      starColors[i * 3] = shade;
      starColors[i * 3 + 1] = shade * (0.92 + Math.random() * 0.08);
      starColors[i * 3 + 2] = shade;
    }
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    starGeo.setAttribute("color", new THREE.BufferAttribute(starColors, 3));
    const starMat = new THREE.PointsMaterial({ size: 1.3, vertexColors: true, transparent: true, opacity: 0.85 });
    scene.add(new THREE.Points(starGeo, starMat));

    // ==========================================
    // 1. TEXTURED REALISTIC SUN
    // ==========================================
    const sunGroup = new THREE.Group();
    sunGroup.position.copy(sunPos);
    scene.add(sunGroup);

    const sunTexture = textureLoader.load("/textures/sun.jpg");
    sunTexture.colorSpace = THREE.SRGBColorSpace;

    const sunGeo = new THREE.SphereGeometry(8.5, 64, 64);
    const sunMat = new THREE.MeshBasicMaterial({
      map: sunTexture,
    });
    const sunMesh = new THREE.Mesh(sunGeo, sunMat);
    sunGroup.add(sunMesh);

    // Dynamic solar corona glow shells
    const coronaGeo = new THREE.SphereGeometry(12.5, 32, 32);
    const coronaMat = new THREE.MeshBasicMaterial({
      color: 0xffaa00,
      transparent: true,
      opacity: 0.22,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
    });
    const coronaMesh = new THREE.Mesh(coronaGeo, coronaMat);
    sunGroup.add(coronaMesh);

    const outerGlowGeo = new THREE.SphereGeometry(17.0, 32, 32);
    const outerGlowMat = new THREE.MeshBasicMaterial({
      color: 0xff8a00,
      transparent: true,
      opacity: 0.1,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
    });
    const outerGlow = new THREE.Mesh(outerGlowGeo, outerGlowMat);
    sunGroup.add(outerGlow);

    // ==========================================
    // 2. TEXTURED REALISTIC PLANET EARTH & MOON
    // ==========================================
    const earthGroup = new THREE.Group();
    earthGroup.position.copy(earthPos);
    scene.add(earthGroup);

    // Earth high-resolution surface (Bright, vivid, luminous)
    const earthTexture = textureLoader.load("/textures/earth.jpg");
    earthTexture.colorSpace = THREE.SRGBColorSpace;
    const earthCloudsTexture = textureLoader.load("/textures/earth_clouds.jpg");
    earthCloudsTexture.colorSpace = THREE.SRGBColorSpace;

    const earthGeo = new THREE.SphereGeometry(2.1, 64, 64);
    const earthMat = new THREE.MeshStandardMaterial({
      map: earthTexture,
      roughness: 0.35,
      metalness: 0.05,
      emissive: new THREE.Color(0x1d4ed8),
      emissiveIntensity: 0.32,
    });
    const earthMesh = new THREE.Mesh(earthGeo, earthMat);
    earthGroup.add(earthMesh);

    // Swirling bright clouds shell
    const cloudGeo = new THREE.SphereGeometry(2.15, 64, 64);
    const cloudMat = new THREE.MeshStandardMaterial({
      map: earthCloudsTexture,
      transparent: true,
      opacity: 0.58,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const cloudMesh = new THREE.Mesh(cloudGeo, cloudMat);
    earthGroup.add(cloudMesh);

    // Atmospheric Rayleigh scattering halo
    const atmoGeo = new THREE.SphereGeometry(2.4, 48, 48);
    const atmoMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.4,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
    });
    earthGroup.add(new THREE.Mesh(atmoGeo, atmoMat));

    // Realistic bright textured Moon
    const moonTexture = textureLoader.load("/textures/moons/moon.jpg");
    moonTexture.colorSpace = THREE.SRGBColorSpace;

    const moonGroup = new THREE.Group();
    earthGroup.add(moonGroup);
    const moonGeo = new THREE.SphereGeometry(0.72, 32, 32);
    const moonMat = new THREE.MeshStandardMaterial({
      map: moonTexture,
      roughness: 0.5,
      emissive: new THREE.Color(0x64748b),
      emissiveIntensity: 0.38,
    });
    const moonMesh = new THREE.Mesh(moonGeo, moonMat);
    moonMesh.position.set(3.6, 0, 0);
    moonGroup.add(moonMesh);

    const moonOrbitGeo = new THREE.BufferGeometry().setFromPoints(
      new THREE.EllipseCurve(0, 0, 3.6, 3.6, 0, Math.PI * 2).getPoints(64).map((p) => new THREE.Vector3(p.x, 0, p.y))
    );
    const moonOrbitLine = new THREE.Line(moonOrbitGeo, new THREE.LineBasicMaterial({ color: 0x64748b, transparent: true, opacity: 0.5 }));
    earthGroup.add(moonOrbitLine);

    // 3. SUN-EARTH INTERPLANETARY BASELINE
    const baselinePoints = [sunPos.clone(), earthPos.clone()];
    const baselineGeo = new THREE.BufferGeometry().setFromPoints(baselinePoints);
    const baselineLine = new THREE.Line(
      baselineGeo,
      new THREE.LineDashedMaterial({ color: 0x4a5568, dashSize: 2, gapSize: 1.5 })
    );
    baselineLine.computeLineDistances();
    scene.add(baselineLine);

    // ==========================================
    // 4. L1 LAGRANGE SADDLE EQUILIBRIUM POINT
    // ==========================================
    const l1Group = new THREE.Group();
    l1Group.position.copy(l1Pos);
    scene.add(l1Group);

    // Subtle center marker ring
    const saddleRingGeo = new THREE.RingGeometry(0.6, 0.75, 32);
    const saddleRingMat = new THREE.MeshBasicMaterial({ color: 0xfcd34d, side: THREE.DoubleSide, transparent: true, opacity: 0.45 });
    const saddleRing = new THREE.Mesh(saddleRingGeo, saddleRingMat);
    saddleRing.rotation.y = Math.PI / 2;
    l1Group.add(saddleRing);

    // ==========================================
    // 5. SOLAR RADIO EXCLUSION ZONE (3.8° Cone from Earth to L1)
    // ==========================================
    // Deep Space Network dish antennas cannot point within 3.8° of the blinding solar disk.
    // At L1 distance D = 28 units from Earth, the exclusion disc radius is R = 1.15 units.
    const exclusionRadius = 1.15;
    const coneH = 28.0;

    // Glowing ethereal exclusion beam with AdditiveBlending (never dark brown!)
    const coneGeo = new THREE.ConeGeometry(exclusionRadius, coneH, 32, 1, true);
    const coneMat = new THREE.MeshBasicMaterial({
      color: 0xffaa00,
      transparent: true,
      opacity: 0.04,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const exclusionCone = new THREE.Mesh(coneGeo, coneMat);
    exclusionCone.rotation.z = -Math.PI / 2;
    exclusionCone.position.set(coneH / 2, 0, 0); // Apex at Earth (+28), base at L1 (0)
    scene.add(exclusionCone);

    // Glowing exclusion circular disk at L1 in the Y-Z plane
    const discGeo = new THREE.CircleGeometry(exclusionRadius, 48);
    const discMat = new THREE.MeshBasicMaterial({
      color: 0xffaa00,
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const exclusionDisc = new THREE.Mesh(discGeo, discMat);
    exclusionDisc.rotation.y = Math.PI / 2;
    l1Group.add(exclusionDisc);

    // Exclusion zone warning perimeter ring at L1
    const ringBorderGeo = new THREE.RingGeometry(exclusionRadius - 0.04, exclusionRadius + 0.03, 48);
    const ringBorderMat = new THREE.MeshBasicMaterial({ color: 0xffaa00, side: THREE.DoubleSide, transparent: true, opacity: 0.95 });
    const ringBorder = new THREE.Mesh(ringBorderGeo, ringBorderMat);
    ringBorder.rotation.y = Math.PI / 2;
    l1Group.add(ringBorder);

    // ==========================================
    // 6. SCIENTIFICALLY ACCURATE CR3BP RICHARDSON 3RD-ORDER HALO ORBIT
    // ==========================================
    // Analytical solution parameters for SOHO Class 1 Northern Halo Orbit:
    // In the CR3BP synodic frame:
    // Ay ~ 666,672 km (in-ecliptic horizontal semi-major span) -> scaled to Z = 7.6
    // Ax ~ 206,448 km (Sun-Earth axial amplitude) -> scaled to X = 2.35
    // Az ~ 120,000 km (out-of-ecliptic vertical semi-minor amplitude) -> scaled to Y = 1.65
    // Non-linear 2nd order harmonics give the authentic 3D saddle curve:
    const Ax = 2.35;
    const Ay = 7.6;  // in-ecliptic transverse width (Z)
    const Az = 1.65; // out-of-ecliptic vertical height (Y)

    const calcHaloPos = (tau) => {
      // Richardson non-linear series expansion (first two Fourier harmonics):
      const x = -Ax * Math.cos(tau) + 0.38 * Math.cos(2 * tau);
      const z = Ay * Math.sin(tau) - 0.20 * Math.sin(2 * tau);
      const y = Az * Math.cos(tau) + 0.15 * Math.cos(2 * tau);
      return new THREE.Vector3(x, y, z);
    };

    const haloPoints = [];
    const segments = 180;
    for (let i = 0; i <= segments; i++) {
      const tau = (i / segments) * Math.PI * 2;
      haloPoints.push(calcHaloPos(tau));
    }
    const haloGeo = new THREE.BufferGeometry().setFromPoints(haloPoints);
    const haloMat = new THREE.LineBasicMaterial({ color: 0xfcd34d, linewidth: 2 });
    const haloLine = new THREE.Line(haloGeo, haloMat);
    scene.add(haloLine);

    // ==========================================
    // 7. COLORED REALISTIC SOHO SPACECRAFT MODEL
    // ==========================================
    const sohoGroup = new THREE.Group();
    scene.add(sohoGroup);

    const sohoModelContainer = new THREE.Group();
    sohoGroup.add(sohoModelContainer);

    // Highly detailed, proportion-accurate fallback spacecraft while GLTF loads
    // Target wingspan: 1.15 units (proportional to halo orbit semi-major axis Ay = 7.6)
    const createProceduralSoho = () => {
      const g = new THREE.Group();

      // Gold MLI foil payload module (Sun-facing side, -X)
      const busGeo = new THREE.BoxGeometry(0.30, 0.28, 0.28);
      const busMat = new THREE.MeshStandardMaterial({
        color: 0xffd700,
        roughness: 0.25,
        metalness: 0.8,
        emissive: new THREE.Color(0xb45309),
        emissiveIntensity: 0.35,
      });
      const busMesh = new THREE.Mesh(busGeo, busMat);
      busMesh.position.set(-0.06, 0.04, 0);
      g.add(busMesh);

      // Service module (Earth-facing side, +X)
      const baseGeo = new THREE.CylinderGeometry(0.13, 0.14, 0.14, 8);
      const baseMat = new THREE.MeshStandardMaterial({
        color: 0x64748b,
        roughness: 0.35,
        metalness: 0.65,
        emissive: new THREE.Color(0x1e293b),
        emissiveIntensity: 0.25,
      });
      const baseMesh = new THREE.Mesh(baseGeo, baseMat);
      baseMesh.rotation.z = Math.PI / 2;
      baseMesh.position.set(0.12, 0, 0);
      g.add(baseMesh);

      // High Gain Antenna (HGA) dish pointing directly at Earth (+X)
      const dishGeo = new THREE.CylinderGeometry(0.11, 0.02, 0.04, 24);
      const dishMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.25,
        metalness: 0.2,
        emissive: new THREE.Color(0xe2e8f0),
        emissiveIntensity: 0.45,
      });
      const dishMesh = new THREE.Mesh(dishGeo, dishMat);
      dishMesh.rotation.z = -Math.PI / 2;
      dishMesh.position.set(0.22, -0.04, 0);
      g.add(dishMesh);

      // Feed horn boom on antenna
      const feedGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.06, 8);
      const feedMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.8 });
      const feedMesh = new THREE.Mesh(feedGeo, feedMat);
      feedMesh.rotation.z = -Math.PI / 2;
      feedMesh.position.set(0.25, -0.04, 0);
      g.add(feedMesh);

      // Instrument telescope apertures on front deck pointing at Sun (-X)
      // 1. LASCO Coronagraph
      const lascoGeo = new THREE.CylinderGeometry(0.035, 0.042, 0.10, 16);
      const lascoMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.3 });
      const lascoMesh = new THREE.Mesh(lascoGeo, lascoMat);
      lascoMesh.rotation.z = Math.PI / 2;
      lascoMesh.position.set(-0.24, 0.09, 0.05);
      g.add(lascoMesh);

      // 2. EIT Extreme UV Imaging Telescope
      const eitGeo = new THREE.CylinderGeometry(0.026, 0.028, 0.08, 16);
      const eitMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.4 });
      const eitMesh = new THREE.Mesh(eitGeo, eitMat);
      eitMesh.rotation.z = Math.PI / 2;
      eitMesh.position.set(-0.23, 0.03, -0.05);
      g.add(eitMesh);

      // Symmetrical twin photovoltaic solar wings extending along transverse Z (total span: 1.15 units)
      const panelWingGeo = new THREE.BoxGeometry(0.015, 0.16, 0.42);
      const panelMat = new THREE.MeshStandardMaterial({
        color: 0x2563eb,
        roughness: 0.2,
        metalness: 0.7,
        emissive: new THREE.Color(0x1d4ed8),
        emissiveIntensity: 0.45,
      });

      // Positive Z wing
      const wingPos = new THREE.Mesh(panelWingGeo, panelMat);
      wingPos.position.set(0, -0.02, 0.36);
      g.add(wingPos);

      // Negative Z wing
      const wingNeg = new THREE.Mesh(panelWingGeo, panelMat);
      wingNeg.position.set(0, -0.02, -0.36);
      g.add(wingNeg);

      // Solar wing attachment trusses
      const trussGeo = new THREE.CylinderGeometry(0.01, 0.01, 0.16, 8);
      const trussMat = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.8 });
      const truss1 = new THREE.Mesh(trussGeo, trussMat);
      truss1.rotation.x = Math.PI / 2;
      truss1.position.set(0, -0.02, 0.18);
      g.add(truss1);
      const truss2 = new THREE.Mesh(trussGeo, trussMat);
      truss2.rotation.x = Math.PI / 2;
      truss2.position.set(0, -0.02, -0.18);
      g.add(truss2);

      return g;
    };

    sohoModelContainer.add(createProceduralSoho());

    // Load authentic high-resolution ESA/NASA SOHO 3D Model with DRACOLoader
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath("/draco/");
    const gltfLoader = new GLTFLoader();
    gltfLoader.setDRACOLoader(dracoLoader);

    gltfLoader.load(
      "/soho/models/soho.glb",
      (gltf) => {
        const rawModel = gltf.scene;

        // Accurate bounding box computation and centering
        const box = new THREE.Box3().setFromObject(rawModel);
        const center = new THREE.Vector3();
        box.getCenter(center);
        const size = new THREE.Vector3();
        box.getSize(size);

        // Center mesh around geometry center
        rawModel.position.set(-center.x, -center.y, -center.z);

        const centeredWrapper = new THREE.Group();
        centeredWrapper.add(rawModel);

        // Authentic scale: SOHO wingspan ~1.15 units on the halo orbit
        const maxDim = Math.max(size.x, size.y, size.z) || 43.26;
        const targetScale = 1.15 / maxDim;
        centeredWrapper.scale.setScalar(targetScale);

        // Spacecraft flight attitude:
        // +Z in soho.glb is Sun-facing instrument payload -> rotate to face -X (Sun)
        // -Z in soho.glb is Earth-facing HGA dish -> points towards +X (Earth)
        // +/-X in soho.glb are the solar wings -> align with transverse Z in the ecliptic
        centeredWrapper.rotation.set(0, -Math.PI / 2, 0);

        // Enhance materials so gold MLI foils, blue solar arrays and antenna shine crisply
        rawModel.traverse((child) => {
          if (child.isMesh && child.material) {
            child.castShadow = true;
            child.receiveShadow = true;
            const mats = Array.isArray(child.material) ? child.material : [child.material];
            mats.forEach((m) => {
              m.roughness = 0.32;
              m.metalness = Math.min(m.metalness || 0.4, 0.7);
              if (m.color) {
                m.emissive = m.color.clone();
                m.emissiveIntensity = 0.3;
              }
            });
          }
        });

        sohoModelContainer.clear();
        sohoModelContainer.add(centeredWrapper);
      },
      undefined,
      (err) => {
        console.warn("Using procedural SOHO model fallback:", err);
      }
    );

    // 8. DYNAMIC RADIO TELEMETRY BEAM (SOHO to Earth)
    const beamGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]);
    const beamMat = new THREE.LineDashedMaterial({
      color: 0x38bdf8,
      dashSize: 1.0,
      gapSize: 0.6,
      transparent: true,
      opacity: 0.85,
    });
    const telemetryBeam = new THREE.Line(beamGeo, beamMat);
    scene.add(telemetryBeam);

    // 9. HIGH-BRIGHTNESS SPACE LIGHTING (Earth, Moon, and SOHO clearly illuminated)
    // Primary solar directional sunlight
    const sunDirLight = new THREE.DirectionalLight(0xfffaed, 3.4);
    sunDirLight.position.set(-65, 4, 0);
    scene.add(sunDirLight);

    // Close Sun point light
    const sunLight = new THREE.PointLight(0xfff5e6, 2.5, 400);
    sunLight.position.copy(sunPos);
    scene.add(sunLight);

    // Clean white ambient light (eliminates all pitch-black shadows)
    const ambientLight = new THREE.AmbientLight(0xffffff, 2.2);
    scene.add(ambientLight);

    // Camera-side key light (illuminates Earth, Moon, and SOHO on the viewer-facing side)
    const cameraFillLight = new THREE.DirectionalLight(0xe0f2fe, 1.8);
    cameraFillLight.position.set(30, 20, 20);
    scene.add(cameraFillLight);

    // Back fill light to give edge rim definition
    const backFillLight = new THREE.DirectionalLight(0xfef3c7, 1.2);
    backFillLight.position.set(-20, -15, -20);
    scene.add(backFillLight);

    // Camera view modes
    const applyCameraView = (mode) => {
      if (mode === "halo") {
        // Perspective centered on L1, showing the 3D saddle Halo orbit
        camera.position.set(16, 8, 16);
        controls.target.set(0, 0, 0);
      } else if (mode === "earth_view") {
        // Perspective directly from Earth looking down the Sun-Earth axis towards the Sun!
        camera.position.set(28.2, 0.35, 0);
        controls.target.set(-65, 0, 0);
      } else if (mode === "ecliptic") {
        // Panoramic top-down view of the entire Sun-L1-Earth system
        camera.position.set(-15, 60, 55);
        controls.target.set(-15, 0, 0);
      }
      controls.update();
    };

    updateCameraFnRef.current = applyCameraView;
    applyCameraView(viewMode);

    let animationId;
    let clock = new THREE.Clock();

    const animate = () => {
      animationId = requestAnimationFrame(animate);

      const delta = clock.getDelta();
      const elapsed = clock.getElapsedTime() * (isPlayingRef.current ? simSpeedRef.current : 0);

      // Rotate Sun and pulse corona
      sunMesh.rotation.y += delta * 0.08;
      const pulse = 1 + Math.sin(clock.getElapsedTime() * 2) * 0.02;
      coronaMesh.scale.set(pulse, pulse, pulse);
      outerGlow.scale.set(pulse * 1.02, pulse * 1.02, pulse * 1.02);

      // Rotate Earth & Clouds
      earthMesh.rotation.y += delta * 0.18;
      cloudMesh.rotation.y += delta * 0.22;

      // Orbit Moon around Earth
      moonGroup.rotation.y = elapsed * 1.5;

      // Scientific SOHO motion along the CR3BP Richardson Halo Orbit
      const tau = elapsed * 0.35;
      const currentPos = calcHaloPos(tau);
      sohoGroup.position.copy(currentPos);

      // SOHO attitude: instruments face Sun (-X), HGA antenna faces Earth (+X)
      sohoGroup.rotation.y = Math.sin(tau) * 0.03;

      // Update telemetry radio beam endpoints (SOHO to Earth)
      const beamPositions = new Float32Array([
        sohoGroup.position.x, sohoGroup.position.y, sohoGroup.position.z,
        earthPos.x, earthPos.y, earthPos.z
      ]);
      beamGeo.setAttribute("position", new THREE.BufferAttribute(beamPositions, 3));
      telemetryBeam.computeLineDistances();
      beamMat.dashSize = 0.9 + Math.sin(clock.getElapsedTime() * 6) * 0.2;

      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationId);
      renderer.dispose();
      if (dracoLoader) {
        dracoLoader.dispose();
      }
      if (container) container.innerHTML = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Update camera without recreating WebGL canvas
  useEffect(() => {
    if (updateCameraFnRef.current) {
      updateCameraFnRef.current(viewMode);
    }
  }, [viewMode]);

  const curr = SOHO_EPOCHS[activeEpoch] || SOHO_EPOCHS[5];

  return (
    <div className="soho-glass-panel" style={{ padding: 0, overflow: "hidden" }}>
      {/* HUD Header Toolbar */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "16px 22px",
          borderBottom: "1px solid var(--border)",
          flexWrap: "wrap",
          gap: 12,
          background: "rgba(10, 8, 18, 0.75)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span className="psp-dot pulse gold" />
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, fontWeight: 700, letterSpacing: "0.12em", color: "var(--soho-accent, #FCD34D)" }}>
            {isUk ? "РЕАЛІСТИЧНА 3D-МЕХАНІКА ГАЛО-ОРБІТИ L1" : "REALISTIC 3D SUN-EARTH L1 HALO MECHANICS"}
          </span>
        </div>

        {/* Camera Views & Playback Presets */}
        <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
          <button
            type="button"
            className={`psp-preset-btn ${viewMode === "halo" ? "active" : ""}`}
            style={{
              padding: "5px 12px",
              fontSize: 11,
              borderColor: viewMode === "halo" ? "var(--soho-accent, #FCD34D)" : undefined,
              color: viewMode === "halo" ? "var(--soho-accent, #FCD34D)" : undefined,
            }}
            onClick={() => setViewMode("halo")}
          >
            {isUk ? "Гало L1 (3D Фокус)" : "L1 Halo 3D"}
          </button>
          <button
            type="button"
            className={`psp-preset-btn ${viewMode === "earth_view" ? "active" : ""}`}
            style={{
              padding: "5px 12px",
              fontSize: 11,
              borderColor: viewMode === "earth_view" ? "var(--soho-accent, #FCD34D)" : undefined,
              color: viewMode === "earth_view" ? "var(--soho-accent, #FCD34D)" : undefined,
            }}
            onClick={() => setViewMode("earth_view")}
          >
            {isUk ? "Погляд з Землі (Радіо-зона)" : "Earth View (Radio Zone)"}
          </button>
          <button
            type="button"
            className={`psp-preset-btn ${viewMode === "ecliptic" ? "active" : ""}`}
            style={{
              padding: "5px 12px",
              fontSize: 11,
              borderColor: viewMode === "ecliptic" ? "var(--soho-accent, #FCD34D)" : undefined,
              color: viewMode === "ecliptic" ? "var(--soho-accent, #FCD34D)" : undefined,
            }}
            onClick={() => setViewMode("ecliptic")}
          >
            {isUk ? "Екліптика Сонце-Земля" : "Sun-Earth Ecliptic"}
          </button>

          <button
            type="button"
            className="psp-preset-btn"
            style={{ padding: "5px 10px", fontSize: 11 }}
            onClick={() => setIsPlaying(!isPlaying)}
            title={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? "⏸" : "▶"}
          </button>

          <button
            type="button"
            className="psp-preset-btn"
            style={{ padding: "5px 10px", fontSize: 11 }}
            onClick={() => setSimSpeed(simSpeed === 1 ? 2.5 : 1)}
            title="Toggle simulation speed"
          >
            {simSpeed}×
          </button>
        </div>
      </div>

      {/* 3D Canvas Stage */}
      <div style={{ position: "relative", width: "100%", height: 490, background: "#04030a" }}>
        <div ref={mountRef} style={{ width: "100%", height: "100%" }} />

        {/* Real-time Astrodynamics Telemetry HUD (Overlaid on top-left of canvas) */}
        <div
          style={{
            position: "absolute",
            top: 14,
            left: 14,
            background: "rgba(10, 8, 18, 0.88)",
            backdropFilter: "blur(10px)",
            border: "1px solid var(--border)",
            borderRadius: 12,
            padding: "10px 14px",
            fontSize: 10.5,
            fontFamily: "var(--font-mono)",
            display: "flex",
            flexDirection: "column",
            gap: 5,
            maxWidth: 275,
            pointerEvents: "none",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", color: "var(--soho-accent, #FCD34D)", fontWeight: 700, borderBottom: "1px solid rgba(255,255,255,0.08)", paddingBottom: 4 }}>
            <span>{isUk ? "ТЕЛЕМЕТРІЯ ТОЧКИ L1" : "L1 ASTRODYNAMICS"}</span>
            <span>SOHO // CR3BP</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={{ color: "var(--text-dim)" }}>{isUk ? "Дистанція до Землі:" : "Distance to Earth:"}</span>
            <strong style={{ color: "#fff" }}>1,496,500 km (0.010 AU)</strong>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={{ color: "var(--text-dim)" }}>{isUk ? "Дистанція до Сонця:" : "Distance to Sun:"}</span>
            <strong style={{ color: "var(--gold)" }}>148,100,000 km (0.990 AU)</strong>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={{ color: "var(--text-dim)" }}>{isUk ? "Орбітальна швидкість:" : "Orbital Speed:"}</span>
            <strong style={{ color: "var(--teal)" }}>1.02 km/s (3,672 km/h)</strong>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={{ color: "var(--text-dim)" }}>{isUk ? "Період гало-орбіти:" : "Halo Period:"}</span>
            <strong style={{ color: "#fff" }}>178 діб (~6 міс)</strong>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={{ color: "var(--text-dim)" }}>{isUk ? "Затримка сигналу:" : "Light Travel Time:"}</span>
            <strong style={{ color: "var(--soho-accent, #FCD34D)" }}>4.99 сек (DSN L1)</strong>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 4 }}>
            <span style={{ color: "var(--text-dim)" }}>{isUk ? "Конус радіозавад Сонця:" : "Radio Exclusion Cone:"}</span>
            <strong style={{ color: "var(--soho-solar, #FF8A00)" }}>+3.8° (Поза зоною завад)</strong>
          </div>
        </div>

        {/* OrbitControls navigation hint */}
        <div
          style={{
            position: "absolute",
            bottom: 12,
            right: 14,
            fontSize: 10,
            fontFamily: "var(--font-mono)",
            color: "var(--text-dim)",
            background: "rgba(0, 0, 0, 0.7)",
            padding: "4px 10px",
            borderRadius: 6,
            pointerEvents: "none",
          }}
        >
          {isUk
            ? "🖱️ Ліва кнопка: 360° обертання • Коліщатко: Zoom • Права кнопка: панорама"
            : "🖱️ Left Click: 360° Orbit • Scroll: Zoom • Right Click: Pan"}
        </div>
      </div>

      {/* Epoch Scrubber Timeline */}
      <div style={{ padding: "18px 24px", borderTop: "1px solid var(--border)", background: "rgba(10, 8, 18, 0.6)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12, flexWrap: "wrap", gap: 8 }}>
          <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--gold)", textTransform: "uppercase" }}>
            {isUk ? "ІСТОРИЧНІ ЕПОХИ ТРАЄКТОРІЇ ТА МАНЕВРІВ SOHO" : "SOHO HISTORICAL TRAJECTORY & MANEUVER EPOCHS"}
          </span>
          <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--soho-accent, #FCD34D)" }}>
            {curr.speedUk || curr.speedEn}
          </span>
        </div>

        {/* Epoch Selector Buttons */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 8, marginBottom: 16 }}>
          {SOHO_EPOCHS.map((ep, idx) => {
            const isActive = activeEpoch === idx;
            return (
              <button
                key={ep.year}
                type="button"
                className={`psp-preset-btn ${isActive ? "active" : ""}`}
                style={{
                  padding: "8px 10px",
                  fontSize: 11,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  gap: 2,
                  borderColor: isActive ? "var(--soho-accent, #FCD34D)" : undefined,
                  background: isActive ? "rgba(252, 211, 77, 0.12)" : undefined,
                }}
                onClick={() => setActiveEpoch(idx)}
              >
                <span style={{ fontWeight: 700, color: isActive ? "var(--soho-accent, #FCD34D)" : "#fff" }}>
                  {ep.year}
                </span>
                <span style={{ fontSize: 9.5, color: "var(--text-dim)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", width: "100%" }}>
                  {isUk ? ep.titleUk : ep.titleEn}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Epoch Details Card */}
        <div
          style={{
            background: "rgba(18, 20, 39, 0.7)",
            border: "1px solid var(--border)",
            borderRadius: 10,
            padding: "14px 18px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 12,
          }}
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
              <span style={{ fontSize: 12, fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--soho-accent, #FCD34D)" }}>
                {isUk ? curr.dateUk : curr.dateEn}
              </span>
              <span style={{ color: "var(--text-dim)" }}>•</span>
              <span style={{ fontSize: 13, fontWeight: 700, color: "#fff" }}>
                {isUk ? curr.titleUk : curr.titleEn}
              </span>
            </div>
            <p style={{ fontSize: 12.5, color: "var(--text-dim)", margin: 0, lineHeight: 1.5 }}>
              {isUk ? curr.bodyUk : curr.bodyEn}
            </p>
          </div>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, background: "rgba(0,0,0,0.5)", padding: "6px 12px", borderRadius: 8, border: "1px solid var(--border)", color: "var(--teal)", whiteSpace: "nowrap" }}>
            {isUk ? curr.distUk : curr.distEn}
          </div>
        </div>

        {/* 4 Bottom Astrodynamics Readouts (Parker Solar Probe Standard) */}
        <div
          className="mission-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: 14,
            marginTop: 18,
            paddingTop: 18,
            borderTop: "1px solid var(--border)",
          }}
        >
          <div style={{ background: "var(--panel)", padding: 14, borderRadius: 12, border: "1px solid var(--border)" }}>
            <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase", display: "block" }}>
              {isUk ? "ГОРИЗОНТАЛЬНИЙ РОЗМАХ В ЕКЛІПТИЦІ (Ay)" : "IN-ECLIPTIC TRANSVERSE SPAN"}
            </span>
            <span style={{ fontSize: "1.3rem", fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--soho-accent, #FCD34D)", display: "block", marginTop: 4 }}>
              666 672 km
            </span>
            <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--gold)" }}>
              {isUk ? "Напіввісь у площині екліптики (Z)" : "Horizontal semi-major axis (Z)"}
            </span>
          </div>

          <div style={{ background: "var(--panel)", padding: 14, borderRadius: 12, border: "1px solid var(--border)" }}>
            <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase", display: "block" }}>
              {isUk ? "ВЕРТИКАЛЬНЕ ВІДХИЛЕННЯ (Az)" : "OUT-OF-PLANE VERTICAL AXIS"}
            </span>
            <span style={{ fontSize: "1.3rem", fontFamily: "var(--font-display)", fontWeight: 700, color: "#ffffff", display: "block", marginTop: 4 }}>
              120 000 km
            </span>
            <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--teal)" }}>
              {isUk ? "Позаекліптична амплітуда (Y)" : "Vertical semi-minor (Y)"}
            </span>
          </div>

          <div style={{ background: "var(--panel)", padding: 14, borderRadius: 12, border: "1px solid var(--border)" }}>
            <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase", display: "block" }}>
              {isUk ? "СОНЯЧНИЙ КОНУС РАДІОЗАВАД" : "SOLAR RF EXCLUSION CONE"}
            </span>
            <span style={{ fontSize: "1.3rem", fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--soho-solar, #FF8A00)", display: "block", marginTop: 4 }}>
              +3.8° (Кліренс)
            </span>
            <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
              {isUk ? "Безперервний канал зв'язку DSN" : "Uninterrupted DSN telemetry"}
            </span>
          </div>

          <div style={{ background: "var(--panel)", padding: 14, borderRadius: 12, border: "1px solid var(--border)" }}>
            <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase", display: "block" }}>
              {isUk ? "ОРБІТАЛЬНИЙ ПЕРІОД L1" : "L1 ORBITAL PERIOD"}
            </span>
            <span style={{ fontSize: "1.3rem", fontFamily: "var(--font-display)", fontWeight: 700, color: "#ffffff", display: "block", marginTop: 4 }}>
              178 діб (~6 міс)
            </span>
            <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--soho-accent, #FCD34D)" }}>
              {isUk ? "1.02 км/с середня швидкість" : "1.02 km/s mean velocity"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
