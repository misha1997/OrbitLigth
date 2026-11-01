import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import * as THREE from "three";

const EPOCHS = [
  {
    progress: 0.0,
    year: "2006",
    labelShortEn: "Launch",
    labelShortUk: "Старт",
    titleEn: "Launch & Earth Departure",
    titleUk: "Старт і відліт від Землі",
    dateEn: "19 Jan 2006",
    dateUk: "19 січня 2006",
    speed: "16.26 km/s",
    dist: "1.0 AU",
    coords: "X: +1.0 AU / Y: 0.0 AU",
    footLabelEn: "Velocity",
    footLabelUk: "Швидкість",
    footVal: "16.2 km/s",
    statusEn: "Nominal TLI",
    statusUk: "Номінальний TLI",
    bodyEn:
      "Atlas V 551 rocket inserted New Horizons into hyperbolic escape at 58,536 km/h, the fastest human departure from Earth orbit.",
    bodyUk:
      "Ракета Atlas V 551 вивела New Horizons на гіперболічну орбіту зі швидкістю 58 536 км/год — це найшвидший відліт рукотворного апарата від Землі в історії.",
  },
  {
    progress: 0.22,
    year: "2007",
    labelShortEn: "Jupiter Boost",
    labelShortUk: "Маневр Юпітер",
    titleEn: "Jupiter Gravity Boost",
    titleUk: "Гравітаційний маневр біля Юпітера",
    dateEn: "28 Feb 2007",
    dateUk: "28 лютого 2007",
    speed: "23.01 km/s",
    dist: "5.2 AU",
    coords: "X: +5.1 AU / Y: -1.2 AU",
    footLabelEn: "Delta-V",
    footLabelUk: "Прискорення",
    footVal: "+14,400 km/h",
    statusEn: "Slingshot OK",
    statusUk: "Маневр OK",
    bodyEn:
      "Closest Jovian approach at 2.3 million km. Gravity assist added ~4 km/s, shaving 3 years off journey while photographing volcanic plumes on Io.",
    bodyUk:
      "Зближення з Юпітером на відстань 2.3 млн км. Гравітаційний маневр додав ~4 км/с і скоротив подорож на 3 роки, одночасно зафіксувавши виверження вулканів на Іо.",
  },
  {
    progress: 0.68,
    year: "2015",
    labelShortEn: "Pluto Flyby",
    labelShortUk: "Проліт Плутона",
    titleEn: "Pluto & Charon Historic Flyby",
    titleUk: "Історичний проліт Плутона і Харона",
    dateEn: "14 Jul 2015",
    dateUk: "14 липня 2015",
    speed: "13.78 km/s",
    dist: "32.9 AU",
    coords: "X: +29.8 AU / Y: -16.4 AU",
    footLabelEn: "Approach",
    footLabelUk: "Зближення",
    footVal: "12,500 km",
    statusEn: "100% Data Down",
    statusUk: "100% даних передано",
    bodyEn:
      "Passing just 12,500 km above Pluto’s surface. Discovered young nitrogen-ice glaciers of Sputnik Planitia, blue haze skies, and water-ice mountains.",
    bodyUk:
      "Проліт лише за 12 500 км від поверхні Плутона. Відкриття молодих азотних льодовиків рівнини Супутника, блакитної серпанкової атмосфери та крижаних гір.",
  },
  {
    progress: 0.84,
    year: "2019",
    labelShortEn: "Arrokoth",
    labelShortUk: "Аррокот",
    titleEn: "Arrokoth Kuiper Belt Flyby",
    titleUk: "Проліт астероїда Аррокот у поясі Койпера",
    dateEn: "01 Jan 2019",
    dateUk: "01 січня 2019",
    speed: "14.10 km/s",
    dist: "43.3 AU",
    coords: "X: +41.2 AU / Y: -20.5 AU",
    footLabelEn: "Object",
    footLabelUk: "Об'єкт",
    footVal: "Ultima Thule",
    statusEn: "Planetesimal",
    statusUk: "Планетезималь",
    bodyEn:
      "Furthest and most primitive object visited by spacecraft (43.3 AU). Revealed pristine 36-km reddish contact binary formed from gentle accretion.",
    bodyUk:
      "Найвіддаленіший і найпримітивніший об'єкт, відвіданий зондом (43.3 а.о.). Виявив 36-кілометрове червонувате контактно-подвійне тіло первинної акреції.",
  },
  {
    progress: 1.0,
    year: "2026+",
    labelShortEn: "Interstellar",
    labelShortUk: "Міжзоряний",
    titleEn: "Interstellar Boundary & Heliopause",
    titleUk: "Межа геліопаузи та міжзоряний простір",
    dateEn: "PRESENT / ACTIVE",
    dateUk: "ПОТОЧНИЙ СТАН",
    speed: "13.58 km/s",
    dist: "58.4 AU",
    coords: "X: +54.1 AU / Y: -23.8 AU",
    footLabelEn: "Heliopause",
    footLabelUk: "Геліопауза",
    footVal: "~120 AU",
    statusEn: "Science On",
    statusUk: "Наука активна",
    bodyEn:
      "Traversing high-density Kuiper dust discs and observing interstellar hydrogen absorption as it prepares to exit the sun’s magnetic bubble.",
    bodyUk:
      "Політ крізь щільні пилові хмари поясу Койпера та вимірювання міжзоряного водню під час наближення до межі геліосферного пузиря Сонця.",
  },
];

