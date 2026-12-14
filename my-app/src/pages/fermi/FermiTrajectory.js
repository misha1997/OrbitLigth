import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";
import { enhanceFermiModel } from "./fermiModelEnhancer";

const FERMI_EPOCHS = [
  {
    year: "2008",
    dateUk: "11 червня 2008",
    dateEn: "11 Jun 2008",
    titleUk: "Запуск Delta II 7920H та вихід на орбіту LEO",
    titleEn: "Delta II 7920H Launch & LEO Insertion",
    bodyUk: "Ракета-носій Delta II з космодрому мису Канаверал вивела 4.3-тонну обсерваторію GLAST на низьку навколоземну орбіту висотою 550 км із нахилом 25.6°.",
    bodyEn: "Delta II 7920H lifted off from Cape Canaveral SLC-17B, delivering the 4.3-tonne GLAST observatory into its 550 km circular LEO orbit at 25.6° inclination.",
    speedUk: "7.59 км/с (27 324 км/год)",
    speedEn: "7.59 km/s (27,324 km/h)",
    distUk: "Висота: 550 км (LEO)",
    distEn: "Altitude: 550 km (LEO)",
  },
  {
    year: "2008 FL",
    dateUk: "26 серпня 2008",
    dateEn: "26 Aug 2008",
    titleUk: "Перейменування на честь Енріко Фермі та First Light",
    titleEn: "Renaming for Enrico Fermi & First Light Map",
    bodyUk: "NASA офіційно перейменувала місію GLAST на «Fermi Gamma-ray Space Telescope». Оприлюднено першу панораму всього гамма-неба, створену за 95 годин спостережень.",
    bodyEn: "NASA renamed GLAST in honor of Nobel laureate Enrico Fermi and published its First Light all-sky map, matching decades of previous observations in just 95 hours.",
    speedUk: "Орбітальний період: 96.5 хв",
    speedEn: "Orbital period: 96.5 min",
    distUk: "Огляд неба: кожні 3 години",
    distEn: "Sky coverage: every 3 hours",
  },
  {
    year: "2010",
    dateUk: "9 листопада 2010",
    dateEn: "9 Nov 2010",
    titleUk: "Відкриття епохальних «Бульбашок Фермі»",
    titleEn: "Discovery of Monumental Fermi Bubbles",
    bodyUk: "Астрофізики виявили дві гігантські структури гамма-випромінювання заввишки 25 000 світлових років кожна, що виходять із надмасивної чорної діри в центрі Чумацького Шляху.",
    bodyEn: "Scientists analyzing LAT data unveiled two gargantuan 25,000 light-year tall gamma-ray lobes emerging symmetrically from Sagittarius A* at our galactic core.",
    speedUk: "Енергія: до 100 ГеВ",
    speedEn: "Energy: up to 100 GeV",
    distUk: "Розмір: 50 000 св. років",
    distEn: "Scale: 50,000 light-years",
  },
  {
    year: "2017",
    dateUk: "17 серпня 2017",
    dateEn: "17 Aug 2017",
    titleUk: "Мультимесенджерний тріумф: GW170817 / GRB 170817A",
    titleEn: "Multi-Messenger Dawn: GW170817 / GRB 170817A",
    bodyUk: "Детектор Fermi GBM зафіксував спалах GRB 170817A лише через 1.7 секунди після реєстрації гравітаційних хвиль від злиття двох нейтронних зір детекторами LIGO/Virgo.",
    bodyEn: "Fermi GBM detected short GRB 170817A just 1.7 seconds after LIGO/Virgo recorded gravitational waves, proving colliding neutron stars forge cosmic heavy metals.",
    speedUk: "Затримка: 1.7 секунди",
    speedEn: "Delay: 1.7 seconds",
    distUk: "Відстань: 130 млн св. років",
    distEn: "Distance: 130M light-years",
  },
  {
    year: "2022",
    dateUk: "9 жовтня 2022",
    dateEn: "9 Oct 2022",
    titleUk: "«The BOAT» (GRB 221009A) — Найяскравіший спалах тисячоліття",
    titleEn: "\"The BOAT\" (GRB 221009A) — Brightest Of All Time",
    bodyUk: "Fermi зареєстрував найпотужніший гамма-спалах в історії людства, що засліпив детектори та іонізував верхні шари атмосфери Землі. Фотон 99.3 ГеВ зафіксовано через 4 години після початку.",
    bodyEn: "Fermi detected the once-in-10,000-years monster burst GRB 221009A (\"The BOAT\"), saturating instruments and recording energetic gamma photons up to 99.3 GeV.",
    speedUk: "Фотон: 99.3 ГеВ (LAT)",
    speedEn: "Photon: 99.3 GeV (LAT)",
    distUk: "Червоний зсув: z = 0.151",
    distEn: "Redshift: z = 0.151",
  },
  {
    year: "2024–2026+",
    dateUk: "2024–2026+",
    dateEn: "2024–2026+",
    titleUk: "16+ років на варті: Каталог 4FGL-DR4 та темна матерія",
    titleEn: "16+ Years in Flight: 4FGL-DR4 Catalog & Dark Matter",
    bodyUk: "Обсерваторія Fermi продовжує нести цілодобове чергування, каталогізувавши понад 7 000 джерел найвищих енергій і встановлюючи найжорсткіші у світі обмеження на частинки темної матерії (WIMP).",
    bodyEn: "Fermi operates in peak extended health, cataloging over 7,000 extreme gamma sources in 4FGL-DR4 while providing the world's strictest observational constraints on WIMP dark matter annihilation.",
    speedUk: "7.59 км/с орбітальна",
    speedEn: "7.59 km/s orbital speed",
    distUk: "Каталог: >7,000 джерел 4FGL",
    distEn: "Catalog: >7,000 4FGL sources",
  },
];

