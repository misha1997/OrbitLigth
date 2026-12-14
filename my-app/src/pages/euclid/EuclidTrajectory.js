import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";
import { enhanceEuclidModel } from "./euclidModelEnhancer";

const EUCLID_EPOCHS = [
  {
    year: "2023 L",
    dateUk: "1 липня 2023",
    dateEn: "1 Jul 2023",
    titleUk: "Бездоганний запуск SpaceX Falcon 9 та старт до точки L2",
    titleEn: "SpaceX Falcon 9 Launch & Cruise to Sun-Earth L2",
    bodyUk: "Ракета Falcon 9 успішно стартувала з мису Канаверал (SLC-40), відправивши 2.1-тонну обсерваторію Euclid на пряму траєкторію до точки Лагранжа L2 системи Сонце-Земля на відстань 1.5 млн км.",
    bodyEn: "Falcon 9 lifted off flawlessly from Cape Canaveral SLC-40, injecting the 2.1-tonne Euclid observatory onto a direct transfer orbit to Sun-Earth Lagrange Point 2.",
    speedUk: "Швидкість: ~1.1 км/с",
    speedEn: "Velocity: ~1.1 km/s",
    distUk: "Відстань: 1.5 млн км від Землі",
    distEn: "Distance: 1.5M km from Earth",
  },
  {
    year: "2023 L2",
    dateUk: "28 липня 2023",
    dateEn: "28 Jul 2023",
    titleUk: "Вихід на Гало-Орбіту L2 та розгортання сонцезахисного екрана",
    titleEn: "L2 Halo Orbit Insertion & Sunshield Sun-Lock",
    bodyUk: "Euclid успішно виконав маневр виходу на квазіперіодичну гало-орбіту навколо L2. Сонцезахисний екран надійно заблокував випромінювання Сонця, Землі та Місяця, запустивши пасивне охолодження оптики до -140 °C.",
    bodyEn: "Euclid successfully executed its halo orbit insertion maneuver around L2. The sunshield permanently locked onto the Sun, initiating passive cooling of optics down to -140 °C.",
    speedUk: "Період орбіти: ~180 діб",
    speedEn: "Orbital period: ~180 days",
    distUk: "Орбіта: Гало навколо L2 (~500 000 км)",
    distEn: "Orbit: Halo around L2 (~500,000 km)",
  },
  {
    year: "2023 FL",
    dateUk: "7 листопада 2023",
    dateEn: "7 Nov 2023",
    titleUk: "Перші наукові шедеври: Персей та Кінська Голова",
    titleEn: "Early Release Observations (ERO): Perseus & Horsehead",
    bodyUk: "ESA та Консорціум Euclid оприлюднили перші 5 повноколірних зображень: скупчення Персей, туманність Кінська Голова, спіральну галактику IC 342, кульове скупчення NGC 6397 та карликову галактику NGC 6822.",
    bodyEn: "ESA unveiled Euclid's landmark Early Release Observations: the Perseus Cluster, Horsehead Nebula, IC 342, NGC 6397, and NGC 6822, validating razor-sharp wide-field imaging.",
    speedUk: "Роздільність: 0.1\" / піксель",
    speedEn: "Resolution: 0.1\" / pixel",
    distUk: "Поле зору: 0.53 кв. градуси",
    distEn: "Field of view: 0.53 deg²",
  },
  {
    year: "2024 DE",
    dateUk: "19 березня 2024",
    dateEn: "19 Mar 2024",
    titleUk: "Інженерний тріумф: успішне мікронагрівання та очищення льоду",
    titleEn: "In-Flight De-Icing Triumph: Optics Transmittance Restored",
    bodyUk: "Команда польотного контролю ESAC розробила унікальну процедуру точкового нагрівання одного дзеркала на 34 °C. Наношар водяного льоду повністю сублімував, відновивши 100% світлопропускання камери VIS.",
    bodyEn: "ESAC engineers executed an innovative micro-heating procedure warming a single optical mirror by 34 °C, successfully sublimating nanometer-thin ice without disturbing cryo balance.",
    speedUk: "Ефективність: +100% пропускання",
    speedEn: "Efficiency: +100% transmission",
    distUk: "Температура: -140 °C відновлено",
    distEn: "Temperature: -140 °C nominal",
  },
  {
    year: "2024 MOS",
    dateUk: "15 жовтня 2024",
    dateEn: "15 Oct 2024",
    titleUk: "208-Гігапіксельна Мозаїка Південного Неба: 14 млн галактик",
    titleEn: "First Piece of Map: 208-Gigapixel Southern Sky Mosaic",
    bodyUk: "ESA оприлюднило гігантську мозаїку площею 132 кв. градуси (у 500 разів більше повного Місяця). На одній карті зафіксовано 14 мільйонів далеких галактик та 100 мільйонів зірок Чумацького Шляху.",
    bodyEn: "ESA published an unprecedented 132 deg² southern sky mosaic capturing 14 million galaxies and 100 million stars across 208 Gigapixels, representing just 1% of the total survey.",
    speedUk: "Обсяг: 208 Гігапікселів",
    speedEn: "Scale: 208 Gigapixels",
    distUk: "Галактик: > 14 000 000",
    distEn: "Galaxies: > 14,000,000",
  },
  {
    year: "2025–2029+",
    dateUk: "2025–2029+",
    dateEn: "2025–2029+",
    titleUk: "Широкий Огляд: Картування 1.5 млрд галактик за 10 млрд років",
    titleEn: "Euclid Wide Survey: 3D Dark Universe Map & Data Releases",
    bodyUk: "Триває систематичне сканування 14 000 кв. градусів позагалактичного неба методом «Крок і Погляд». Заплановано оприлюднення Data Release 1 (DR1) з томографічними картами темної матерії.",
    bodyEn: "Euclid systematically surveys >14,000 deg² of the extragalactic sky via Step-and-Stare. DR1 data release will deliver 3D cosmological maps constraining Dark Energy equation of state.",
    speedUk: "Скидання: 850 Гбіт щодня (K-Band)",
    speedEn: "Throughput: 850 Gbit daily",
    distUk: "Огляд: 14 000+ кв. градусів",
    distEn: "Survey: 14,000+ deg²",
  },
];

