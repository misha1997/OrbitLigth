import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader";

const SDO_EPOCHS = [
  {
    year: "2010",
    dateUk: "11 лютого 2010",
    dateEn: "11 Feb 2010",
    titleUk: "Старт Atlas V 401 та виведення на GEO",
    titleEn: "Atlas V 401 Launch & Geosynchronous Insertion",
    bodyUk: "Ракета Atlas V з мису Канаверал вивела 3.1-тонну обсерваторію на похилу геосинхронну орбіту з постійним радіозв'язком.",
    bodyEn: "Atlas V 401 lifted off from Cape Canaveral SLC-41, delivering SDO into its dedicated inclined geosynchronous orbit.",
    speedUk: "10.2 км/с на перехідній дузі",
    speedEn: "10.2 km/s transfer burn",
    distUk: "Висота: 35 789 км",
    distEn: "Altitude: 35,789 km",
  },
  {
    dateUk: "21 квітня 2010",
    year: "2010 FL",
    dateEn: "21 Apr 2010",
    titleUk: "First Light: Революція сонячної 4K-відеології",
    titleEn: "First Light: The Solar 4K Revolution",
    bodyUk: "Оприлюднено перші кадри телескопів AIA та HMI — небачена роздільність показала народження петель магнітного поля кожні 12 секунд.",
    bodyEn: "NASA released SDO First Light frames, inaugurating continuous 4K coronal loops and magnetograms every 12 seconds.",
    speedUk: "3.07 км/с (GEO швидкість)",
    speedEn: "3.07 km/s (GEO speed)",
    distUk: "Кадрів: 4096×4096 пікс.",
    distEn: "Frames: 4096×4096 px",
  },
  {
    year: "2012",
    dateUk: "5–6 червня 2012",
    dateEn: "5–6 Jun 2012",
    titleUk: "Історичний транзит Венери перед Сонцем",
    titleEn: "Historic Transit of Venus Across the Sun",
    bodyUk: "SDO зафіксував проходження Венери диском Сонця у всіх 10 спектральних лініях. Наступний такий транзит відбудеться лише у 2117 році.",
    bodyEn: "SDO imaged the rare 2012 Venus transit in all EUV wavelengths, calibrating instrument spatial alignment.",
    speedUk: "Транзит: 6 год 40 хв",
    speedEn: "Transit: 6h 40m",
    distUk: "Венера: 43 млн км",
    distEn: "Venus: 43M km",
  },
  {
    year: "2014",
    dateUk: "Жовтень 2014",
    dateEn: "October 2014",
    titleUk: "Гігантська активна область AR 12192 (Спалахи X3.1)",
    titleEn: "Monster Sunspot AR 12192 (X3.1 Flares)",
    bodyUk: "Найбільша пляма за 24 роки розміром з Юпітер згенерувала серію екстремальних X-спалахів, детально вивчених магнітометром HMI.",
    bodyEn: "The largest sunspot in 24 years erupted with multiple monster X-class flares, fully mapped by HMI magnetograms.",
    speedUk: "Потоки: >2000 км/с",
    speedEn: "Flows: >2,000 km/s",
    distUk: "Діаметр плями: 125 000 км",
    distEn: "Spot size: 125,000 km",
  },
  {
    year: "2017",
    dateUk: "21 серпня 2017",
    dateEn: "21 Aug 2017",
    titleUk: "Орбітальне затемнення та «Great American Eclipse»",
    titleEn: "Orbital Lunar Transit & Great American Eclipse",
    bodyUk: "SDO спостерігав проходження Місяця перед Сонцем одночасно з повним затемненням над Північною Америкою.",
    bodyEn: "From its geosynchronous vantage, SDO tracked the Moon crossing the solar corona during the US total eclipse.",
    speedUk: "3.07 км/с кругова",
    speedEn: "3.07 km/s circular",
    distUk: "Кадрів за місію: >300 млн",
    distEn: "Mission frames: >300M",
  },
  {
    year: "2024–2026+",
    dateUk: "2024–2026+",
    dateEn: "2024–2026+",
    titleUk: "Пік 25-го циклу та синергія з Parker і SOHO",
    titleEn: "Solar Cycle 25 Peak & Heliophysics Fleet Synergy",
    bodyUk: "SDO передав понад 450 мільйонів наукових зображень, служачи головним оком людства за найвищою спалаховою активністю Сонця.",
    bodyEn: "SDO surpassed 450 million raw science frames, synchronizing 24/7 space weather forecasting with Parker and SOHO.",
    speedUk: "Постійний потік: 130 Мбіт/с",
    speedEn: "Continuous feed: 130 Mbps",
    distUk: "Даних: 1.5 ТБ щодоби",
    distEn: "Data: 1.5 TB / day",
  },
];