export default function FermiTrajectory({ isUk }) {
  const mountRef = useRef(null);
  const [activeEpoch, setActiveEpoch] = useState(5);
  const [viewMode, setViewMode] = useState("leo"); // "leo", "saa", "zenith"
  const [isPlaying, setIsPlaying] = useState(true);
  const [simSpeed, setSimSpeed] = useState(1);
  const [isInSaa, setIsInSaa] = useState(false);

  // 2D screen positions for floating HUD tags
  const [fermiScreenPos, setFermiScreenPos] = useState({ x: -100, y: -100, visible: false });
  const [tdrssScreenPos, setTdrssScreenPos] = useState({ x: -100, y: -100, visible: false });
  const [saaScreenPos, setSaaScreenPos] = useState({ x: -100, y: -100, visible: false });

  const isPlayingRef = useRef(isPlaying);
  isPlayingRef.current = isPlaying;
  const simSpeedRef = useRef(simSpeed);
  simSpeedRef.current = simSpeed;
  const viewModeRef = useRef(viewMode);
  viewModeRef.current = viewMode;

  const updateCameraFnRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 560;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "high-performance" });
    } catch {
      // Graceful fallback for non-WebGL environments (e.g. testing in jsdom)
      return;
    }

    if (!renderer || !renderer.domElement) return;

    // SCENE & RENDERER
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 1000);
    camera.position.set(11, 7, 13);

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.minDistance = 5.2;
    controls.maxDistance = 35.0;
    controls.target.set(0, 0, 0);

    // ==========================================
    // 1. LIGHTING & ENVIRONMENT
    // ==========================================
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xffffff, 2.8);
    sunLight.position.set(40, 15, 30);
    scene.add(sunLight);

    const fillLight = new THREE.DirectionalLight(0x93c5fd, 0.6);
    fillLight.position.set(-30, -10, -20);
    scene.add(fillLight);

    // Starfield Background
    const starGeo = new THREE.BufferGeometry();
    const starCount = 3500;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount * 3; i += 3) {
      const r = 180 + Math.random() * 80;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      starPositions[i] = r * Math.sin(phi) * Math.cos(theta);
      starPositions[i + 1] = r * Math.sin(phi) * Math.sin(theta);
      starPositions[i + 2] = r * Math.cos(phi);
    }
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.85, transparent: true, opacity: 0.8 });
    scene.add(new THREE.Points(starGeo, starMat));

    // ==========================================
    // 2. REALISTIC RADIANT EARTH (LEO 550 km Scale)
    // ==========================================
    const earthRadius = 4.0;
    const earthGroup = new THREE.Group();
    scene.add(earthGroup);

    const textureLoader = new THREE.TextureLoader();
    const earthTexture = textureLoader.load("/textures/earth.jpg");
    earthTexture.colorSpace = THREE.SRGBColorSpace;

    const earthGeo = new THREE.SphereGeometry(earthRadius, 64, 64);
    const earthMat = new THREE.MeshStandardMaterial({
      map: earthTexture,
      roughness: 0.82,
      metalness: 0.02,
      emissive: new THREE.Color(0x0a192f),
      emissiveIntensity: 0.06,
    });
    const earthMesh = new THREE.Mesh(earthGeo, earthMat);
    earthGroup.add(earthMesh);

    // Realistic Rotating Cloud Layer
    const cloudTexture = textureLoader.load("/textures/earth_clouds.jpg");
    cloudTexture.colorSpace = THREE.SRGBColorSpace;
    const cloudGeo = new THREE.SphereGeometry(earthRadius * 1.015, 64, 64);
    const cloudMat = new THREE.MeshStandardMaterial({
      map: cloudTexture,
      transparent: true,
      opacity: 0.4,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const cloudMesh = new THREE.Mesh(cloudGeo, cloudMat);
    earthGroup.add(cloudMesh);

    // Delicate Blue Atmospheric Limb (Soft glow, no harsh edges)
    const atmosGeo = new THREE.SphereGeometry(earthRadius * 1.025, 64, 64);
    const atmosMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.16,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const atmosMesh = new THREE.Mesh(atmosGeo, atmosMat);
    earthGroup.add(atmosMesh);

    // ==========================================
    // 3. SOUTH ATLANTIC ANOMALY (SAA) GEOMAGNETIC REGION
    // ==========================================
    // Geographic center: Lat -28° S, Lon -45° W (South America / South Atlantic)
    const saaCenterLat = (-28 * Math.PI) / 180;
    const saaCenterLon = (-45 * Math.PI) / 180;
    const saaCenterPos = new THREE.Vector3(
      earthRadius * 1.008 * Math.cos(saaCenterLat) * Math.sin(saaCenterLon),
      earthRadius * 1.008 * Math.sin(saaCenterLat),
      earthRadius * 1.008 * Math.cos(saaCenterLat) * Math.cos(saaCenterLon)
    );

    // Curved spherical cap conforming to Earth's curvature (not a flat 2D disk)
    const saaGeo = new THREE.SphereGeometry(earthRadius * 1.008, 32, 16, 0, Math.PI * 2, 0, 0.35);

    // Procedural clean geomagnetic contour texture for SAA
    const saaCanvas = document.createElement("canvas");
    saaCanvas.width = 512;
    saaCanvas.height = 512;
    const sctx = saaCanvas.getContext("2d");

    // Soft geomagnetic flux radiation falloff
    const sgrad = sctx.createRadialGradient(256, 256, 0, 256, 256, 240);
    sgrad.addColorStop(0, "rgba(192, 132, 252, 0.25)");
    sgrad.addColorStop(0.35, "rgba(168, 85, 247, 0.14)");
    sgrad.addColorStop(0.7, "rgba(147, 51, 234, 0.05)");
    sgrad.addColorStop(1, "rgba(147, 51, 234, 0)");
    sctx.fillStyle = sgrad;
    sctx.fillRect(0, 0, 512, 512);

    // Scientific flux isolines (thin, non-doughnut, elegant dashed contours)
    [70, 130, 190].forEach((r, idx) => {
      sctx.strokeStyle = idx === 0 ? "rgba(243, 232, 255, 0.65)" : "rgba(192, 132, 252, 0.35)";
      sctx.lineWidth = 1.2;
      sctx.setLineDash(idx === 0 ? [6, 4] : [4, 4]);
      sctx.beginPath();
      sctx.ellipse(256, 256, r * 1.15, r * 0.85, 0.25, 0, Math.PI * 2);
      sctx.stroke();
    });

    const saaTex = new THREE.CanvasTexture(saaCanvas);
    const saaMat = new THREE.MeshBasicMaterial({
      map: saaTex,
      transparent: true,
      opacity: 0.0, // Hidden by default; only displayed in SAA inspection mode
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const saaMesh = new THREE.Mesh(saaGeo, saaMat);
    // Align cap pole with SAA center vector
    saaMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), saaCenterPos.clone().normalize());
    earthGroup.add(saaMesh);

    // ==========================================
    // 4. FERMI LEO ORBIT (550 km, Inclination 25.6°)
    // ==========================================
    const orbitRadius = 4.345;
    const inclination = (25.6 * Math.PI) / 180;

    const calcFermiPos = (angle, nodalShift = 0) => {
      const x0 = orbitRadius * Math.cos(angle);
      const y0 = orbitRadius * Math.sin(angle) * Math.sin(inclination);
      const z0 = orbitRadius * Math.sin(angle) * Math.cos(inclination);

      const cosN = Math.cos(nodalShift);
      const sinN = Math.sin(nodalShift);
      const x = x0 * cosN - z0 * sinN;
      const z = x0 * sinN + z0 * cosN;
      return new THREE.Vector3(x, y0, z);
    };

    // Orbit Ring Curve
    const orbitPoints = [];
    const orbitSegments = 200;
    for (let i = 0; i <= orbitSegments; i++) {
      const angle = (i / orbitSegments) * Math.PI * 2;
      orbitPoints.push(calcFermiPos(angle, 0));
    }
    const orbitGeo = new THREE.BufferGeometry().setFromPoints(orbitPoints);
    const orbitMat = new THREE.LineBasicMaterial({
      color: 0xc084fc,
      transparent: true,
      opacity: 0.85,
    });
    const orbitLine = new THREE.Line(orbitGeo, orbitMat);
    scene.add(orbitLine);

    // Ground Track on Earth Surface
    const groundTrackPoints = [];
    for (let i = 0; i <= orbitSegments; i++) {
      const p = orbitPoints[i].clone().normalize().multiplyScalar(earthRadius * 1.008);
      groundTrackPoints.push(p);
    }
    const groundTrackGeo = new THREE.BufferGeometry().setFromPoints(groundTrackPoints);
    const groundTrackMat = new THREE.LineDashedMaterial({
      color: 0x06b6d4,
      dashSize: 0.18,
      gapSize: 0.12,
      transparent: true,
      opacity: 0.55,
    });
    const groundTrackLine = new THREE.Line(groundTrackGeo, groundTrackMat);
    groundTrackLine.computeLineDistances();
    earthGroup.add(groundTrackLine);

    // ==========================================
    // 5. FERMI SPACECRAFT & ORBIT BEACON
    // ==========================================
    const fermiGroup = new THREE.Group();
    scene.add(fermiGroup);

    // Luminous beacon around Fermi so user can always spot the satellite
    const beaconGeo = new THREE.SphereGeometry(0.12, 16, 16);
    const beaconMat = new THREE.MeshBasicMaterial({ color: 0xc084fc });
    const beaconMesh = new THREE.Mesh(beaconGeo, beaconMat);
    fermiGroup.add(beaconMesh);

    // Pulsing halo ring around beacon
    const haloGeo = new THREE.RingGeometry(0.18, 0.28, 24);
    const haloMat = new THREE.MeshBasicMaterial({
      color: 0xc084fc,
      transparent: true,
      opacity: 0.75,
      side: THREE.DoubleSide,
    });
    const haloMesh = new THREE.Mesh(haloGeo, haloMat);
    fermiGroup.add(haloMesh);

    // Load authentic NASA Fermi 3D model with enhanced PBR materials
    const gltfLoader = new GLTFLoader();
    gltfLoader.load(
      "/fermi/models/fermi.glb",
      (gltf) => {
        const model = gltf.scene;
        enhanceFermiModel(model);
        const box = new THREE.Box3().setFromObject(model);
        const sphere = box.getBoundingSphere(new THREE.Sphere());
        if (sphere.radius > 0) {
          model.position.copy(sphere.center).negate();
          const targetScale = 0.42 / sphere.radius;
          model.scale.setScalar(targetScale);
        }
        fermiGroup.add(model);
      },
      undefined,
      () => {
        // Fallback procedural spacecraft
        const busGeo = new THREE.BoxGeometry(0.22, 0.25, 0.22);
        const busMat = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.8, roughness: 0.2 });
        const bus = new THREE.Mesh(busGeo, busMat);
        fermiGroup.add(bus);

        const latGeo = new THREE.BoxGeometry(0.24, 0.12, 0.24);
        const latMat = new THREE.MeshStandardMaterial({ color: 0xc084fc, metalness: 0.5, roughness: 0.3 });
        const lat = new THREE.Mesh(latGeo, latMat);
        lat.position.y = 0.18;
        fermiGroup.add(lat);

        const panelGeo = new THREE.BoxGeometry(0.015, 0.16, 0.95);
        const panelMat = new THREE.MeshStandardMaterial({ color: 0x1e3a8a, roughness: 0.2, metalness: 0.6 });
        const panel = new THREE.Mesh(panelGeo, panelMat);
        fermiGroup.add(panel);
      }
    );

    // Sub-satellite Nadir Laser (connecting to ground track)
    const nadirGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, -0.345, 0)]);
    const nadirMat = new THREE.LineBasicMaterial({ color: 0x06b6d4, transparent: true, opacity: 0.75 });
    const nadirLine = new THREE.Line(nadirGeo, nadirMat);
    fermiGroup.add(nadirLine);

    // ==========================================
    // 6. NASA TDRSS GEOSTATIONARY RELAY NODE (~35,786 km)
    // ==========================================
    const tdrssGroup = new THREE.Group();
    const tdrssPos = new THREE.Vector3(9.5, 4.2, -5.0);
    tdrssGroup.position.copy(tdrssPos);
    scene.add(tdrssGroup);

    const tdrssGeo = new THREE.SphereGeometry(0.2, 16, 16);
    const tdrssMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    const tdrssMesh = new THREE.Mesh(tdrssGeo, tdrssMat);
    tdrssGroup.add(tdrssMesh);

    // Pulsing TDRSS antenna dish ring
    const tdrssRingGeo = new THREE.RingGeometry(0.3, 0.42, 24);
    const tdrssRingMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.65,
      side: THREE.DoubleSide,
    });
    const tdrssRing = new THREE.Mesh(tdrssRingGeo, tdrssRingMat);
    tdrssRing.lookAt(0, 0, 0);
    tdrssGroup.add(tdrssRing);

    // TDRSS Microwave Link Line from Fermi to TDRSS
    const tdrssLinkGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, 0, 0),
      tdrssPos,
    ]);
    const tdrssLinkMat = new THREE.LineDashedMaterial({
      color: 0x38bdf8,
      dashSize: 0.35,
      gapSize: 0.2,
      transparent: true,
      opacity: 0.75,
    });
    const tdrssLinkLine = new THREE.Line(tdrssLinkGeo, tdrssLinkMat);
    scene.add(tdrssLinkLine);

    // ==========================================
    // 7. ANIMATION LOOP & 2D SCREEN PROJECTIONS
    // ==========================================
    let orbitAngle = 0;
    let animId = null;
    let frameCount = 0;

    const projectToScreen = (worldPos) => {
      const p = worldPos.clone().project(camera);
      const isFront = p.z < 1;
      const x = (p.x * 0.5 + 0.5) * width;
      const y = (-(p.y * 0.5) + 0.5) * height;
      return { x, y, visible: isFront && x >= 10 && x <= width - 10 && y >= 10 && y <= height - 10 };
    };

    const animate = () => {
      animId = requestAnimationFrame(animate);

      if (isPlayingRef.current) {
        const delta = 0.0035 * simSpeedRef.current;
        orbitAngle += delta;

        // Earth sidereal rotation
        earthGroup.rotation.y += delta * 0.065;
        cloudMesh.rotation.y += delta * 0.085;
      }

      // Calculate Fermi position
      const pos = calcFermiPos(orbitAngle, 0);
      fermiGroup.position.copy(pos);

      // Orientation along flight path
      const nextPos = calcFermiPos(orbitAngle + 0.01, 0);
      const tangent = nextPos.clone().sub(pos).normalize();
      const upVector = pos.clone().normalize();

      // Rocking profile: ±50° rocking
      const rockingAngle = Math.sin(orbitAngle * 2) * ((50 * Math.PI) / 180);
      const rockedUp = upVector.clone().applyAxisAngle(tangent, rockingAngle);

      const lookTarget = pos.clone().add(tangent);
      fermiGroup.lookAt(lookTarget);
      fermiGroup.up.copy(rockedUp);

      // Pulse beacon halo
      const t = Date.now() * 0.005;
      haloMesh.scale.setScalar(1 + Math.sin(t) * 0.25);
      haloMesh.lookAt(camera.position);

      tdrssRing.scale.setScalar(1 + Math.sin(t * 0.8) * 0.2);

      // Update TDRSS microwave link
      tdrssLinkGeo.setFromPoints([pos, tdrssPos]);
      tdrssLinkLine.computeLineDistances();

      // Check SAA proximity
      const invEarth = earthGroup.matrixWorld.clone().invert();
      const localSubSat = pos.clone().normalize().multiplyScalar(earthRadius).applyMatrix4(invEarth);
      const distToSaa = localSubSat.distanceTo(saaCenterPos);
      const inSaaNow = distToSaa < 1.35;
      setIsInSaa(inSaaNow);

      // SAA visual response: visible strictly when in SAA inspection mode
      const isSaaActive = viewModeRef.current === "saa";
      if (isSaaActive) {
        saaMesh.visible = true;
        saaMat.opacity = 0.4;
      } else {
        saaMesh.visible = false;
        saaMat.opacity = 0.0;
      }

      // Smooth tracking camera when in "zenith" (Focus Fermi) mode
      if (viewModeRef.current === "zenith") {
        const offset = tangent.clone().multiplyScalar(-1.5).add(rockedUp.clone().multiplyScalar(0.9)).add(new THREE.Vector3(0.5, 0.4, 0.5));
        camera.position.lerp(pos.clone().add(offset), 0.08);
        controls.target.lerp(pos, 0.08);
      }

      // Screen projected tags (update every 2 frames for top performance)
      frameCount++;
      if (frameCount % 2 === 0) {
        setFermiScreenPos(projectToScreen(pos));
        setTdrssScreenPos(projectToScreen(tdrssPos));
        if (saaMesh.visible) {
          const worldSaaPos = saaCenterPos.clone().applyMatrix4(earthGroup.matrixWorld);
          setSaaScreenPos(projectToScreen(worldSaaPos));
        }
      }

      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    // ==========================================
    // 8. CAMERA VIEW MODES
    // ==========================================
    updateCameraFnRef.current = (mode) => {
      if (mode === "leo") {
        camera.position.set(11, 7, 13);
        controls.target.set(0, 0, 0);
      } else if (mode === "saa") {
        // Face the South Atlantic Anomaly region in world coords
        const worldSaaPos = saaCenterPos.clone().applyMatrix4(earthGroup.matrixWorld);
        const camPos = worldSaaPos.clone().normalize().multiplyScalar(10.5);
        camera.position.copy(camPos);
        controls.target.copy(worldSaaPos);
      } else if (mode === "zenith") {
        const targetPos = fermiGroup.position.clone();
        camera.position.set(targetPos.x + 1.5, targetPos.y + 0.8, targetPos.z + 1.5);
        controls.target.copy(targetPos);
      }
      controls.update();
    };

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight || 560;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      if (animId) cancelAnimationFrame(animId);
      if (controls && controls.dispose) controls.dispose();
      if (renderer) {
        if (renderer.domElement && renderer.domElement.parentNode) {
          renderer.domElement.parentNode.removeChild(renderer.domElement);
        }
        if (renderer.dispose) renderer.dispose();
      }
    };
  }, []);

  const handleViewModeChange = (mode) => {
    setViewMode(mode);
    if (updateCameraFnRef.current) {
      updateCameraFnRef.current(mode);
    }
  };

  const currentEpoch = FERMI_EPOCHS[activeEpoch] || FERMI_EPOCHS[0];

  return (
    <section className="sdo-trajectory-section psp-section mission-section" id="trajectory">
      <div className="psp-wrap">
        <div className="psp-section-header">
          <div className="psp-badge-row">
            <span className="psp-pill">
              <span className="psp-dot pulse" style={{ background: "#C084FC" }} />
              {isUk ? "ОРБІТАЛЬНА МЕХАНІКА LEO · 550 КМ · НАХИЛ 25.6°" : "LEO ORBITAL MECHANICS · 550 KM · 25.6° TILT"}
            </span>
            <span className="psp-pill">
              🛰️ {isUk ? "CELESTRAK TLE: NORAD 33053" : "CELESTRAK TLE: NORAD 33053"}
            </span>
          </div>

          <h2 className="psp-section-title">
            {isUk ? "3D-Трекер Орбіти Fermi та Проліт Аномалії SAA" : "3D Fermi Orbit Tracker & SAA Passage"}
          </h2>
          <p className="psp-section-desc">
            {isUk
              ? "Інтерактивна навігація орбітою телескопа Fermi навколо Землі на висоті 550 км. Спостерігайте за 96-хвилинним обертом, режимом rocking-сканування зоряного неба та перетином Південно-Атлантичної магнітної аномалії (SAA)."
              : "Interactive tracking of Fermi's low Earth orbit at 550 km altitude. Visualize 96-minute orbital passes, continuous rocking all-sky surveys, and safe crossings through the South Atlantic Anomaly (SAA)."}
          </p>
        </div>

        {/* 3D Canvas Container */}
        <div
          ref={mountRef}
          style={{
            position: "relative",
            width: "100%",
            height: "560px",
            background: "radial-gradient(ellipse at center, #0e1026 0%, #060714 100%)",
            borderRadius: "16px",
            overflow: "hidden",
            border: "1px solid rgba(192, 132, 252, 0.25)",
            boxShadow: "0 20px 50px rgba(0, 0, 0, 0.75), inset 0 0 60px rgba(139, 92, 246, 0.08)",
          }}
        >
          {/* Top-Right View Mode Switcher */}
          <div
            style={{
              position: "absolute",
              top: 14,
              right: 14,
              display: "flex",
              gap: 8,
              zIndex: 10,
              background: "rgba(10, 12, 26, 0.85)",
              backdropFilter: "blur(12px)",
              padding: "5px 8px",
              borderRadius: "10px",
              border: "1px solid rgba(192, 132, 252, 0.2)",
            }}
          >
            <button
              type="button"
              onClick={() => handleViewModeChange("leo")}
              style={{
                background: viewMode === "leo" ? "var(--fermi-accent, #C084FC)" : "transparent",
                color: viewMode === "leo" ? "#060714" : "#e2e8f0",
                fontWeight: viewMode === "leo" ? 700 : 500,
                border: "none",
                padding: "6px 12px",
                borderRadius: "6px",
                fontSize: "12px",
                cursor: "pointer",
                fontFamily: "var(--font-mono)",
                transition: "all 0.2s ease",
              }}
            >
              {isUk ? "LEO Орбіта (Огляд)" : "LEO Orbit (Overview)"}
            </button>
            <button
              type="button"
              onClick={() => handleViewModeChange("saa")}
              style={{
                background: viewMode === "saa" ? "var(--fermi-accent, #C084FC)" : "transparent",
                color: viewMode === "saa" ? "#060714" : "#e2e8f0",
                fontWeight: viewMode === "saa" ? 700 : 500,
                border: "none",
                padding: "6px 12px",
                borderRadius: "6px",
                fontSize: "12px",
                cursor: "pointer",
                fontFamily: "var(--font-mono)",
                transition: "all 0.2s ease",
              }}
            >
              {isUk ? "Аномалія SAA" : "SAA Anomaly"}
            </button>
            <button
              type="button"
              onClick={() => handleViewModeChange("zenith")}
              style={{
                background: viewMode === "zenith" ? "var(--fermi-accent, #C084FC)" : "transparent",
                color: viewMode === "zenith" ? "#060714" : "#e2e8f0",
                fontWeight: viewMode === "zenith" ? 700 : 500,
                border: "none",
                padding: "6px 12px",
                borderRadius: "6px",
                fontSize: "12px",
                cursor: "pointer",
                fontFamily: "var(--font-mono)",
                transition: "all 0.2s ease",
              }}
            >
              {isUk ? "Фокус на Fermi" : "Focus Fermi"}
            </button>

            {/* Play/Pause & Speed */}
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              style={{
                background: "rgba(255,255,255,0.08)",
                color: "#fff",
                border: "none",
                padding: "6px 10px",
                borderRadius: "6px",
                fontSize: "12px",
                cursor: "pointer",
                fontFamily: "var(--font-mono)",
              }}
              title={isPlaying ? "Pause simulation" : "Resume simulation"}
            >
              {isPlaying ? "⏸" : "▶"}
            </button>
            <button
              type="button"
              onClick={() => setSimSpeed((s) => (s === 1 ? 2 : s === 2 ? 4 : 1))}
              style={{
                background: "rgba(255,255,255,0.08)",
                color: "#C084FC",
                border: "none",
                padding: "6px 10px",
                borderRadius: "6px",
                fontSize: "12px",
                fontWeight: 700,
                cursor: "pointer",
                fontFamily: "var(--font-mono)",
              }}
            >
              {simSpeed}x
            </button>
          </div>

          {/* SAA Context Information Callout */}
          {viewMode === "saa" && (
            <div
              style={{
                position: "absolute",
                top: 65,
                right: 14,
                maxWidth: 310,
                background: "rgba(10, 12, 26, 0.94)",
                backdropFilter: "blur(14px)",
                padding: "12px 14px",
                borderRadius: 10,
                border: "1px solid rgba(192, 132, 252, 0.35)",
                fontSize: 11,
                fontFamily: "var(--font-mono)",
                color: "#e2e8f0",
                zIndex: 10,
                boxShadow: "0 8px 24px rgba(0, 0, 0, 0.6)",
              }}
            >
              <div style={{ color: "var(--fermi-accent, #C084FC)", fontWeight: 700, marginBottom: 4 }}>
                {isUk ? "ПІВДЕННО-АТЛАНТИЧНА АНОМАЛІЯ (SAA)" : "SOUTH ATLANTIC ANOMALY (SAA)"}
              </div>
              <div style={{ fontSize: 10.5, color: "#94a3b8", lineHeight: 1.45 }}>
                {isUk
                  ? "Область, де внутрішній радіаційний пояс Ван Аллена наближається найближче до Землі (до 200 км). Детектори Fermi LAT та GBM переводяться в захисний режим на час перетину для уникнення радіаційного перевантаження."
                  : "The region where Earth's inner Van Allen radiation belt dips closest to the surface (~200 km). Fermi instruments autonomously power down high-voltage detectors during crossings to prevent sensor saturation."}
              </div>
            </div>
          )}

          {/* Top-Left Telemetry Overlay HUD */}
          <div
            style={{
              position: "absolute",
              top: 14,
              left: 14,
              zIndex: 10,
              background: "rgba(10, 12, 26, 0.88)",
              backdropFilter: "blur(14px)",
              padding: "16px 20px",
              borderRadius: "12px",
              border: "1px solid rgba(192, 132, 252, 0.3)",
              maxWidth: "340px",
              color: "#fff",
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                fontSize: "11px",
                fontFamily: "var(--font-mono)",
                color: "var(--fermi-accent, #C084FC)",
                letterSpacing: "0.8px",
                fontWeight: 700,
                marginBottom: "8px",
              }}
            >
              {isUk ? "● ТЕЛЕМЕТРІЯ LEO · NASA GSFC & SLAC" : "● LEO TELEMETRY · NASA GSFC & SLAC"}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px 16px", fontSize: "12px" }}>
              <div>
                <span style={{ color: "var(--text-dim)", display: "block", fontSize: "10px", fontFamily: "var(--font-mono)" }}>
                  {isUk ? "Висота орбіти:" : "Altitude:"}
                </span>
                <strong style={{ fontFamily: "var(--font-mono)", fontSize: "13px" }}>550 km (LEO)</strong>
              </div>
              <div>
                <span style={{ color: "var(--text-dim)", display: "block", fontSize: "10px", fontFamily: "var(--font-mono)" }}>
                  {isUk ? "Нахил орбіти:" : "Inclination:"}
                </span>
                <strong style={{ fontFamily: "var(--font-mono)", fontSize: "13px" }}>25.6° to Eq</strong>
              </div>
              <div>
                <span style={{ color: "var(--text-dim)", display: "block", fontSize: "10px", fontFamily: "var(--font-mono)" }}>
                  {isUk ? "Швидкість польоту:" : "Velocity:"}
                </span>
                <strong style={{ fontFamily: "var(--font-mono)", fontSize: "13px" }}>7.59 km/s</strong>
              </div>
              <div>
                <span style={{ color: "var(--text-dim)", display: "block", fontSize: "10px", fontFamily: "var(--font-mono)" }}>
                  {isUk ? "Період обертання:" : "Period:"}
                </span>
                <strong style={{ fontFamily: "var(--font-mono)", fontSize: "13px" }}>96.5 min (14.9/d)</strong>
              </div>
              <div>
                <span style={{ color: "var(--text-dim)", display: "block", fontSize: "10px", fontFamily: "var(--font-mono)" }}>
                  {isUk ? "Огляд неба:" : "Sky Coverage:"}
                </span>
                <strong style={{ fontFamily: "var(--font-mono)", fontSize: "13px", color: "var(--teal, #06B6D4)" }}>
                  100% / 3h (Rocking)
                </strong>
              </div>
              <div>
                <span style={{ color: "var(--text-dim)", display: "block", fontSize: "10px", fontFamily: "var(--font-mono)" }}>
                  {isUk ? "Канал TDRSS:" : "TDRSS Alert:"}
                </span>
                <strong style={{ fontFamily: "var(--font-mono)", fontSize: "13px", color: "var(--gold, #F59E0B)" }}>
                  &lt; 15s Relay
                </strong>
              </div>
            </div>

            {/* SAA Status Pill Indicator */}
            <div
              style={{
                marginTop: "12px",
                padding: "8px 10px",
                borderRadius: "6px",
                background: isInSaa ? "rgba(239, 68, 68, 0.2)" : "rgba(16, 185, 129, 0.15)",
                border: isInSaa ? "1px solid rgba(239, 68, 68, 0.5)" : "1px solid rgba(16, 185, 129, 0.4)",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: isInSaa ? "#EF4444" : "#10B981",
                  boxShadow: isInSaa ? "0 0 10px #EF4444" : "0 0 10px #10B981",
                }}
              />
              <span style={{ fontSize: "11px", fontFamily: "var(--font-mono)", fontWeight: 600 }}>
                {isInSaa
                  ? (isUk ? "ПРОЛІТ SAA: ВИСОКА НАПРУГА ВИМКНЕНА" : "SAA TRANSIT: DETECTOR SAFING ACTIVE")
                  : (isUk ? "СТАН ДЕТЕКТОРІВ: АКТИВНІ (НАУКОВИЙ РЕЖИМ)" : "DETECTOR STATUS: ACTIVE SCIENCE")}
              </span>
            </div>
          </div>

          {/* Floating Screen-Space Tags over 3D Entities */}
          {fermiScreenPos.visible && viewMode !== "zenith" && (
            <div
              style={{
                position: "absolute",
                left: fermiScreenPos.x,
                top: fermiScreenPos.y,
                transform: "translate(-50%, -135%)",
                pointerEvents: "none",
                zIndex: 12,
                whiteSpace: "nowrap",
                background: "rgba(10, 12, 26, 0.9)",
                border: "1px solid rgba(192, 132, 252, 0.65)",
                boxShadow: "0 0 14px rgba(192, 132, 252, 0.4)",
                color: "#F3E8FF",
                padding: "3px 8px",
                borderRadius: "6px",
                fontSize: "11px",
                fontFamily: "var(--font-mono)",
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#C084FC" }} />
              <span>{isUk ? "🛰️ Fermi (550 км)" : "🛰️ Fermi (550 km)"}</span>
            </div>
          )}

          {tdrssScreenPos.visible && (
            <div
              style={{
                position: "absolute",
                left: tdrssScreenPos.x,
                top: tdrssScreenPos.y,
                transform: "translate(-50%, -135%)",
                pointerEvents: "none",
                zIndex: 12,
                whiteSpace: "nowrap",
                background: "rgba(10, 12, 26, 0.9)",
                border: "1px solid rgba(56, 189, 248, 0.6)",
                boxShadow: "0 0 14px rgba(56, 189, 248, 0.35)",
                color: "#e0f2fe",
                padding: "3px 8px",
                borderRadius: "6px",
                fontSize: "10.5px",
                fontFamily: "var(--font-mono)",
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#38BDF8" }} />
              <span>{isUk ? "📡 NASA TDRSS (GEO)" : "📡 NASA TDRSS (GEO)"}</span>
            </div>
          )}

          {(viewMode === "saa" || isInSaa) && saaScreenPos.visible && (
            <div
              style={{
                position: "absolute",
                left: saaScreenPos.x,
                top: saaScreenPos.y,
                transform: "translate(-50%, -50%)",
                pointerEvents: "none",
                zIndex: 12,
                whiteSpace: "nowrap",
                background: "rgba(139, 92, 246, 0.35)",
                backdropFilter: "blur(8px)",
                border: "1px solid rgba(192, 132, 252, 0.7)",
                color: "#F3E8FF",
                padding: "4px 10px",
                borderRadius: "8px",
                fontSize: "11px",
                fontFamily: "var(--font-mono)",
                fontWeight: 700,
                letterSpacing: "0.5px",
                boxShadow: "0 0 16px rgba(168, 85, 247, 0.4)",
              }}
            >
              ⚠️ {isUk ? "АНОМАЛІЯ SAA (Радіаційний пояс)" : "SAA ANOMALY (Radiation Belt)"}
            </div>
          )}

          {/* SAA Educational Card in SAA mode */}
          {viewMode === "saa" && (
            <div
              style={{
                position: "absolute",
                bottom: 44,
                left: 14,
                maxWidth: 400,
                background: "rgba(10, 12, 26, 0.92)",
                backdropFilter: "blur(14px)",
                border: "1px solid rgba(192, 132, 252, 0.4)",
                borderRadius: "10px",
                padding: "12px 16px",
                color: "#fff",
                zIndex: 10,
                fontSize: "12px",
                lineHeight: 1.5,
                boxShadow: "0 8px 24px rgba(0, 0, 0, 0.7)",
              }}
            >
              <div style={{ fontWeight: 700, color: "#C084FC", marginBottom: 4, display: "flex", alignItems: "center", gap: 6 }}>
                <span>⚠️</span>
                <span>{isUk ? "Південно-Атлантична Магнітна Аномалія (SAA)" : "South Atlantic Magnetic Anomaly (SAA)"}</span>
              </div>
              <p style={{ margin: 0, color: "#cbd5e1", fontSize: "11.5px" }}>
                {isUk
                  ? "Область, де внутрішній радіаційний пояс Ван Аллена опускається найближче до Землі (до ~200-500 км). Під час перетину SAA Fermi щодня потрапляє під інтенсивний потік протонів високих енергій. Бортовий комп'ютер автоматично вимикає високу напругу детектора LAT, захищаючи фотопомножувачі від перевантаження."
                  : "Region where Earth's inner Van Allen radiation belt dips closest to the surface (~200-500 km). During Fermi's transit through dense trapped protons, flight software powers down LAT high-voltage detectors to prevent sensor degradation."}
              </p>
            </div>
          )}

          {/* Bottom Visual Legend */}
          <div
            style={{
              position: "absolute",
              bottom: 12,
              left: 14,
              display: "flex",
              flexWrap: "wrap",
              gap: "14px",
              alignItems: "center",
              zIndex: 10,
              background: "rgba(10, 12, 26, 0.8)",
              backdropFilter: "blur(10px)",
              padding: "6px 14px",
              borderRadius: "20px",
              border: "1px solid rgba(192, 132, 252, 0.2)",
              fontSize: "11px",
              fontFamily: "var(--font-mono)",
              color: "#cbd5e1",
              pointerEvents: "none",
            }}
          >
            <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#C084FC" }} />
              <span>{isUk ? "Орбіта Fermi LEO (550 км · 96.5 хв)" : "Fermi LEO Orbit (550 km · 96.5 min)"}</span>
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#38BDF8" }} />
              <span>{isUk ? "Ретранслятор TDRSS (GEO · 35 786 км)" : "TDRSS Relay (GEO · 35,786 km)"}</span>
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#E879F9" }} />
              <span>{isUk ? "Зона SAA (Радіаційний пояс)" : "SAA Zone (Radiation Belt)"}</span>
            </span>
          </div>

          {/* Bottom Hint */}
          <div
            style={{
              position: "absolute",
              bottom: 12,
              right: 14,
              fontSize: "11px",
              fontFamily: "var(--font-mono)",
              color: "rgba(255,255,255,0.45)",
              pointerEvents: "none",
            }}
          >
            {isUk
              ? "■ Ліва кнопка: 360° обертання · Коліщатко: Zoom · Права кнопка: панорама"
              : "■ Left click: 360° rotate · Wheel: Zoom · Right click: pan"}
          </div>
        </div>

        {/* Interactive Flight Scrubber / Milestone Epochs */}
        <div
          style={{
            marginTop: "20px",
            background: "rgba(10, 12, 26, 0.65)",
            border: "1px solid rgba(192, 132, 252, 0.2)",
            borderRadius: "14px",
            padding: "18px 24px",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "14px",
              flexWrap: "wrap",
              gap: 10,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--fermi-accent, #C084FC)" }} />
              <h3 style={{ margin: 0, fontSize: "15px", fontFamily: "var(--font-display)", color: "#fff" }}>
                {isUk ? "Хронологія польоту та історичні віхи місії Fermi" : "Flight Timeline & Fermi Mission Milestones"}
              </h3>
            </div>
            <span style={{ fontSize: "11px", fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
              {isUk ? "16+ років безперервного сканування неба" : "16+ years continuous all-sky survey"}
            </span>
          </div>

          {/* Epoch Selector Buttons */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))",
              gap: "8px",
              marginBottom: "16px",
            }}
          >
            {FERMI_EPOCHS.map((epoch, idx) => (
              <button
                key={epoch.year}
                type="button"
                onClick={() => setActiveEpoch(idx)}
                style={{
                  background:
                    activeEpoch === idx
                      ? "linear-gradient(135deg, rgba(139, 92, 246, 0.3) 0%, rgba(192, 132, 252, 0.15) 100%)"
                      : "rgba(255,255,255,0.04)",
                  border:
                    activeEpoch === idx
                      ? "1px solid var(--fermi-accent, #C084FC)"
                      : "1px solid rgba(255,255,255,0.08)",
                  borderRadius: "8px",
                  padding: "8px 10px",
                  color: activeEpoch === idx ? "#F3E8FF" : "#cbd5e1",
                  cursor: "pointer",
                  textAlign: "left",
                  transition: "all 0.2s ease",
                  fontFamily: "var(--font-mono)",
                }}
              >
                <div style={{ fontSize: "11px", fontWeight: 700, color: "var(--fermi-accent, #C084FC)" }}>
                  {epoch.year}
                </div>
                <div style={{ fontSize: "10px", color: "var(--text-dim)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  {isUk ? epoch.dateUk : epoch.dateEn}
                </div>
              </button>
            ))}
          </div>

          {/* Active Epoch Details Card */}
          <div
            style={{
              background: "rgba(255,255,255,0.02)",
              border: "1px solid rgba(192, 132, 252, 0.2)",
              borderRadius: "10px",
              padding: "16px 20px",
              display: "grid",
              gridTemplateColumns: "1fr auto",
              gap: "16px",
              alignItems: "center",
            }}
          >
            <div>
              <div
                style={{
                  fontSize: "11px",
                  fontFamily: "var(--font-mono)",
                  color: "var(--fermi-accent, #C084FC)",
                  fontWeight: 700,
                  marginBottom: "4px",
                }}
              >
                {isUk ? currentEpoch.dateUk : currentEpoch.dateEn}
              </div>
              <h4
                style={{
                  fontSize: "15px",
                  fontFamily: "var(--font-display)",
                  color: "#fff",
                  margin: "0 0 6px 0",
                }}
              >
                {isUk ? currentEpoch.titleUk : currentEpoch.titleEn}
              </h4>
              <p style={{ margin: 0, fontSize: "13px", lineHeight: "1.55", color: "#cbd5e1" }}>
                {isUk ? currentEpoch.bodyUk : currentEpoch.bodyEn}
              </p>
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                borderLeft: "1px solid rgba(255,255,255,0.1)",
                paddingLeft: "16px",
                minWidth: "160px",
              }}
            >
              <div>
                <span style={{ fontSize: "10px", fontFamily: "var(--font-mono)", color: "var(--text-dim)", display: "block" }}>
                  {isUk ? "Параметр польоту:" : "Flight Metric:"}
                </span>
                <strong style={{ fontSize: "12px", fontFamily: "var(--font-mono)", color: "var(--teal, #06B6D4)" }}>
                  {isUk ? currentEpoch.speedUk : currentEpoch.speedEn}
                </strong>
              </div>
              <div>
                <span style={{ fontSize: "10px", fontFamily: "var(--font-mono)", color: "var(--text-dim)", display: "block" }}>
                  {isUk ? "Статус місії:" : "Mission Scope:"}
                </span>
                <strong style={{ fontSize: "12px", fontFamily: "var(--font-mono)", color: "var(--gold, #F59E0B)" }}>
                  {isUk ? currentEpoch.distUk : currentEpoch.distEn}
                </strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