export default function EuclidTrajectory({ isUk }) {
  const mountRef = useRef(null);
  const [activeEpoch, setActiveEpoch] = useState(5);
  const [viewMode, setViewMode] = useState("l2"); // "l2", "link", "zenith"
  const [isPlaying, setIsPlaying] = useState(true);
  const [simSpeed, setSimSpeed] = useState(1);

  // 2D screen positions for floating HUD tags
  const [euclidScreenPos, setEuclidScreenPos] = useState({ x: -100, y: -100, visible: false });
  const [earthScreenPos, setEarthScreenPos] = useState({ x: -100, y: -100, visible: false });
  const [l2ScreenPos, setL2ScreenPos] = useState({ x: -100, y: -100, visible: false });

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
    camera.position.set(24, 14, 28);

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.minDistance = 6.0;
    controls.maxDistance = 65.0;
    controls.target.set(8, 0, 0);

    // ==========================================
    // 1. LIGHTING & ENVIRONMENT
    // ==========================================
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambientLight);

    // Sunlight from distant heliocentric vector (-X direction)
    const sunLight = new THREE.DirectionalLight(0xffffff, 3.2);
    sunLight.position.set(-60, 10, 0);
    scene.add(sunLight);

    const fillLight = new THREE.DirectionalLight(0x818cf8, 0.55);
    fillLight.position.set(40, -15, 30);
    scene.add(fillLight);

    // Starfield Background
    const starGeo = new THREE.BufferGeometry();
    const starCount = 3500;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount * 3; i += 3) {
      const r = 200 + Math.random() * 80;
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
    // 2. EARTH & MOON SYSTEM (At origin 0, 0, 0)
    // ==========================================
    const earthRadius = 2.4;
    const earthGroup = new THREE.Group();
    earthGroup.position.set(0, 0, 0);
    scene.add(earthGroup);

    const textureLoader = new THREE.TextureLoader();
    const earthTexture = textureLoader.load("/textures/earth.jpg");
    earthTexture.colorSpace = THREE.SRGBColorSpace;

    const earthGeo = new THREE.SphereGeometry(earthRadius, 64, 64);
    const earthMat = new THREE.MeshStandardMaterial({
      map: earthTexture,
      roughness: 0.45,
      metalness: 0.05,
      emissive: new THREE.Color(0x1d4ed8),
      emissiveIntensity: 0.12,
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
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const cloudMesh = new THREE.Mesh(cloudGeo, cloudMat);
    earthGroup.add(cloudMesh);

    // Atmospheric Blue Rayleigh Glow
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

    // Realistic Moon orbiting Earth
    const moonTexture = textureLoader.load("/textures/moons/moon.jpg");
    moonTexture.colorSpace = THREE.SRGBColorSpace;
    const moonGeo = new THREE.SphereGeometry(0.55, 32, 32);
    const moonMat = new THREE.MeshStandardMaterial({
      map: moonTexture,
      roughness: 0.6,
      emissive: new THREE.Color(0x64748b),
      emissiveIntensity: 0.25,
    });
    const moonMesh = new THREE.Mesh(moonGeo, moonMat);
    const moonDistance = 5.6;
    moonMesh.position.set(0, 0.4, moonDistance);
    earthGroup.add(moonMesh);

    // Moon Orbit Path Ring
    const moonOrbitPts = [];
    for (let i = 0; i <= 64; i++) {
      const th = (i / 64) * Math.PI * 2;
      moonOrbitPts.push(new THREE.Vector3(moonDistance * Math.sin(th), 0.4 * Math.sin(th * 2), moonDistance * Math.cos(th)));
    }
    const moonOrbitLine = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(moonOrbitPts),
      new THREE.LineBasicMaterial({ color: 0x475569, transparent: true, opacity: 0.35 })
    );
    earthGroup.add(moonOrbitLine);

    // ==========================================
    // 3. SUN-EARTH LAGRANGE POINT 2 (L2) AT +X = 16.5
    // ==========================================
    // Sun is at -X, Earth is at 0, L2 is at +X = 16.5 units (~1.5M km outside Earth's orbit)
    const l2Pos = new THREE.Vector3(16.5, 0, 0);

    const l2MarkerGroup = new THREE.Group();
    l2MarkerGroup.position.copy(l2Pos);
    scene.add(l2MarkerGroup);

    // Holographic diamond marker for L2 libration point
    const l2Geo = new THREE.OctahedronGeometry(0.24, 0);
    const l2Mat = new THREE.MeshBasicMaterial({ color: 0x818cf8, wireframe: true, transparent: true, opacity: 0.8 });
    const l2Mesh = new THREE.Mesh(l2Geo, l2Mat);
    l2MarkerGroup.add(l2Mesh);

    // Pulsing halo disk marking gravitational balance plane
    const l2DiskGeo = new THREE.RingGeometry(0.4, 0.65, 32);
    const l2DiskMat = new THREE.MeshBasicMaterial({ color: 0x818cf8, transparent: true, opacity: 0.4, side: THREE.DoubleSide });
    const l2Disk = new THREE.Mesh(l2DiskGeo, l2DiskMat);
    l2Disk.rotation.y = Math.PI / 2; // Aligned with Y-Z halo orbit plane
    l2MarkerGroup.add(l2Disk);

    // Sun-Earth-L2 Collinear Centerline
    const axisGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-15, 0, 0),
      new THREE.Vector3(25, 0, 0),
    ]);
    const axisLine = new THREE.Line(
      axisGeo,
      new THREE.LineDashedMaterial({ color: 0x64748b, dashSize: 0.4, gapSize: 0.3, transparent: true, opacity: 0.45 })
    );
    axisLine.computeLineDistances();
    scene.add(axisLine);

    // ==========================================
    // 4. EUCLID HALO / LISSAJOUS ORBIT AROUND L2
    // ==========================================
    // Quasi-periodic Lissajous / Halo loop around L2 in Y-Z plane
    // Radius in Y is ~2.8 units (~450,000 km), in Z is ~3.6 units (~600,000 km)
    // Radius in X is ~0.6 units (small elongation along Sun-Earth axis)
    const ampY = 2.8;
    const ampZ = 3.6;
    const ampX = 0.65;

    const calcEuclidPos = (theta) => {
      const x = l2Pos.x + ampX * Math.cos(2 * theta);
      const y = ampY * Math.sin(theta);
      const z = ampZ * Math.cos(theta);
      return new THREE.Vector3(x, y, z);
    };

    // Halo Orbit Curve Ribbon
    const haloPoints = [];
    const haloSegments = 160;
    for (let i = 0; i <= haloSegments; i++) {
      const th = (i / haloSegments) * Math.PI * 2;
      haloPoints.push(calcEuclidPos(th));
    }
    const haloGeo = new THREE.BufferGeometry().setFromPoints(haloPoints);
    const haloMat = new THREE.LineBasicMaterial({
      color: 0x818cf8,
      transparent: true,
      opacity: 0.9,
    });
    const haloLine = new THREE.Line(haloGeo, haloMat);
    scene.add(haloLine);

    // ==========================================
    // 5. EUCLID SPACECRAFT & SUNSHIELD SUN-LOCK
    // ==========================================
    const euclidGroup = new THREE.Group();
    scene.add(euclidGroup);

    // Luminous beacon around Euclid for effortless identification
    const beaconGeo = new THREE.SphereGeometry(0.18, 16, 16);
    const beaconMat = new THREE.MeshBasicMaterial({ color: 0x818cf8 });
    const beaconMesh = new THREE.Mesh(beaconGeo, beaconMat);
    euclidGroup.add(beaconMesh);

    // Pulsing halo ring around Euclid
    const haloRingGeo = new THREE.RingGeometry(0.25, 0.4, 24);
    const haloRingMat = new THREE.MeshBasicMaterial({
      color: 0x818cf8,
      transparent: true,
      opacity: 0.75,
      side: THREE.DoubleSide,
    });
    const haloRing = new THREE.Mesh(haloRingGeo, haloRingMat);
    euclidGroup.add(haloRing);

    // Load authentic ESA Euclid 3D model with enhanced PBR materials
    const gltfLoader = new GLTFLoader();
    gltfLoader.load(
      "/euclid/models/euclid.glb",
      (gltf) => {
        const model = gltf.scene;
        enhanceEuclidModel(model);
        const box = new THREE.Box3().setFromObject(model);
        const sphere = box.getBoundingSphere(new THREE.Sphere());
        if (sphere.radius > 0) {
          model.position.copy(sphere.center).negate();
          const targetScale = 0.55 / sphere.radius;
          model.scale.setScalar(targetScale);
        }
        euclidGroup.add(model);
      },
      undefined,
      () => {
        // Fallback procedural spacecraft: gold sunshield + Korsch telescope cylinder
        const shieldGeo = new THREE.BoxGeometry(0.08, 0.55, 0.42);
        const shieldMat = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.85, roughness: 0.28 });
        const shield = new THREE.Mesh(shieldGeo, shieldMat);
        euclidGroup.add(shield);

        const scopeGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.45, 24);
        const scopeMat = new THREE.MeshStandardMaterial({ color: 0x1e222d, metalness: 0.35, roughness: 0.4 });
        const scope = new THREE.Mesh(scopeGeo, scopeMat);
        scope.rotation.z = Math.PI / 2;
        scope.position.x = 0.22;
        euclidGroup.add(scope);
      }
    );

    // ==========================================
    // 6. ESTRACK DEEP SPACE K-BAND TELEMETRY LINK
    // ==========================================
    // 1.5M km microwave downlink beam to Earth (75 Mbps, 850 Gbit/day)
    const estrackLinkGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, 0, 0),
      l2Pos,
    ]);
    const estrackLinkMat = new THREE.LineDashedMaterial({
      color: 0x38bdf8,
      dashSize: 0.45,
      gapSize: 0.25,
      transparent: true,
      opacity: 0.75,
    });
    const estrackLinkLine = new THREE.Line(estrackLinkGeo, estrackLinkMat);
    scene.add(estrackLinkLine);

    // ==========================================
    // 7. ANIMATION LOOP & SCREEN PROJECTIONS
    // ==========================================
    let orbitTheta = 0;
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
        const delta = 0.003 * simSpeedRef.current;
        orbitTheta += delta;

        // Earth sidereal rotation & cloud drift
        earthGroup.rotation.y += delta * 0.12;
        cloudMesh.rotation.y += delta * 0.16;

        // Moon slow orbit around Earth
        moonMesh.position.x = moonDistance * Math.sin(orbitTheta * 0.8);
        moonMesh.position.z = moonDistance * Math.cos(orbitTheta * 0.8);
      }

      // Calculate Euclid's position on the L2 Halo orbit
      const euclidPos = calcEuclidPos(orbitTheta);
      euclidGroup.position.copy(euclidPos);

      // SUN-LOCK ORIENTATION:
      // Euclid's protective sunshield always faces -X (towards Sun and Earth)
      // The 1.2m telescope looks out in the perpendicular Y-Z plane to scan extragalactic sky
      const sunDirection = new THREE.Vector3(-1, 0, 0);
      euclidGroup.lookAt(euclidPos.clone().add(sunDirection));

      // Pulse beacon halo and L2 marker
      const t = Date.now() * 0.005;
      haloRing.scale.setScalar(1 + Math.sin(t) * 0.22);
      haloRing.lookAt(camera.position);

      l2Mesh.rotation.y += 0.01;
      l2Mesh.rotation.z += 0.008;
      l2Disk.scale.setScalar(1 + Math.sin(t * 0.8) * 0.15);

      // Update ESTRACK microwave beam connecting Euclid directly to Earth
      estrackLinkGeo.setFromPoints([new THREE.Vector3(0, 0, 0), euclidPos]);
      estrackLinkLine.computeLineDistances();

      // Smooth camera tracking when in "zenith" (Focus Euclid) mode
      if (viewModeRef.current === "zenith") {
        const camOffset = new THREE.Vector3(1.8, 1.2, 1.8);
        camera.position.lerp(euclidPos.clone().add(camOffset), 0.08);
        controls.target.lerp(euclidPos, 0.08);
      }

      // Screen projected tags (updated every 2 frames)
      frameCount++;
      if (frameCount % 2 === 0) {
        setEuclidScreenPos(projectToScreen(euclidPos));
        setEarthScreenPos(projectToScreen(new THREE.Vector3(0, 0, 0)));
        setL2ScreenPos(projectToScreen(l2Pos));
      }

      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    // ==========================================
    // 8. CAMERA VIEW MODES
    // ==========================================
    updateCameraFnRef.current = (mode) => {
      if (mode === "l2") {
        camera.position.set(24, 14, 28);
        controls.target.set(8, 0, 0);
      } else if (mode === "link") {
        // Look along the 1.5 million km ESTRACK link from near Earth towards L2
        camera.position.set(-4, 3, 4);
        controls.target.set(16.5, 0, 0);
      } else if (mode === "zenith") {
        const targetPos = euclidGroup.position.clone();
        camera.position.set(targetPos.x + 2.0, targetPos.y + 1.2, targetPos.z + 2.0);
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

  const currentEpoch = EUCLID_EPOCHS[activeEpoch] || EUCLID_EPOCHS[0];

  return (
    <section className="section mission-section ecl-section psp-section ecl-trajectory-section" id="trajectory">
      <div className="ecl-wrap">
        <div className="psp-section-head mission-section-head ecl-section-header">
          <div className="psp-badge psp-badge-accent mission-badge" style={{ marginBottom: 12 }}>
            <span className="psp-dot pulse accent ecl-dot" />
            <span>{isUk ? "ОРБІТАЛЬНА МЕХАНІКА В ТОЧЦІ L2 · 1.5 МЛН КМ" : "SUN-EARTH L2 LAGRANGIAN DYNAMICS"}</span>
          </div>

          <h2 className="psp-section-title mission-section-title ecl-section-title">
            {isUk ? "3D-Трекер Гало-Орбіти Euclid у Точці Лагранжа L2" : "3D Euclid Sun-Earth L2 Halo Orbit Simulator"}
          </h2>
          <p className="psp-section-sub mission-section-description ecl-section-desc">
            {isUk
              ? "Інтерактивна 3D-візуалізація польоту телескопа Euclid у точці Лагранжа L2. Сонцезахисний екран постійно закриває оптику від Сонця, Землі та Місяця, підтримуючи кріогенну стабільність -140 °C, доки телескоп сканує позагалактичний космос та передає до 850 Гбіт щодня через станції ESTRACK."
              : "Interactive 3D simulation of Euclid's quasi-periodic halo orbit at Sun-Earth L2. The sunshield permanently shields optics from the Sun, Earth, and Moon, sustaining passive cryo-stability at -140 °C while downlinking 850 Gbit daily to ESTRACK 35m antennas."}
          </p>
        </div>

        {/* 3D Canvas Container */}
        <div
          ref={mountRef}
          style={{
            position: "relative",
            width: "100%",
            height: "560px",
            background: "radial-gradient(ellipse at center, #0a0d24 0%, #030712 100%)",
            borderRadius: "16px",
            overflow: "hidden",
            border: "1px solid rgba(99, 102, 241, 0.28)",
            boxShadow: "0 20px 50px rgba(0, 0, 0, 0.75), inset 0 0 60px rgba(99, 102, 241, 0.08)",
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
              background: "rgba(10, 15, 30, 0.88)",
              backdropFilter: "blur(12px)",
              padding: "5px 8px",
              borderRadius: "10px",
              border: "1px solid rgba(99, 102, 241, 0.25)",
            }}
          >
            <button
              type="button"
              onClick={() => handleViewModeChange("l2")}
              style={{
                background: viewMode === "l2" ? "var(--ecl-accent, #6366F1)" : "transparent",
                color: viewMode === "l2" ? "#ffffff" : "#cbd5e1",
                fontWeight: viewMode === "l2" ? 700 : 500,
                border: "none",
                padding: "6px 12px",
                borderRadius: "6px",
                fontSize: "12px",
                cursor: "pointer",
                fontFamily: "var(--font-mono)",
                transition: "all 0.2s ease",
              }}
            >
              {isUk ? "L2 Гало-Орбіта (Огляд)" : "L2 Halo Orbit (Overview)"}
            </button>
            <button
              type="button"
              onClick={() => handleViewModeChange("link")}
              style={{
                background: viewMode === "link" ? "var(--ecl-accent, #6366F1)" : "transparent",
                color: viewMode === "link" ? "#ffffff" : "#cbd5e1",
                fontWeight: viewMode === "link" ? 700 : 500,
                border: "none",
                padding: "6px 12px",
                borderRadius: "6px",
                fontSize: "12px",
                cursor: "pointer",
                fontFamily: "var(--font-mono)",
                transition: "all 0.2s ease",
              }}
            >
              {isUk ? "Земля-L2 Лінк" : "Earth-L2 Link"}
            </button>
            <button
              type="button"
              onClick={() => handleViewModeChange("zenith")}
              style={{
                background: viewMode === "zenith" ? "var(--ecl-accent, #6366F1)" : "transparent",
                color: viewMode === "zenith" ? "#ffffff" : "#cbd5e1",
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
              {isUk ? "Фокус на Euclid" : "Focus Euclid"}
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
                color: "var(--ecl-accent, #6366F1)",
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

          {/* Top-Left Telemetry Overlay HUD */}
          <div
            style={{
              position: "absolute",
              top: 14,
              left: 14,
              zIndex: 10,
              background: "rgba(10, 15, 30, 0.9)",
              backdropFilter: "blur(14px)",
              padding: "16px 20px",
              borderRadius: "12px",
              border: "1px solid rgba(99, 102, 241, 0.3)",
              maxWidth: "340px",
              color: "#fff",
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                fontSize: "11px",
                fontFamily: "var(--font-mono)",
                color: "var(--ecl-accent, #818CF8)",
                letterSpacing: "0.8px",
                fontWeight: 700,
                marginBottom: "8px",
              }}
            >
              {isUk ? "● ТЕЛЕМЕТРІЯ L2 · ESA ESAC & ESTRACK" : "● L2 TELEMETRY · ESA ESAC & ESTRACK"}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px 16px", fontSize: "12px" }}>
              <div>
                <span style={{ color: "var(--text-dim)", display: "block", fontSize: "10px", fontFamily: "var(--font-mono)" }}>
                  {isUk ? "Відстань від Землі:" : "Distance to Earth:"}
                </span>
                <strong style={{ fontFamily: "var(--font-mono)", fontSize: "13px" }}>
                  {isUk ? "1.52 млн км (L2)" : "1.52M km (L2)"}
                </strong>
              </div>
              <div>
                <span style={{ color: "var(--text-dim)", display: "block", fontSize: "10px", fontFamily: "var(--font-mono)" }}>
                  {isUk ? "Орбітальний період:" : "Halo Period:"}
                </span>
                <strong style={{ fontFamily: "var(--font-mono)", fontSize: "13px" }}>
                  {isUk ? "~ 180 діб" : "~ 180 days"}
                </strong>
              </div>
              <div>
                <span style={{ color: "var(--text-dim)", display: "block", fontSize: "10px", fontFamily: "var(--font-mono)" }}>
                  {isUk ? "Швидкість K-Band:" : "ESTRACK Downlink:"}
                </span>
                <strong style={{ fontFamily: "var(--font-mono)", fontSize: "13px", color: "var(--ecl-cyan, #38BDF8)" }}>
                  75 Mbps (26 GHz)
                </strong>
              </div>
              <div>
                <span style={{ color: "var(--text-dim)", display: "block", fontSize: "10px", fontFamily: "var(--font-mono)" }}>
                  {isUk ? "Добовий обсяг даних:" : "Daily Data Volume:"}
                </span>
                <strong style={{ fontFamily: "var(--font-mono)", fontSize: "13px", color: "var(--ecl-gold, #F59E0B)" }}>
                  {isUk ? "~ 850 Gbit / день" : "~ 850 Gbit / day"}
                </strong>
              </div>
              <div>
                <span style={{ color: "var(--text-dim)", display: "block", fontSize: "10px", fontFamily: "var(--font-mono)" }}>
                  {isUk ? "Температура оптики:" : "Optics Temp:"}
                </span>
                <strong style={{ fontFamily: "var(--font-mono)", fontSize: "13px", color: "#38BDF8" }}>
                  -140 °C (133 K)
                </strong>
              </div>
              <div>
                <span style={{ color: "var(--text-dim)", display: "block", fontSize: "10px", fontFamily: "var(--font-mono)" }}>
                  {isUk ? "Стабільність вібрацій:" : "Pointing Jitter:"}
                </span>
                <strong style={{ fontFamily: "var(--font-mono)", fontSize: "13px", color: "#10B981" }}>
                  {isUk ? "< 25 mas (Холодний газ)" : "< 25 mas (Cold Gas)"}
                </strong>
              </div>
            </div>

            {/* Status Pill */}
            <div
              style={{
                marginTop: "12px",
                padding: "8px 10px",
                borderRadius: "6px",
                background: "rgba(16, 185, 129, 0.15)",
                border: "1px solid rgba(16, 185, 129, 0.4)",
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
                  background: "#10B981",
                  boxShadow: "0 0 10px #10B981",
                }}
              />
              <span style={{ fontSize: "11px", fontFamily: "var(--font-mono)", fontWeight: 600 }}>
                {isUk ? "СТАТУС: НОМІНАЛЬНИЙ ОГЛЯД СТЕП-ЕНД-СТЕЙР" : "STATUS: NOMINAL STEP-AND-STARE SURVEY"}
              </span>
            </div>
          </div>

          {/* Floating Screen-Space Tags over 3D Entities */}
          {euclidScreenPos.visible && viewMode !== "zenith" && (
            <div
              style={{
                position: "absolute",
                left: euclidScreenPos.x,
                top: euclidScreenPos.y,
                transform: "translate(-50%, -135%)",
                pointerEvents: "none",
                zIndex: 12,
                whiteSpace: "nowrap",
                background: "rgba(10, 15, 30, 0.9)",
                border: "1px solid rgba(99, 102, 241, 0.7)",
                boxShadow: "0 0 14px rgba(99, 102, 241, 0.45)",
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
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--ecl-accent, #6366F1)" }} />
              <span>{isUk ? "🛰️ Euclid (Гало-орбіта L2)" : "🛰️ Euclid (L2 Halo Orbit)"}</span>
            </div>
          )}

          {earthScreenPos.visible && (
            <div
              style={{
                position: "absolute",
                left: earthScreenPos.x,
                top: earthScreenPos.y,
                transform: "translate(-50%, -135%)",
                pointerEvents: "none",
                zIndex: 12,
                whiteSpace: "nowrap",
                background: "rgba(10, 15, 30, 0.9)",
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
              <span>{isUk ? "🌍 Земля & Станції ESTRACK" : "🌍 Earth & ESTRACK 35m"}</span>
            </div>
          )}

          {l2ScreenPos.visible && (
            <div
              style={{
                position: "absolute",
                left: l2ScreenPos.x,
                top: l2ScreenPos.y,
                transform: "translate(-50%, 60%)",
                pointerEvents: "none",
                zIndex: 12,
                whiteSpace: "nowrap",
                background: "rgba(99, 102, 241, 0.25)",
                backdropFilter: "blur(8px)",
                border: "1px solid rgba(129, 140, 248, 0.5)",
                color: "#c7d2fe",
                padding: "3px 8px",
                borderRadius: "6px",
                fontSize: "10px",
                fontFamily: "var(--font-mono)",
                fontWeight: 600,
              }}
            >
              {isUk ? "📍 Точка Лагранжа L2 (~1.5 млн км)" : "📍 Lagrange Point L2 (~1.5M km)"}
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
              background: "rgba(10, 15, 30, 0.82)",
              backdropFilter: "blur(10px)",
              padding: "6px 14px",
              borderRadius: "20px",
              border: "1px solid rgba(99, 102, 241, 0.25)",
              fontSize: "11px",
              fontFamily: "var(--font-mono)",
              color: "#cbd5e1",
              pointerEvents: "none",
            }}
          >
            <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#818CF8" }} />
              <span>{isUk ? "Гало-орбіта L2 (квазіперіод ~180 діб)" : "L2 Halo Orbit (~180 day period)"}</span>
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#38BDF8" }} />
              <span>{isUk ? "K-Band Downlink (ESA ESTRACK 75 Мбіт/с)" : "K-Band Downlink (ESTRACK 75 Mbps)"}</span>
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#F59E0B" }} />
              <span>{isUk ? "Сонцезахисний екран (Sun-Lock 24/7)" : "Sunshield Sun-Lock (Passive -140°C)"}</span>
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
            background: "rgba(10, 15, 30, 0.65)",
            border: "1px solid rgba(99, 102, 241, 0.2)",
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
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--ecl-accent, #6366F1)" }} />
              <h3 style={{ margin: 0, fontSize: "15px", fontFamily: "var(--font-display)", color: "#fff" }}>
                {isUk ? "Хронологія польоту та ключові віхи місії Euclid" : "Flight Timeline & Euclid Mission Milestones"}
              </h3>
            </div>
            <span style={{ fontSize: "11px", fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
              {isUk ? "Точка Лагранжа L2 · 6-річна космологічна програма" : "Sun-Earth L2 · 6-Year Cosmological Survey"}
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
            {EUCLID_EPOCHS.map((epoch, idx) => (
              <button
                key={epoch.year}
                type="button"
                onClick={() => setActiveEpoch(idx)}
                style={{
                  background:
                    activeEpoch === idx
                      ? "linear-gradient(135deg, rgba(99, 102, 241, 0.3) 0%, rgba(129, 140, 248, 0.15) 100%)"
                      : "rgba(255,255,255,0.04)",
                  border:
                    activeEpoch === idx
                      ? "1px solid var(--ecl-accent, #6366F1)"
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
                <div style={{ fontSize: "11px", fontWeight: 700, color: "var(--ecl-accent, #818CF8)" }}>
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
              border: "1px solid rgba(99, 102, 241, 0.2)",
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
                  color: "var(--ecl-accent, #818CF8)",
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
                <strong style={{ fontSize: "12px", fontFamily: "var(--font-mono)", color: "var(--ecl-cyan, #38BDF8)" }}>
                  {isUk ? currentEpoch.speedUk : currentEpoch.speedEn}
                </strong>
              </div>
              <div>
                <span style={{ fontSize: "10px", fontFamily: "var(--font-mono)", color: "var(--text-dim)", display: "block" }}>
                  {isUk ? "Статус місії:" : "Mission Scope:"}
                </span>
                <strong style={{ fontSize: "12px", fontFamily: "var(--font-mono)", color: "var(--ecl-gold, #F59E0B)" }}>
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