export default function SdoTrajectory({ isUk }) {
  const mountRef = useRef(null);
  const [activeEpoch, setActiveEpoch] = useState(5);
  const [viewMode, setViewMode] = useState("geo"); // "geo", "boresight", "ground_link"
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
    scene.fog = new THREE.FogExp2(0x060714, 0.0004);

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
    controls.maxDistance = 600;

    const textureLoader = new THREE.TextureLoader();

    // ==========================================
    // 1. DEEP SPACE STARFIELD
    // ==========================================
    const starCount = 2400;
    const starGeo = new THREE.BufferGeometry();
    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 1400;
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 1400;
      starPositions[i * 3 + 2] = (Math.random() - 0.5) * 1400;
      const brightness = 0.6 + Math.random() * 0.4;
      starColors[i * 3] = brightness;
      starColors[i * 3 + 1] = brightness * (0.92 + Math.random() * 0.08);
      starColors[i * 3 + 2] = brightness;
    }
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    starGeo.setAttribute("color", new THREE.BufferAttribute(starColors, 3));
    const starMat = new THREE.PointsMaterial({ size: 1.4, vertexColors: true, transparent: true, opacity: 0.85 });
    const starField = new THREE.Points(starGeo, starMat);
    scene.add(starField);

    // ==========================================
    // 2. EARTH AT ORIGIN (0, 0, 0)
    // ==========================================
    const earthRadius = 3.6;
    const earthGroup = new THREE.Group();
    scene.add(earthGroup);

    const earthTexture = textureLoader.load("/textures/earth.jpg");
    earthTexture.colorSpace = THREE.SRGBColorSpace;
    const earthCloudsTexture = textureLoader.load("/textures/earth_clouds.jpg");
    earthCloudsTexture.colorSpace = THREE.SRGBColorSpace;

    const earthGeo = new THREE.SphereGeometry(earthRadius, 64, 64);
    const earthMat = new THREE.MeshStandardMaterial({
      map: earthTexture,
      roughness: 0.35,
      metalness: 0.05,
      emissive: new THREE.Color(0x1d4ed8),
      emissiveIntensity: 0.28,
    });
    const earthMesh = new THREE.Mesh(earthGeo, earthMat);
    earthGroup.add(earthMesh);

    // Earth Atmosphere Clouds
    const cloudGeo = new THREE.SphereGeometry(earthRadius * 1.018, 64, 64);
    const cloudMat = new THREE.MeshStandardMaterial({
      map: earthCloudsTexture,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const cloudMesh = new THREE.Mesh(cloudGeo, cloudMat);
    earthGroup.add(cloudMesh);

    // Atmospheric Blue Rayleigh Glow
    const atmosGeo = new THREE.SphereGeometry(earthRadius * 1.06, 48, 48);
    const atmosMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.35,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
    });
    const atmosMesh = new THREE.Mesh(atmosGeo, atmosMat);
    earthGroup.add(atmosMesh);

    // Realistic Textured Moon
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
    moonMesh.position.set(7.5, 0, 0);
    moonGroup.add(moonMesh);

    // Moon Orbit Line
    const moonOrbitPoints = [];
    for (let i = 0; i <= 64; i++) {
      const theta = (i / 64) * Math.PI * 2;
      moonOrbitPoints.push(new THREE.Vector3(7.5 * Math.cos(theta), 0, 7.5 * Math.sin(theta)));
    }
    const moonOrbitGeo = new THREE.BufferGeometry().setFromPoints(moonOrbitPoints);
    const moonOrbitMat = new THREE.LineBasicMaterial({ color: 0x334155, transparent: true, opacity: 0.35 });
    moonGroup.add(new THREE.Line(moonOrbitGeo, moonOrbitMat));

    // White Sands Ground Station Marker in New Mexico (32.4° N, 106.5° W)
    // On Earth sphere of radius 3.6:
    const wsLat = (32.4 * Math.PI) / 180;
    const wsLon = (-106.5 * Math.PI) / 180;
    const wsPos = new THREE.Vector3(
      earthRadius * Math.cos(wsLat) * Math.sin(wsLon),
      earthRadius * Math.sin(wsLat),
      earthRadius * Math.cos(wsLat) * Math.cos(wsLon)
    );

    const wsPinGeo = new THREE.SphereGeometry(0.12, 16, 16);
    const wsPinMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    const wsPin = new THREE.Mesh(wsPinGeo, wsPinMat);
    wsPin.position.copy(wsPos);
    earthGroup.add(wsPin);

    // White Sands Radar Ground Ring
    const wsRingGeo = new THREE.RingGeometry(0.18, 0.28, 24);
    const wsRingMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide, transparent: true, opacity: 0.75 });
    const wsRing = new THREE.Mesh(wsRingGeo, wsRingMat);
    wsRing.position.copy(wsPos);
    wsRing.lookAt(0, 0, 0);
    earthGroup.add(wsRing);

    // ==========================================
    // 3. SUN AT DISTANT HELIOCENTRIC VECTOR
    // ==========================================
    const sunPos = new THREE.Vector3(-140, 15, 0);
    const sunRadius = 9.5;
    const sunGeo = new THREE.SphereGeometry(sunRadius, 48, 48);
    const sunTex = textureLoader.load("/textures/sun.jpg");
    sunTex.colorSpace = THREE.SRGBColorSpace;
    const sunMat = new THREE.MeshBasicMaterial({ map: sunTex });
    const sunMesh = new THREE.Mesh(sunGeo, sunMat);
    sunMesh.position.copy(sunPos);
    scene.add(sunMesh);

    // Solar Corona Atmosphere
    const coronaGeo = new THREE.SphereGeometry(sunRadius * 1.35, 32, 32);
    const coronaMat = new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      transparent: true,
      opacity: 0.28,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
    });
    const coronaMesh = new THREE.Mesh(coronaGeo, coronaMat);
    coronaMesh.position.copy(sunPos);
    scene.add(coronaMesh);

    // ==========================================
    // 4. SCIENTIFIC INCLINED GEOSYNCHRONOUS ORBIT (GEO, 28.5°)
    // ==========================================
    // SDO is in an inclined circular orbit of radius R = 42,164 km (scaled to 19.5 units).
    // Inclination i = 28.5 degrees (~0.497 rad) relative to Earth's equatorial plane.
    const orbitRadius = 19.5;
    const inclination = (28.5 * Math.PI) / 180;

    const calcSdoPos = (angle) => {
      // Base circular orbit tilted by 28.5 degrees
      const x = orbitRadius * Math.cos(angle);
      const y = orbitRadius * Math.sin(angle) * Math.sin(inclination);
      const z = orbitRadius * Math.sin(angle) * Math.cos(inclination);
      return new THREE.Vector3(x, y, z);
    };

    const orbitPoints = [];
    const orbitSegments = 200;
    for (let i = 0; i <= orbitSegments; i++) {
      const theta = (i / orbitSegments) * Math.PI * 2;
      orbitPoints.push(calcSdoPos(theta));
    }
    const orbitGeo = new THREE.BufferGeometry().setFromPoints(orbitPoints);
    const orbitMat = new THREE.LineBasicMaterial({ color: 0xf59e0b, linewidth: 2 });
    const orbitLine = new THREE.Line(orbitGeo, orbitMat);
    scene.add(orbitLine);

    // Equatorial Reference Wireframe (Subtle grey grid showing the 28.5° tilt)
    const eqPoints = [];
    for (let i = 0; i <= 100; i++) {
      const a = (i / 100) * Math.PI * 2;
      eqPoints.push(new THREE.Vector3(orbitRadius * Math.cos(a), 0, orbitRadius * Math.sin(a)));
    }
    const eqGeo = new THREE.BufferGeometry().setFromPoints(eqPoints);
    const eqMat = new THREE.LineDashedMaterial({ color: 0x475569, dashSize: 1.5, gapSize: 1.2, transparent: true, opacity: 0.45 });
    const eqLine = new THREE.Line(eqGeo, eqMat);
    eqLine.computeLineDistances();
    scene.add(eqLine);

    // ==========================================
    // 5. SDO SPACECRAFT MODEL CONTAINER & DRACO LOADER
    // ==========================================
    const sdoGroup = new THREE.Group();
    scene.add(sdoGroup);

    const sdoModelContainer = new THREE.Group();
    sdoGroup.add(sdoModelContainer);

    // Detailed Procedural Fallback Model (Wingspan: ~1.2 units)
    const createProceduralSdo = () => {
      const g = new THREE.Group();
      // Central Gold MLI Bus
      const busGeo = new THREE.BoxGeometry(0.35, 0.35, 0.35);
      const busMat = new THREE.MeshStandardMaterial({
        color: 0xf59e0b,
        metalness: 0.85,
        roughness: 0.25,
        emissive: new THREE.Color(0xb45309),
        emissiveIntensity: 0.35,
      });
      g.add(new THREE.Mesh(busGeo, busMat));

      // Optical Bench with AIA & HMI Tubes (+Z pointing to Sun)
      const benchGeo = new THREE.BoxGeometry(0.36, 0.36, 0.04);
      const benchMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.7 });
      const bench = new THREE.Mesh(benchGeo, benchMat);
      bench.position.set(0, 0, 0.2);
      g.add(bench);

      // AIA 4-Telescope Cluster pointing +Z
      const aiaGeo = new THREE.CylinderGeometry(0.035, 0.035, 0.2, 12);
      aiaGeo.rotateX(Math.PI / 2);
      const aiaMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.6 });
      [ [0.07, 0.07, 0.28], [-0.07, 0.07, 0.28], [0.07, -0.07, 0.28], [-0.07, -0.07, 0.28] ].forEach((p) => {
        const tube = new THREE.Mesh(aiaGeo, aiaMat);
        tube.position.set(...p);
        g.add(tube);
      });

      // Twin Solar Array Wings (Total wingspan: 1.25 units along X)
      const wingGeo = new THREE.BoxGeometry(0.42, 0.20, 0.015);
      const wingMat = new THREE.MeshStandardMaterial({
        color: 0x2563eb,
        metalness: 0.7,
        roughness: 0.2,
        emissive: new THREE.Color(0x1d4ed8),
        emissiveIntensity: 0.45,
      });
      const wing1 = new THREE.Mesh(wingGeo, wingMat);
      wing1.position.set(0.42, 0, -0.05);
      g.add(wing1);
      const wing2 = new THREE.Mesh(wingGeo, wingMat);
      wing2.position.set(-0.42, 0, -0.05);
      g.add(wing2);

      // Ka-Band Dish Antenna on boom
      const dishGeo = new THREE.CylinderGeometry(0.09, 0.02, 0.04, 16);
      const dishMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3 });
      const dish = new THREE.Mesh(dishGeo, dishMat);
      dish.position.set(0, 0.28, 0);
      g.add(dish);

      return g;
    };

    sdoModelContainer.add(createProceduralSdo());

    // Load High-Resolution Authentic SDO 3D Model with DRACOLoader
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath("/draco/");
    const gltfLoader = new GLTFLoader();
    gltfLoader.setDRACOLoader(dracoLoader);

    gltfLoader.load(
      "/sdo/models/sdo.glb",
      (gltf) => {
        const rawModel = gltf.scene;

        const bounds = new THREE.Box3();
        rawModel.traverse((child) => {
          if (child.isMesh) {
            bounds.expandByObject(child);
            if (child.material) {
              child.castShadow = true;
              child.receiveShadow = true;
              const mats = Array.isArray(child.material) ? child.material : [child.material];
              mats.forEach((m) => {
                m.roughness = 0.32;
                m.metalness = Math.min(m.metalness || 0.4, 0.75);
                if (m.color) {
                  m.emissive = m.color.clone();
                  m.emissiveIntensity = 0.28;
                }
              });
            }
          }
        });

        const sphere = bounds.getBoundingSphere(new THREE.Sphere());
        const centered = new THREE.Group();
        if (sphere.radius > 0) {
          centered.position.copy(sphere.center).negate();
        }
        centered.add(rawModel);

        const normalized = new THREE.Group();
        if (sphere.radius > 0) {
          // Normalize to wingspan ~1.35 units on orbit
          normalized.scale.setScalar(1.35 / sphere.radius);
        }
        normalized.add(centered);

        sdoModelContainer.clear();
        sdoModelContainer.add(normalized);
      },
      undefined,
      (err) => {
        console.warn("Using procedural SDO fallback:", err);
      }
    );

    // ==========================================
    // 6. CONTINUOUS KA-BAND DOWNLINK BEAM (SDO to White Sands)
    // ==========================================
    const beamGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]);
    const beamMat = new THREE.LineDashedMaterial({
      color: 0x38bdf8,
      dashSize: 0.8,
      gapSize: 0.5,
      transparent: true,
      opacity: 0.9,
    });
    const telemetryBeam = new THREE.Line(beamGeo, beamMat);
    scene.add(telemetryBeam);

    // ==========================================
    // 7. SPACE ILLUMINATION & LIGHTS
    // ==========================================
    // Primary solar directional sunlight
    const sunDirLight = new THREE.DirectionalLight(0xfffaed, 3.6);
    sunDirLight.position.copy(sunPos);
    scene.add(sunDirLight);

    // Clean white ambient light
    const ambientLight = new THREE.AmbientLight(0xffffff, 2.0);
    scene.add(ambientLight);

    // Earth fill light
    const earthFillLight = new THREE.DirectionalLight(0xe0f2fe, 1.4);
    earthFillLight.position.set(20, 25, 20);
    scene.add(earthFillLight);

    // Camera view perspectives
    const applyCameraView = (mode) => {
      if (mode === "geo") {
        camera.position.set(24, 16, 26);
        controls.target.set(0, 0, 0);
      } else if (mode === "boresight") {
        // Look along SDO optical bench boresight directly at the Sun!
        camera.position.set(orbitRadius + 4, 3, 4);
        controls.target.copy(sunPos);
      } else if (mode === "ground_link") {
        // Focus close-up on Earth and White Sands telemetry receiver
        camera.position.set(6, 4, 7);
        controls.target.copy(wsPos);
      }
      controls.update();
    };

    updateCameraFnRef.current = applyCameraView;
    applyCameraView(viewMode);

    let animationId;
    const clock = new THREE.Clock();

    const animate = () => {
      animationId = requestAnimationFrame(animate);

      const delta = clock.getDelta();
      const elapsed = clock.getElapsedTime() * (isPlayingRef.current ? simSpeedRef.current : 0);

      // Rotate Earth (1 full sidereal rotation) & Moon orbit
      earthMesh.rotation.y += delta * 0.12;
      cloudMesh.rotation.y += delta * 0.15;
      moonGroup.rotation.y = elapsed * 0.08;

      // SDO Orbit Motion along Geosynchronous Path
      const orbitSpeedFactor = 0.25;
      const angle = elapsed * orbitSpeedFactor;
      const sdoCurrentPos = calcSdoPos(angle);
      sdoGroup.position.copy(sdoCurrentPos);

      // SDO continuous Sun-pointing attitude lock
      sdoGroup.lookAt(sunPos.x, sunPos.y, sunPos.z);

      // White Sands current position (rotates with Earth!)
      const currentWsPos = wsPos.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), earthMesh.rotation.y);

      // Update Ka-band radio beam between SDO and White Sands
      const beamPositions = new Float32Array([
        sdoGroup.position.x, sdoGroup.position.y, sdoGroup.position.z,
        currentWsPos.x, currentWsPos.y, currentWsPos.z,
      ]);
      beamGeo.setAttribute("position", new THREE.BufferAttribute(beamPositions, 3));
      telemetryBeam.computeLineDistances();
      beamMat.dashSize = 0.8 + Math.sin(clock.getElapsedTime() * 8) * 0.2;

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

  useEffect(() => {
    if (updateCameraFnRef.current) {
      updateCameraFnRef.current(viewMode);
    }
  }, [viewMode]);

  const currentEpoch = SDO_EPOCHS[activeEpoch] || SDO_EPOCHS[0];

  return (
    <div className="sdo-trajectory-view">
      <div
        className="sdo-glass-panel"
        style={{
          padding: 0,
          position: "relative",
          borderRadius: 18,
          overflow: "hidden",
          border: "1px solid var(--sdo-border)",
          boxShadow: "0 12px 48px rgba(0, 0, 0, 0.85)",
        }}
      >
      {/* Top Controls Header */}
        <div
          style={{
            position: "absolute",
            top: 16,
            left: 18,
            right: 18,
            zIndex: 10,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 10,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              background: "rgba(10, 12, 26, 0.85)",
              backdropFilter: "blur(12px)",
              padding: "6px 14px",
              borderRadius: 8,
              border: "1px solid rgba(245, 158, 11, 0.3)",
              fontSize: 11,
              fontFamily: "var(--font-mono)",
              color: "#f59e0b",
              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              gap: 8,
              pointerEvents: "auto",
            }}
          >
            <span className="psp-dot pulse gold" />
            <span>{isUk ? "РЕАЛІСТИЧНА 3D-МЕХАНІКА GEO-ОРБІТИ (28.5° TILT)" : "3D REALISTIC GEO ORBIT (28.5° INCLINATION)"}</span>
          </div>

          {/* Perspective View Buttons */}
          <div style={{ display: "flex", gap: 8, pointerEvents: "auto" }}>
            <button
              type="button"
              className={`psp-preset-btn ${viewMode === "geo" ? "active" : ""}`}
              onClick={() => setViewMode("geo")}
              style={{ fontSize: 11, padding: "6px 12px", borderRadius: 6 }}
            >
              {isUk ? "GEO Орбіта (Огляд)" : "GEO Overview"}
            </button>
            <button
              type="button"
              className={`psp-preset-btn ${viewMode === "boresight" ? "active" : ""}`}
              onClick={() => setViewMode("boresight")}
              style={{ fontSize: 11, padding: "6px 12px", borderRadius: 6 }}
            >
              {isUk ? "Погляд на Сонце (AIA)" : "Sun Boresight"}
            </button>
            <button
              type="button"
              className={`psp-preset-btn ${viewMode === "ground_link" ? "active" : ""}`}
              onClick={() => setViewMode("ground_link")}
              style={{ fontSize: 11, padding: "6px 12px", borderRadius: 6 }}
            >
              {isUk ? "White Sands (Ka-Band)" : "White Sands Link"}
            </button>
            <button
              type="button"
              className="psp-preset-btn"
              onClick={() => setIsPlaying(!isPlaying)}
              style={{ fontSize: 11, padding: "6px 10px", borderRadius: 6 }}
            >
              {isPlaying ? "⏸" : "▶"}
            </button>
            <button
              type="button"
              className="psp-preset-btn"
              onClick={() => setSimSpeed(simSpeed === 1 ? 2.5 : 1)}
              style={{ fontSize: 11, padding: "6px 10px", borderRadius: 6 }}
            >
              {simSpeed}x
            </button>
          </div>
        </div>

        {/* Live Telemetry Overlay Card */}
        <div
          style={{
            position: "absolute",
            top: 70,
            left: 18,
            zIndex: 10,
            background: "rgba(9, 11, 24, 0.88)",
            backdropFilter: "blur(14px)",
            padding: "14px 18px",
            borderRadius: 12,
            border: "1px solid rgba(245, 158, 11, 0.25)",
            fontFamily: "var(--font-mono)",
            fontSize: 11.5,
            lineHeight: 1.6,
            maxWidth: 320,
            boxShadow: "0 8px 30px rgba(0, 0, 0, 0.7)",
          }}
        >
          <div style={{ color: "#f59e0b", fontWeight: 700, borderBottom: "1px solid rgba(245, 158, 11, 0.2)", paddingBottom: 6, marginBottom: 8, display: "flex", justifyContent: "space-between" }}>
            <span>ТЕЛЕМЕТРІЯ ОРБІТИ GEO</span>
            <span>SDO // WHITE SANDS</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: "4px 12px" }}>
            <span style={{ color: "#94a3b8" }}>{isUk ? "Висота орбіти:" : "Orbital Altitude:"}</span>
            <span style={{ color: "#fff", fontWeight: 700 }}>35,789 km (GEO)</span>

            <span style={{ color: "#94a3b8" }}>{isUk ? "Нахил орбіти:" : "Inclination:"}</span>
            <span style={{ color: "#f59e0b", fontWeight: 700 }}>28.5° to Equator</span>

            <span style={{ color: "#94a3b8" }}>{isUk ? "Швидкість польоту:" : "Orbital Speed:"}</span>
            <span style={{ color: "#38bdf8", fontWeight: 700 }}>3.07 km/s (11,050 km/h)</span>

            <span style={{ color: "#94a3b8" }}>{isUk ? "Період обертання:" : "Orbital Period:"}</span>
            <span style={{ color: "#fff", fontWeight: 700 }}>23h 56m (1 доба)</span>

            <span style={{ color: "#94a3b8" }}>{isUk ? "Ka-band радіолінк:" : "Ka-band Downlink:"}</span>
            <span style={{ color: "#38bdf8", fontWeight: 700 }}>130 Mbps (Continuous)</span>

            <span style={{ color: "#94a3b8" }}>{isUk ? "Добовий потік даних:" : "Daily Data Volume:"}</span>
            <span style={{ color: "#f59e0b", fontWeight: 700 }}>~1.5 TB / day (4K RAW)</span>

            <span style={{ color: "#94a3b8" }}>{isUk ? "Точність орієнтації:" : "Pointing Jitter:"}</span>
            <span style={{ color: "#10b981", fontWeight: 700 }}>&lt; 0.1 arcsec (Ultra)</span>
          </div>
        </div>

        {/* 3D WebGL Canvas */}
        <div ref={mountRef} style={{ width: "100%", height: 530, display: "block" }} />

        {/* Bottom Hint */}
        <div
          style={{
            position: "absolute",
            bottom: 12,
            right: 18,
            fontSize: 10.5,
            fontFamily: "var(--font-mono)",
            color: "#64748b",
            background: "rgba(10, 12, 24, 0.75)",
            padding: "4px 10px",
            borderRadius: 6,
            pointerEvents: "none",
          }}
        >
          {isUk ? "■ Ліва кнопка: 360° обертання · Коліщатко: Zoom (до 0.8) · Права кнопка: панорама" : "■ Left click: 360° orbit · Scroll: Zoom (to 0.8) · Right click: pan"}
        </div>
      </div>

      {/* Historical Milestones & Scrubber Bar */}
      <div style={{ marginTop: 22 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12, fontSize: 11, fontFamily: "var(--font-mono)" }}>
          <span style={{ color: "#f59e0b", fontWeight: 700 }}>{isUk ? "ІСТОРИЧНІ ЕПОХИ ТРАЄКТОРІЇ ТА НАУКОВІ ВІХИ SDO" : "SDO HISTORICAL MILESTONES & DISPATCHES"}</span>
          <span style={{ color: "#94a3b8" }}>{isUk ? "Орбітальна швидкість: 3.07 км/с" : "Orbital Velocity: 3.07 km/s"}</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: 8, marginBottom: 16 }}>
          {SDO_EPOCHS.map((ep, idx) => {
            const isActive = activeEpoch === idx;
            return (
              <button
                key={ep.year}
                type="button"
                className={`sdo-epoch-btn ${isActive ? "active" : ""}`}
                onClick={() => setActiveEpoch(idx)}
              >
                <div style={{ fontWeight: 800, color: isActive ? "#f59e0b" : "#fff", marginBottom: 2 }}>{ep.year}</div>
                <div style={{ fontSize: 10, color: "#94a3b8", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  {isUk ? ep.titleUk : ep.titleEn}
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Milestone Detail Banner */}
        <div
          style={{
            background: "rgba(18, 20, 39, 0.75)",
            border: "1px solid rgba(245, 158, 11, 0.2)",
            borderRadius: 12,
            padding: "16px 20px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 16,
          }}
        >
          <div>
            <div style={{ fontSize: 12, color: "#f59e0b", fontFamily: "var(--font-mono)", fontWeight: 700, marginBottom: 4 }}>
              {isUk ? currentEpoch.dateUk : currentEpoch.dateEn} • {isUk ? currentEpoch.titleUk : currentEpoch.titleEn}
            </div>
            <div style={{ fontSize: 13, color: "#cbd5e1", maxWidth: 780, lineHeight: 1.5 }}>
              {isUk ? currentEpoch.bodyUk : currentEpoch.bodyEn}
            </div>
          </div>
          <div style={{ display: "flex", gap: 16, fontFamily: "var(--font-mono)", fontSize: 11 }}>
            <div style={{ background: "rgba(10, 12, 24, 0.8)", padding: "8px 12px", borderRadius: 8, border: "1px solid rgba(245, 158, 11, 0.15)" }}>
              <div style={{ color: "#64748b" }}>{isUk ? "ШВИДКІСТЬ" : "VELOCITY"}</div>
              <div style={{ color: "#fff", fontWeight: 700 }}>{isUk ? currentEpoch.speedUk : currentEpoch.speedEn}</div>
            </div>
            <div style={{ background: "rgba(10, 12, 24, 0.8)", padding: "8px 12px", borderRadius: 8, border: "1px solid rgba(245, 158, 11, 0.15)" }}>
              <div style={{ color: "#64748b" }}>{isUk ? "МЕТРИКА" : "METRIC"}</div>
              <div style={{ color: "#f59e0b", fontWeight: 700 }}>{isUk ? currentEpoch.distUk : currentEpoch.distEn}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