export default function NewHorizonsTrajectory() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";

  const canvasContainerRef = useRef(null);
  const [progress, setProgress] = useState(0.68); // 2015 Pluto encounter by default
  const [showOrbits, setShowOrbits] = useState(true);
  const [autoOrbit, setAutoOrbit] = useState(false);

  // References to keep animation loop decoupled from React state updates
  const progressRef = useRef(progress);
  const showOrbitsRef = useRef(showOrbits);
  const autoOrbitRef = useRef(autoOrbit);
  const targetRotYRef = useRef(0);
  const targetRotXRef = useRef(0);
  const isDraggingRef = useRef(false);
  const prevMouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  useEffect(() => {
    showOrbitsRef.current = showOrbits;
  }, [showOrbits]);

  useEffect(() => {
    autoOrbitRef.current = autoOrbit;
  }, [autoOrbit]);

  // Interpolated metrics for display
  const getInterpolatedMetrics = useCallback(
    (p) => {
      if (p < 0.15) {
        const au = (1.0 + p * 20).toFixed(1);
        const km = (Number(au) * 0.1496).toFixed(3);
        return {
          epochTag: isUk ? "2006 Старт і відліт" : "2006 Launch & Departure",
          speed: "16.26 km/s",
          dist: `${au} AU`,
          billionKm: km,
          coords: "X: +1.2 AU / Y: +0.4 AU",
          dsnDelay: "0h 08m 19s",
        };
      }
      if (p < 0.45) {
        const au = (5.2 + (p - 0.22) * 40).toFixed(1);
        const km = (Number(au) * 0.1496).toFixed(3);
        return {
          epochTag: isUk ? "2007 Маневр біля Юпітера" : "2007 Jupiter Gravity Assist",
          speed: "23.01 km/s",
          dist: `${au} AU`,
          billionKm: km,
          coords: "X: +5.3 AU / Y: -2.1 AU",
          dsnDelay: "0h 43m 15s",
        };
      }
      if (p < 0.75) {
        const au = (32.9 + (p - 0.68) * 30).toFixed(1);
        const km = (Number(au) * 0.1496).toFixed(3);
        return {
          epochTag: isUk ? "2015 Проліт Плутона" : "2015 Pluto Flyby",
          speed: "13.78 km/s",
          dist: `${au} AU`,
          billionKm: km,
          coords: "X: +29.8 AU / Y: -16.4 AU",
          dsnDelay: "4h 32m 40s",
        };
      }
      if (p < 0.92) {
        const au = (43.3 + (p - 0.84) * 40).toFixed(1);
        const km = (Number(au) * 0.1496).toFixed(3);
        return {
          epochTag: isUk ? "2019 Проліт Аррокота" : "2019 Arrokoth Flyby",
          speed: "14.10 km/s",
          dist: `${au} AU`,
          billionKm: km,
          coords: "X: +41.2 AU / Y: -20.5 AU",
          dsnDelay: "6h 01m 18s",
        };
      }
      return {
        epochTag: isUk ? "2026+ Міжзоряний простір" : "2026+ Interstellar Outer Rim",
        speed: "13.58 km/s",
        dist: "58.42 AU",
        billionKm: "8.739",
        coords: "X: +54.1 AU / Y: -23.8 AU",
        dsnDelay: "9h 07m 24s",
      };
    },
    [isUk]
  );

  const metrics = getInterpolatedMetrics(progress);

  // Initialize and run Three.js Interactive Flight Trajectory Simulation
  useEffect(() => {
    const canvasContainer = canvasContainerRef.current;
    if (!canvasContainer) return;

    let renderer;
    let animId;

    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      // Graceful fallback for non-WebGL environments (e.g. testing in jsdom)
      return;
    }

    if (!renderer || !renderer.domElement) return;

    const width = canvasContainer.clientWidth || 800;
    const height = canvasContainer.clientHeight || 580;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 2000);
    camera.position.set(0, 160, 220);

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    canvasContainer.appendChild(renderer.domElement);

    // Ambient & Celestial Lighting
    const ambientLight = new THREE.AmbientLight(0x223355, 1.2);
    scene.add(ambientLight);

    const sunLight = new THREE.PointLight(0xfff8d0, 3.5, 1200);
    sunLight.position.set(0, 0, 0);
    scene.add(sunLight);

    // Background Deep Starfield Points
    const starCount = 1800;
    const starsGeo = new THREE.BufferGeometry();
    const starPos = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);

    for (let i = 0; i < starCount; i++) {
      const r = 400 + Math.random() * 500;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      starPos[i * 3 + 2] = r * Math.cos(phi);

      const col = Math.random() > 0.3 ? [0.7, 0.85, 1.0] : [1.0, 0.9, 0.6];
      starColors[i * 3] = col[0];
      starColors[i * 3 + 1] = col[1];
      starColors[i * 3 + 2] = col[2];
    }
    starsGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
    starsGeo.setAttribute("color", new THREE.BufferAttribute(starColors, 3));
    const starMat = new THREE.PointsMaterial({
      size: 1.5,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
    });
    const starPoints = new THREE.Points(starsGeo, starMat);
    scene.add(starPoints);

    // Central Sun
    const sunGeo = new THREE.SphereGeometry(7, 32, 32);
    const sunMat = new THREE.MeshBasicMaterial({ color: 0xffdd44 });
    const sunMesh = new THREE.Mesh(sunGeo, sunMat);
    scene.add(sunMesh);

    // Sun Glow Halo
    const sunGlowGeo = new THREE.SphereGeometry(10.5, 32, 32);
    const sunGlowMat = new THREE.MeshBasicMaterial({
      color: 0xffaa00,
      transparent: true,
      opacity: 0.25,
      side: THREE.BackSide,
    });
    const sunGlowMesh = new THREE.Mesh(sunGlowGeo, sunGlowMat);
    scene.add(sunGlowMesh);

    // Helper to create orbital rings
    function createOrbitRing(radius, colorHex = 0x1e3a5f, opacity = 0.35) {
      const curveRing = new THREE.EllipseCurve(0, 0, radius, radius, 0, 2 * Math.PI, false, 0);
      const points = curveRing.getPoints(128);
      const geometry = new THREE.BufferGeometry().setFromPoints(points);
      geometry.rotateX(Math.PI / 2);
      const material = new THREE.LineBasicMaterial({
        color: colorHex,
        transparent: true,
        opacity: opacity,
      });
      const orbit = new THREE.Line(geometry, material);
      scene.add(orbit);
      return orbit;
    }

    // Planetary definitions
    const planetsData = [
      { name: "Earth", radius: 24, size: 1.8, color: 0x38bdf8, speed: 0.015, angle: 0.2 },
      { name: "Jupiter", radius: 58, size: 3.8, color: 0xf59e0b, speed: 0.007, angle: 1.1 },
      { name: "Pluto", radius: 125, size: 1.2, color: 0x94a3b8, speed: 0.002, angle: 2.85 },
      { name: "Arrokoth", radius: 155, size: 0.9, color: 0xec4899, speed: 0.001, angle: 3.25 },
    ];

    const planetMeshes = [];
    const orbitLines = [];

    planetsData.forEach((p) => {
      const orbit = createOrbitRing(
        p.radius,
        p.name === "Pluto" ? 0x00f2fe : 0x22354c,
        p.name === "Pluto" ? 0.6 : 0.28
      );
      orbitLines.push(orbit);

      const pGeo = new THREE.SphereGeometry(p.size, 24, 24);
      const pMat = new THREE.MeshStandardMaterial({
        color: p.color,
        roughness: 0.6,
        metalness: 0.2,
      });
      const mesh = new THREE.Mesh(pGeo, pMat);
      mesh.userData = { radius: p.radius, speed: p.speed, angle: p.angle, name: p.name };
      scene.add(mesh);
      planetMeshes.push(mesh);
    });

    // Kuiper Belt Dust Disc
    const kuiperCount = 900;
    const kuiperGeo = new THREE.BufferGeometry();
    const kuiperPos = new Float32Array(kuiperCount * 3);
    for (let i = 0; i < kuiperCount; i++) {
      const dist = 115 + Math.random() * 65;
      const ang = Math.random() * Math.PI * 2;
      const ySpread = (Math.random() - 0.5) * 8;
      kuiperPos[i * 3] = Math.cos(ang) * dist;
      kuiperPos[i * 3 + 1] = ySpread;
      kuiperPos[i * 3 + 2] = Math.sin(ang) * dist;
    }
    kuiperGeo.setAttribute("position", new THREE.BufferAttribute(kuiperPos, 3));
    const kuiperMat = new THREE.PointsMaterial({
      color: 0x38bdf8,
      size: 0.9,
      transparent: true,
      opacity: 0.35,
    });
    const kuiperBelt = new THREE.Points(kuiperGeo, kuiperMat);
    scene.add(kuiperBelt);

    // New Horizons Hyperbolic Escape Trajectory Curve
    const trajectoryPoints = [
      new THREE.Vector3(24, 0, 0), // Earth Departure (2006)
      new THREE.Vector3(38, 3, 20),
      new THREE.Vector3(56, 7, 34), // Jupiter Flyby (2007)
      new THREE.Vector3(82, 11, 62),
      new THREE.Vector3(108, 14, 92),
      new THREE.Vector3(125, 16, 115), // Pluto Encounter (2015)
      new THREE.Vector3(142, 17, 138),
      new THREE.Vector3(155, 18, 158), // Arrokoth Encounter (2019)
      new THREE.Vector3(180, 20, 195), // Interstellar Frontier
    ];

    const curve = new THREE.CatmullRomCurve3(trajectoryPoints);
    const curveGeo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(200));
    const curveMat = new THREE.LineBasicMaterial({
      color: 0x00f2fe,
      linewidth: 2,
      transparent: true,
      opacity: 0.9,
    });
    const trajectoryLine = new THREE.Line(curveGeo, curveMat);
    scene.add(trajectoryLine);

    // Trajectory Glow / Pulse Tube
    const tubeGeo = new THREE.TubeGeometry(curve, 100, 0.45, 8, false);
    const tubeMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.28,
    });
    const tubeMesh = new THREE.Mesh(tubeGeo, tubeMat);
    scene.add(tubeMesh);

    // Spacecraft Model (New Horizons Composite Craft)
    const probeGroup = new THREE.Group();

    // Golden Dish Antenna (High-Gain)
    const dishGeo = new THREE.CylinderGeometry(2.4, 0.3, 0.8, 24, 1, true);
    const dishMat = new THREE.MeshStandardMaterial({
      color: 0xffd166,
      roughness: 0.3,
      metalness: 0.7,
      side: THREE.DoubleSide,
    });
    const dish = new THREE.Mesh(dishGeo, dishMat);
    dish.rotation.x = Math.PI / 2;
    probeGroup.add(dish);

    // Sub-reflector tripod feed
    const feedGeo = new THREE.ConeGeometry(0.3, 1.2, 12);
    const feedMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0 });
    const feed = new THREE.Mesh(feedGeo, feedMat);
    feed.position.z = 1.0;
    feed.rotation.x = -Math.PI / 2;
    probeGroup.add(feed);

    // Main Core Bus (Foil wrapped)
    const bodyGeo = new THREE.BoxGeometry(2.0, 1.4, 2.2);
    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0xeab308,
      roughness: 0.4,
      metalness: 0.6,
    });
    const body = new THREE.Mesh(bodyGeo, bodyMat);
    body.position.z = -1.1;
    probeGroup.add(body);

    // RTG Power Cylinder
    const rtgGeo = new THREE.CylinderGeometry(0.5, 0.5, 2.2, 16);
    const rtgMat = new THREE.MeshStandardMaterial({
      color: 0x475569,
      metalness: 0.8,
      roughness: 0.3,
    });
    const rtg = new THREE.Mesh(rtgGeo, rtgMat);
    rtg.rotation.z = Math.PI / 2;
    rtg.position.set(-1.8, -0.3, -1.2);
    probeGroup.add(rtg);

    // Beacon light / signal glow
    const beaconGeo = new THREE.SphereGeometry(0.35, 16, 16);
    const beaconMat = new THREE.MeshBasicMaterial({ color: 0x00f2fe });
    const beacon = new THREE.Mesh(beaconGeo, beaconMat);
    beacon.position.set(0, 0, 1.5);
    probeGroup.add(beacon);

    probeGroup.scale.set(1.5, 1.5, 1.5);
    scene.add(probeGroup);

    // Interactive Drag Controls (only on canvas container)
    const onMouseDown = (e) => {
      // Only drag with left mouse button directly on canvas
      if (e.button !== 0) return;
      isDraggingRef.current = true;
      prevMouseRef.current = { x: e.clientX, y: e.clientY };
    };

    const onMouseMove = (e) => {
      if (!isDraggingRef.current) return;
      const deltaX = e.clientX - prevMouseRef.current.x;
      const deltaY = e.clientY - prevMouseRef.current.y;
      targetRotYRef.current += deltaX * 0.006;
      targetRotXRef.current += deltaY * 0.006;
      targetRotXRef.current = Math.max(-0.6, Math.min(1.2, targetRotXRef.current));
      prevMouseRef.current = { x: e.clientX, y: e.clientY };
    };

    const onMouseUp = () => {
      isDraggingRef.current = false;
    };

    const onTouchStart = (e) => {
      if (e.touches.length > 0) {
        isDraggingRef.current = true;
        prevMouseRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    };

    const onTouchMove = (e) => {
      if (!isDraggingRef.current || e.touches.length === 0) return;
      const deltaX = e.touches[0].clientX - prevMouseRef.current.x;
      const deltaY = e.touches[0].clientY - prevMouseRef.current.y;
      targetRotYRef.current += deltaX * 0.006;
      targetRotXRef.current += deltaY * 0.006;
      targetRotXRef.current = Math.max(-0.6, Math.min(1.2, targetRotXRef.current));
      prevMouseRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    };

    canvasContainer.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    canvasContainer.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onMouseUp);

    // Resize Handler
    const handleResize = () => {
      if (!canvasContainer || !renderer || !camera) return;
      const w = canvasContainer.clientWidth || 800;
      const h = canvasContainer.clientHeight || 580;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    // Animation Loop
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      // Auto Orbit rotation if enabled
      if (autoOrbitRef.current) {
        targetRotYRef.current += 0.0025;
      }

      // Rotate Sun & Halo
      sunMesh.rotation.y += 0.004;
      sunGlowMesh.scale.setScalar(1 + Math.sin(elapsed * 2) * 0.04);

      // Planetary orbital motion
      planetMeshes.forEach((mesh) => {
        mesh.userData.angle += mesh.userData.speed * 0.3;
        mesh.position.x = Math.cos(mesh.userData.angle) * mesh.userData.radius;
        mesh.position.z = Math.sin(mesh.userData.angle) * mesh.userData.radius;
        mesh.rotation.y += 0.02;
      });

      // Toggle Orbit Lines visibility
      orbitLines.forEach((l) => {
        l.visible = showOrbitsRef.current;
      });

      // Sample probe position along trajectory
      const curProg = Math.max(0, Math.min(1, progressRef.current));
      const probePos = curve.getPointAt(curProg);
      probeGroup.position.copy(probePos);

      // Orient craft along curve tangent
      const tangent = curve.getTangentAt(curProg).normalize();
      probeGroup.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), tangent);
      probeGroup.rotateZ(elapsed * 0.2); // Spin-stabilized 5 RPM simulation

      // Kuiper belt & Starfield subtle spin
      kuiperBelt.rotation.y = elapsed * 0.008;
      starPoints.rotation.y = elapsed * 0.002;

      // Camera Orbit easing
      camera.position.x = 240 * Math.sin(targetRotYRef.current) * Math.cos(targetRotXRef.current);
      camera.position.y = 150 + 100 * Math.sin(targetRotXRef.current);
      camera.position.z = 240 * Math.cos(targetRotYRef.current) * Math.cos(targetRotXRef.current);

      camera.lookAt(probePos.x * 0.4, probePos.y * 0.4, probePos.z * 0.4);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      canvasContainer.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      canvasContainer.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onMouseUp);
      window.removeEventListener("resize", handleResize);

      if (renderer.domElement && renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
      renderer.dispose();
      starsGeo.dispose();
      starMat.dispose();
      sunGeo.dispose();
      sunMat.dispose();
      sunGlowGeo.dispose();
      sunGlowMat.dispose();
      kuiperGeo.dispose();
      kuiperMat.dispose();
      curveGeo.dispose();
      curveMat.dispose();
      tubeGeo.dispose();
      tubeMat.dispose();
    };
  }, []);

  const handleResetView = () => {
    targetRotYRef.current = 0;
    targetRotXRef.current = 0;
    setAutoOrbit(false);
    setShowOrbits(true);
    setProgress(0.68);
  };

  return (
    <div className="nh-wrap" style={{ position: "relative" }}>
      {/* 1. Section Header */}
      <div className="nh-section-head">
        <div className="nh-badge nh-badge-teal" style={{ marginBottom: 12 }}>
          <span className="nh-dot pulse teal" />
          <span>
            {isUk
              ? "ДИНАМІКА ПОЛЬОТУ ТА ГІПЕРБОЛІЧНИЙ ВІДЛІТ"
              : "FLIGHT DYNAMICS & ESCAPE TRAJECTORY"}
          </span>
          <span>•</span>
          <span style={{ color: "var(--gold)" }}>
            {isUk
              ? "Характеристична енергія C₃: 157.65 км²/с²"
              : "Characteristic Energy C₃: 157.65 km²/s²"}
          </span>
        </div>

        <h2 className="nh-section-title">
          {isUk
            ? "3D-траєкторія польоту та епохи місії"
            : "3D Flight Trajectory & Mission Epochs"}
        </h2>

        <p className="nh-section-sub">
          {isUk
            ? "Після гравітаційного прискорення біля Юпітера New Horizons рухається асимптотичною гіперболічною траєкторією втікання. Не обертаючись ані навколо Сонця, ані навколо планет, зонд пронизує пояс Койпера на шляху до далекої межі геліопаузи."
            : "Following gravity assistance from Jupiter, New Horizons follows an asymptotic interstellar escape trajectory. Orbiting neither Sun nor planet, the probe is piercing through Kuiper belt debris toward the distant heliopause boundary."}
        </p>
      </div>

      {/* 2. Live Orbital Metrics Strip (Full-Width Responsive 4-Column Grid) */}
      <div className="nh-trajectory-metrics">
        <div className="nh-metric-card">
          <span className="nh-metric-label">
            {isUk ? "Геліоцентрична відстань" : "Heliocentric Distance"}
          </span>
          <div className="nh-metric-val">{metrics.dist}</div>
          <div className="nh-metric-sub">
            {metrics.billionKm} {isUk ? "млрд км від Сонця" : "Billion km from Sun"}
          </div>
        </div>
        <div className="nh-metric-card">
          <span className="nh-metric-label">
            {isUk ? "Швидкість втікання" : "Escape Velocity"}
          </span>
          <div className="nh-metric-val" style={{ color: "var(--teal)" }}>
            {metrics.speed}
          </div>
          <div className="nh-metric-sub">
            {isUk ? "Гіперболічний відліт" : "Solar System Escape"}
          </div>
        </div>
        <div className="nh-metric-card">
          <span className="nh-metric-label">
            {isUk ? "Поточна ціль" : "Current Objective"}
          </span>
          <div className="nh-metric-val" style={{ color: "var(--gold)" }}>
            Arrokoth + ISM
          </div>
          <div className="nh-metric-sub">
            {isUk ? "Пил поясу Койпера" : "Kuiper Belt Dust"}
          </div>
        </div>
        <div className="nh-metric-card">
          <span className="nh-metric-label">
            {isUk ? "Затримка DSN" : "DSN Light Delay"}
          </span>
          <div className="nh-metric-val">{metrics.dsnDelay}</div>
          <div className="nh-metric-sub">
            {isUk ? "В один бік (радіосигнал)" : "One-Way Radio Delay"}
          </div>
        </div>
      </div>

      {/* 2. 3D WebGL / Three.js Trajectory Viewport Container */}
      <div
        className="nh-trajectory-viewport"
        style={{ position: "relative", overflow: "hidden" }}
      >
        {/* Dedicated Three.js Canvas Container (Drag listeners attach only here) */}
        <div
          ref={canvasContainerRef}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            zIndex: 1,
            cursor: "grab",
          }}
        />

        {/* Subtle scanlines & grid-lines */}
        <div
          className="nh-grid-lines"
          style={{ position: "absolute", inset: 0, opacity: 0.25, pointerEvents: "none", zIndex: 2 }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to top, rgba(2, 3, 8, 0.85) 0%, transparent 40%, rgba(2, 3, 8, 0.45) 100%)",
            pointerEvents: "none",
            zIndex: 2,
          }}
        />

        {/* Precision Corner Crosshairs */}
        <div className="nh-hud-corner tl" style={{ zIndex: 3 }} />
        <div className="nh-hud-corner tr" style={{ zIndex: 3 }} />
        <div className="nh-hud-corner bl" style={{ zIndex: 3 }} />
        <div className="nh-hud-corner br" style={{ zIndex: 3 }} />

        {/* Top-Left Status Tag */}
        <div
          style={{
            position: "absolute",
            top: 16,
            left: 20,
            zIndex: 10,
            display: "flex",
            alignItems: "center",
            gap: 8,
            fontFamily: "var(--font-mono)",
            fontSize: 11,
            color: "var(--text-dim)",
            pointerEvents: "none",
          }}
        >
          <span className="nh-dot pulse" style={{ width: 6, height: 6, background: "var(--teal)" }} />
          <span>NASA SPICE · HORIZONS TRAJECTORY</span>
        </div>

        {/* Top-Left Floating SPICE Telemetry HUD Overlay */}
        <div
          className="nh-glass-panel-glow nh-hud-spice"
          style={{ top: 44, left: 20, zIndex: 10 }}
          onMouseDown={(e) => e.stopPropagation()}
          onTouchStart={(e) => e.stopPropagation()}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
              paddingBottom: 6,
              marginBottom: 8,
            }}
          >
            <span
              style={{
                color: "var(--nh-accent)",
                fontWeight: 700,
                fontSize: 10,
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              <span className="nh-dot" style={{ width: 6, height: 6 }} />
              LIVE TELEMETRY COORDS
            </span>
            <span
              style={{
                fontSize: 9,
                padding: "2px 6px",
                borderRadius: 4,
                background: "rgba(79, 209, 197, 0.12)",
                border: "1px solid rgba(79, 209, 197, 0.35)",
                color: "var(--teal)",
              }}
            >
              SPICE KERNEL
            </span>
          </div>
          <div style={{ display: "grid", gap: 4, color: "var(--text-dim)", fontSize: 11 }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span>{isUk ? "Епоха:" : "Epoch:"}</span>
              <strong style={{ color: "#fff" }}>{metrics.epochTag}</strong>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span>{isUk ? "Екліптика J2000:" : "Ecliptic J2000:"}</span>
              <span style={{ color: "var(--nh-accent)" }}>{metrics.coords}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span>{isUk ? "Режим орієнтації:" : "Attitude Mode:"}</span>
              <span style={{ color: "var(--teal)" }}>Spin-Stab (5.0 RPM)</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span>{isUk ? "Потужність РІТЕГ:" : "RTG Output:"}</span>
              <span style={{ color: "var(--gold)" }}>182.4 Watts</span>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                paddingTop: 4,
                marginTop: 4,
                fontSize: 10,
              }}
            >
              <span>{isUk ? "Станція DSN:" : "Tracking Station:"}</span>
              <span style={{ color: "var(--nh-accent)" }}>Canberra DSS-43</span>
            </div>
          </div>
        </div>

        {/* Top-Right HUD Controls Toolbar */}
        <div
          className="nh-hud-controls"
          style={{ top: 16, right: 20, zIndex: 10 }}
          onMouseDown={(e) => e.stopPropagation()}
          onTouchStart={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            className={`nh-hud-btn ${autoOrbit ? "active" : ""}`}
            onClick={() => setAutoOrbit(!autoOrbit)}
            title={isUk ? "Увімкнути/вимкнути автообертання камери" : "Toggle 3D Orbit Camera"}
          >
            <span>🔄 {isUk ? "3D-камера" : "3D Orbit Camera"}</span>
          </button>
          <button
            type="button"
            className="nh-hud-btn"
            onClick={handleResetView}
            title={isUk ? "Скинути положення камери й траєкторії" : "Reset View"}
          >
            <span>↺ {isUk ? "Скинути вигляд" : "Reset View"}</span>
          </button>
          <button
            type="button"
            className={`nh-hud-btn ${showOrbits ? "active" : ""}`}
            onClick={() => setShowOrbits(!showOrbits)}
            title={isUk ? "Увімкнути/вимкнути лінії орбіт планет" : "Toggle Planetary Orbits"}
          >
            <span>🪐 {isUk ? "Орбіти планет" : "Planetary Orbits"}</span>
          </button>
          <div
            className="nh-hud-btn active"
            style={{ cursor: "default" }}
          >
            <span
              className="nh-dot pulse"
              style={{
                width: 6,
                height: 6,
                background: "var(--teal)",
              }}
            />
            <span>{isUk ? "Геліоцентричний лок" : "Heliocentric Lock"}</span>
          </div>
        </div>

        {/* Bottom Interactive Scrubbable Mission Timeline Slider Control Bar */}
        <div
          className="nh-timeline-scrub-bar"
          style={{ bottom: 18, left: 16, right: 16, zIndex: 20 }}
          onMouseDown={(e) => {
            e.stopPropagation();
            isDraggingRef.current = false;
          }}
          onTouchStart={(e) => {
            e.stopPropagation();
            isDraggingRef.current = false;
          }}
          onPointerDown={(e) => {
            e.stopPropagation();
            isDraggingRef.current = false;
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 8,
              marginBottom: 8,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span className="nh-dot pulse" />
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 12,
                  fontWeight: 700,
                  textTransform: "uppercase",
                  color: "#fff",
                }}
              >
                {isUk ? "Інтерактивний таймлайн польоту" : "Interactive Mission Timeline Scrub"}
              </span>
              <span
                className="nh-badge"
                style={{
                  padding: "3px 10px",
                  fontSize: 10,
                  background: "rgba(79, 209, 197, 0.12)",
                  borderColor: "rgba(79, 209, 197, 0.35)",
                  color: "var(--teal)",
                }}
              >
                {metrics.epochTag}
              </span>
            </div>
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 12,
                color: "var(--text-dim)",
                display: "flex",
                alignItems: "center",
                gap: 12,
              }}
            >
              <span>
                {isUk ? "Швидкість: " : "Speed: "}
                <strong style={{ color: "var(--teal)" }}>{metrics.speed}</strong>
              </span>
              <span style={{ opacity: 0.3 }}>|</span>
              <span>
                {isUk ? "Відстань: " : "Distance: "}
                <strong style={{ color: "var(--gold)" }}>{metrics.dist}</strong>
              </span>
            </div>
          </div>

          {/* Range Slider Track */}
          <input
            type="range"
            min="0"
            max="100"
            value={Math.round(progress * 100)}
            onChange={(e) => setProgress(Number(e.target.value) / 100)}
            onMouseDown={(e) => {
              e.stopPropagation();
              isDraggingRef.current = false;
            }}
            onTouchStart={(e) => {
              e.stopPropagation();
              isDraggingRef.current = false;
            }}
            onPointerDown={(e) => {
              e.stopPropagation();
              isDraggingRef.current = false;
            }}
            className="nh-timeline-slider"
            aria-label={isUk ? "Хронологічний повзунок місії" : "Mission Timeline Slider"}
          />

          {/* Epoch Jump Buttons */}
          <div className="nh-epoch-btn-cluster">
            {EPOCHS.map((ep) => {
              const isActive = Math.abs(ep.progress - progress) < 0.08;
              return (
                <button
                  key={ep.year}
                  type="button"
                  className={`nh-epoch-btn ${isActive ? "active" : ""}`}
                  onMouseDown={(e) => {
                    e.stopPropagation();
                    isDraggingRef.current = false;
                  }}
                  onTouchStart={(e) => {
                    e.stopPropagation();
                    isDraggingRef.current = false;
                  }}
                  onClick={() => setProgress(ep.progress)}
                >
                  <strong style={{ display: "block" }}>{ep.year}</strong>
                  <span style={{ display: "block", fontSize: 10, opacity: 0.75 }}>
                    {isUk ? ep.labelShortUk : ep.labelShortEn}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 3. Flight Phase Milestones Detailed Grid */}
      <div style={{ marginTop: 28 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 16,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              fontFamily: "var(--font-mono)",
              fontSize: 12,
              textTransform: "uppercase",
              color: "var(--text-dim)",
            }}
          >
            <span style={{ color: "var(--teal)", fontWeight: 700 }}>
              {isUk ? "П'ЯТЬ КЛЮЧОВИХ ЕПОХ ПОЛЬОТУ" : "FIVE CRITICAL VOYAGE EPOCHS"}
            </span>
            <span>/</span>
            <span>{isUk ? "Архівна телеметрія та польотні записи" : "Archival Telemetry & Flight Records"}</span>
          </div>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--nh-accent)" }}>
            {isUk ? "Оберіть епоху для фокусування траєкторії" : "Select phase to focus trajectory"}
          </span>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
            gap: 14,
          }}
        >
          {EPOCHS.map((ep, idx) => {
            const isActive = Math.abs(ep.progress - progress) < 0.08;
            const isPluto = ep.year === "2015";
            return (
              <div
                key={ep.year}
                className={`nh-glass-panel ${isPluto || isActive ? "nh-glass-panel-glow" : ""}`}
                style={{
                  padding: "18px 20px",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  border: isActive
                    ? "1px solid var(--teal)"
                    : isPluto
                    ? "1px solid rgba(127, 168, 217, 0.45)"
                    : undefined,
                  background: isPluto
                    ? "rgba(127, 168, 217, 0.1)"
                    : undefined,
                }}
                onClick={() => setProgress(ep.progress)}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontFamily: "var(--font-mono)",
                    fontSize: 10,
                    color: "var(--text-dim)",
                    paddingBottom: 8,
                    borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                    marginBottom: 10,
                  }}
                >
                  <span style={{ color: "var(--teal)", fontWeight: 700 }}>PHASE 0{idx + 1}</span>
                  <span
                    style={{
                      color: ep.year === "2026+" ? "var(--teal)" : undefined,
                      fontWeight: ep.year === "2026+" ? 700 : 400,
                    }}
                  >
                    {isUk ? ep.dateUk : ep.dateEn}
                  </span>
                </div>
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: 14,
                    fontWeight: 700,
                    margin: "6px 0 10px",
                    color: "#fff",
                  }}
                >
                  {isUk ? ep.titleUk : ep.titleEn}
                </h3>
                <p
                  style={{
                    fontSize: 12,
                    lineHeight: 1.6,
                    color: "var(--text-dim)",
                    margin: 0,
                  }}
                >
                  {isUk ? ep.bodyUk : ep.bodyEn}
                </p>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                    paddingTop: 10,
                    marginTop: 14,
                    fontFamily: "var(--font-mono)",
                    fontSize: 10,
                  }}
                >
                  <span>
                    {isUk ? ep.footLabelUk : ep.footLabelEn}:{" "}
                    <strong style={{ color: "#fff", fontWeight: 600 }}>{ep.footVal}</strong>
                  </span>
                  <span style={{ color: "var(--teal)" }}>{isUk ? ep.statusUk : ep.statusEn}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
