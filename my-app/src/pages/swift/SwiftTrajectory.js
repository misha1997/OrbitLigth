import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";

const SWIFT_EPOCHS = [
  {
    year: "2004",
    dateUk: "20 листопада 2004",
    dateEn: "20 Nov 2004",
    titleUk: "Запуск Delta II 7320 та вихід на орбіту LEO",
    titleEn: "Delta II 7320 Launch & LEO Insertion",
    bodyUk: "Ракета Delta II 7320-10C з космодрому мису Канаверал (SLC-17A) вивела 1.5-тонну обсерваторію Swift на кругову орбіту висотою 570 км із нахилом 20.6°.",
    bodyEn: "Delta II 7320 lifted off from Cape Canaveral SLC-17A, delivering the 1.5-tonne Swift observatory into a 570 km circular LEO orbit at 20.6° inclination.",
    speedUk: "7.57 км/с (27 250 км/год)",
    speedEn: "7.57 km/s (27,250 km/h)",
    distUk: "Висота: 570 км (LEO)",
    distEn: "Altitude: 570 km (LEO)",
  },
  {
    year: "2005",
    dateUk: "9 травня 2005",
    dateEn: "9 May 2005",
    titleUk: "Перше післясвітіння короткого спалаху (GRB 050509B)",
    titleEn: "First Short GRB Afterglow (GRB 050509B)",
    bodyUk: "Swift вперше в історії зафіксував рентгенівське післясвітіння короткого гамма-спалаху тривалістю лише 0.04 с, довівши злиття нейтронних зір.",
    bodyEn: "Swift localized the first afterglow of a short gamma-ray burst lasting just 0.04s, providing the first observational link to merging neutron stars.",
    speedUk: "Автономний поворот: 50° за < 50 с",
    speedEn: "Autonomous slew: 50° in < 50 s",
    distUk: "Локалізація XRT: 3 кутові секунди",
    distEn: "XRT localization: 3 arcsec",
  },
  {
    year: "2008",
    dateUk: "19 березня 2008",
    dateEn: "19 Mar 2008",
    titleUk: "«Naked-Eye Burst» (GRB 080319B) на відстані 7.5 млрд св. р.",
    titleEn: "\"Naked-Eye Burst\" (GRB 080319B) at 7.5 Gly",
    bodyUk: "Спалах досяг видимої величини 5.3 mag і був видимий неозброєним людським оком у сузір'ї Волопаса з відстані половини спостережуваного Всесвіту.",
    bodyEn: "Optical flash peaked at 5.3 mag, bright enough to be seen with the unaided human eye despite erupting 7.5 billion light-years away (z = 0.937).",
    speedUk: "Яскравість: у 2.5 млн разів яскравіша за наднову",
    speedEn: "Luminosity: 2.5M times brighter than a supernova",
    distUk: "Відстань: 7.5 млрд св. років",
    distEn: "Distance: 7.5 Gly (z = 0.937)",
  },
  {
    year: "2011",
    dateUk: "28 березня 2011",
    dateEn: "28 Mar 2011",
    titleUk: "Swift J1644+57: Народження релятивістського джета TDE",
    titleEn: "Swift J1644+57: Tidal Disruption Event Jet Dawn",
    bodyUk: "Swift зареєстрував спалах від надмасивної чорної діри в центрі далекої галактики, що розірвала на шматки зорю та вистрілила релятивістським струменем.",
    bodyEn: "Swift detected a dormant supermassive black hole shredding a passing star, launching a brand-new relativistic particle jet beamed directly at Earth.",
    speedUk: "Швидкість джета: 0.995c",
    speedEn: "Jet velocity: 0.995c",
    distUk: "Відстань: 3.8 млрд св. років",
    distEn: "Distance: 3.8 Gly (z = 0.354)",
  },
  {
    year: "2017",
    dateUk: "17 серпня 2017",
    dateEn: "17 Aug 2017",
    titleUk: "Мультимесенджерна ера: GW170817 / AT2017gfo",
    titleEn: "Multi-Messenger Era: GW170817 / AT2017gfo",
    bodyUk: "Swift провів масштабне УФ- та рентгенівське сканування сотень галактик у зоні локалізації LIGO/Virgo, виявивши яскраве УФ-випромінювання кілонової.",
    bodyEn: "Swift executed rapid tiling across the LIGO/Virgo error box, capturing unprecedented ultraviolet observations of the binary neutron star kilonova.",
    speedUk: "Сканування: 750+ полів UVOT/XRT",
    speedEn: "Tiling: 750+ UVOT/XRT pointings",
    distUk: "Відстань: 130 млн св. років",
    distEn: "Distance: 130M light-years",
  },
  {
    year: "2022",
    dateUk: "9 жовтня 2022",
    dateEn: "9 Oct 2022",
    titleUk: "«The BOAT» (GRB 221009A) — Спалах десятиліття",
    titleEn: "\"The BOAT\" (GRB 221009A) — Brightest Of All Time",
    bodyUk: "Найяскравіший гамма-спалах за 10 000 років. Телескоп XRT зафіксував 20 концентричних рентгенівських пилових кілець луни в Чумацькому Шляху.",
    bodyEn: "The 1-in-10,000-year burst saturated detectors. Swift XRT captured over 20 concentric X-ray dust scattering rings rippling across interstellar clouds.",
    speedUk: "Частота події: 1 раз на 10 000 років",
    speedEn: "Rate: 1-in-10,000 year event",
    distUk: "Пилові кільця: 20 концентричних кіл",
    distEn: "Dust rings: 20 concentric echoes",
  },
  {
    year: "2024–2026",
    dateUk: "2024–2026",
    dateEn: "2024–2026",
    titleUk: "22 роки на орбіті: 1 650+ GRB та наукова спадщина",
    titleEn: "22 Years in Flight: 1,650+ GRBs & Archival Legacy",
    bodyUk: "Понад два десятиліття автономних спостережень, понад 300 000 поворотів та всесвітній архів швидких спостережень релятивістських явищ.",
    bodyEn: "Over two decades of autonomous operations, 300,000+ rapid slews, and a world-defining archive of relativistic transient astrophysics.",
    speedUk: "7.57 км/с орбітальна",
    speedEn: "7.57 km/s orbital speed",
    distUk: "Каталог: >1 650 зареєстрованих GRB",
    distEn: "Catalog: >1,650 registered GRBs",
  },
];

export default function SwiftTrajectory({ isUk }) {
  const mountRef = useRef(null);
  const [activeEpoch, setActiveEpoch] = useState(5);
  const [viewMode, setViewMode] = useState("leo"); // "leo", "saa", "slew"
  const [isPlaying, setIsPlaying] = useState(true);
  const [simSpeed, setSimSpeed] = useState(1);
  const [isInSaa, setIsInSaa] = useState(false);

  const [swiftScreenPos, setSwiftScreenPos] = useState({ x: -100, y: -100, visible: false });
  const [saaScreenPos, setSaaScreenPos] = useState({ x: -100, y: -100, visible: false });

  const isPlayingRef = useRef(isPlaying);
  isPlayingRef.current = isPlaying;
  const simSpeedRef = useRef(simSpeed);
  simSpeedRef.current = simSpeed;
  const viewModeRef = useRef(viewMode);
  viewModeRef.current = viewMode;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 540;

    if (typeof navigator !== "undefined" && /jsdom/i.test(navigator.userAgent || "")) {
      return;
    }

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "high-performance" });
    } catch {
      return;
    }

    if (!renderer || !renderer.domElement) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 1000);
    camera.position.set(10.5, 6.5, 12.5);

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.minDistance = 5.2;
    controls.maxDistance = 35.0;
    controls.target.set(0, 0, 0);

    // 1. LIGHTING & ENVIRONMENT
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xffffff, 2.7);
    sunLight.position.set(40, 15, 30);
    scene.add(sunLight);

    const fillLight = new THREE.DirectionalLight(0xf43f5e, 0.4);
    fillLight.position.set(-30, -10, -20);
    scene.add(fillLight);

    // Starfield Background
    const starGeo = new THREE.BufferGeometry();
    const starCount = 3000;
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
    const starMat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.8, transparent: true, opacity: 0.85 });
    scene.add(new THREE.Points(starGeo, starMat));

    // 2. REALISTIC EARTH (LEO 570 km Scale)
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
      emissive: new THREE.Color(0x0c0a1a),
      emissiveIntensity: 0.06,
    });
    const earthMesh = new THREE.Mesh(earthGeo, earthMat);
    earthGroup.add(earthMesh);

    // Cloud Layer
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

    // Atmospheric Limb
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

    // 3. SOUTH ATLANTIC ANOMALY (SAA) GEOMAGNETIC REGION
    const saaCenterLat = (-28 * Math.PI) / 180;
    const saaCenterLon = (-45 * Math.PI) / 180;
    const saaCenterPos = new THREE.Vector3(
      earthRadius * 1.008 * Math.cos(saaCenterLat) * Math.sin(saaCenterLon),
      earthRadius * 1.008 * Math.sin(saaCenterLat),
      earthRadius * 1.008 * Math.cos(saaCenterLat) * Math.cos(saaCenterLon)
    );

    const saaGeo = new THREE.SphereGeometry(earthRadius * 1.008, 32, 16, 0, Math.PI * 2, 0, 0.38);
    const saaCanvas = document.createElement("canvas");
    saaCanvas.width = 512;
    saaCanvas.height = 512;
    const sctx = saaCanvas.getContext("2d");
    if (sctx) {
      const sgrad = sctx.createRadialGradient(256, 256, 0, 256, 256, 240);
      sgrad.addColorStop(0, "rgba(244, 63, 94, 0.35)");
      sgrad.addColorStop(0.4, "rgba(251, 146, 60, 0.18)");
      sgrad.addColorStop(0.75, "rgba(244, 63, 94, 0.06)");
      sgrad.addColorStop(1, "rgba(244, 63, 94, 0)");
      sctx.fillStyle = sgrad;
      sctx.fillRect(0, 0, 512, 512);

      [75, 135, 195].forEach((r, idx) => {
        sctx.strokeStyle = idx === 0 ? "rgba(254, 205, 211, 0.7)" : "rgba(244, 63, 94, 0.4)";
        sctx.lineWidth = 1.4;
        sctx.setLineDash(idx === 0 ? [6, 4] : [4, 4]);
        sctx.beginPath();
        sctx.ellipse(256, 256, r * 1.15, r * 0.85, 0.25, 0, Math.PI * 2);
        sctx.stroke();
      });
    }

    const saaTex = new THREE.CanvasTexture(saaCanvas);
    const saaMat = new THREE.MeshBasicMaterial({
      map: saaTex,
      transparent: true,
      opacity: 0.85,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const saaMesh = new THREE.Mesh(saaGeo, saaMat);
    saaMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), saaCenterPos.clone().normalize());
    earthGroup.add(saaMesh);

    // 4. SWIFT LEO ORBIT (570 km, Inclination 20.6°)
    const orbitRadius = 4.36;
    const inclination = (20.6 * Math.PI) / 180;

    const calcSwiftPos = (angle, nodalShift = 0) => {
      const x0 = orbitRadius * Math.cos(angle);
      const y0 = orbitRadius * Math.sin(angle) * Math.sin(inclination);
      const z0 = orbitRadius * Math.sin(angle) * Math.cos(inclination);

      const cosN = Math.cos(nodalShift);
      const sinN = Math.sin(nodalShift);
      const x = x0 * cosN - z0 * sinN;
      const z = x0 * sinN + z0 * cosN;
      return new THREE.Vector3(x, y0, z);
    };

    const orbitPoints = [];
    const orbitSegments = 200;
    for (let i = 0; i <= orbitSegments; i++) {
      const angle = (i / orbitSegments) * Math.PI * 2;
      orbitPoints.push(calcSwiftPos(angle, 0));
    }
    const orbitGeo = new THREE.BufferGeometry().setFromPoints(orbitPoints);
    const orbitMat = new THREE.LineBasicMaterial({
      color: 0xf43f5e,
      transparent: true,
      opacity: 0.85,
    });
    const orbitLine = new THREE.Line(orbitGeo, orbitMat);
    scene.add(orbitLine);

    // Ground Track on Earth
    const groundTrackPoints = [];
    for (let i = 0; i <= orbitSegments; i++) {
      const p = orbitPoints[i].clone().normalize().multiplyScalar(earthRadius * 1.008);
      groundTrackPoints.push(p);
    }
    const groundTrackGeo = new THREE.BufferGeometry().setFromPoints(groundTrackPoints);
    const groundTrackMat = new THREE.LineDashedMaterial({
      color: 0xf59e0b,
      dashSize: 0.18,
      gapSize: 0.12,
      transparent: true,
      opacity: 0.6,
    });
    const groundTrackLine = new THREE.Line(groundTrackGeo, groundTrackMat);
    groundTrackLine.computeLineDistances();
    earthGroup.add(groundTrackLine);

    // 5. SWIFT SPACECRAFT BEACON & AUTONOMOUS SLEW CONE
    const swiftGroup = new THREE.Group();
    scene.add(swiftGroup);

    const beaconGeo = new THREE.SphereGeometry(0.08, 16, 16);
    const beaconMat = new THREE.MeshBasicMaterial({ color: 0xf43f5e });
    const beaconMesh = new THREE.Mesh(beaconGeo, beaconMat);
    swiftGroup.add(beaconMesh);

    const haloGeo = new THREE.RingGeometry(0.14, 0.22, 24);
    const haloMat = new THREE.MeshBasicMaterial({
      color: 0xf43f5e,
      transparent: true,
      opacity: 0.65,
      side: THREE.DoubleSide,
    });
    const haloMesh = new THREE.Mesh(haloGeo, haloMat);
    swiftGroup.add(haloMesh);

    const gltfLoader = new GLTFLoader();
    gltfLoader.load(
      "/swift/models/swift.glb",
      (gltf) => {
        const model = gltf.scene;
        model.traverse((child) => {
          if (child.isMesh && child.material) {
            child.material.roughness = Math.max(0.25, child.material.roughness || 0.4);
            child.material.metalness = Math.min(0.85, child.material.metalness || 0.5);
            child.castShadow = true;
            child.receiveShadow = true;
          }
        });
        const box = new THREE.Box3().setFromObject(model);
        const sphere = box.getBoundingSphere(new THREE.Sphere());
        if (sphere.radius > 0) {
          model.position.copy(sphere.center).negate();
          const targetScale = 0.38 / sphere.radius;
          model.scale.setScalar(targetScale);
        }
        swiftGroup.add(model);
      },
      undefined,
      () => {
        const bus = new THREE.Mesh(
          new THREE.BoxGeometry(0.2, 0.22, 0.2),
          new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.8, roughness: 0.25 })
        );
        swiftGroup.add(bus);
      }
    );

    const nadirGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, -0.36, 0)]);
    const nadirMat = new THREE.LineBasicMaterial({ color: 0xf43f5e, transparent: true, opacity: 0.75 });
    const nadirLine = new THREE.Line(nadirGeo, nadirMat);
    swiftGroup.add(nadirLine);

    const coneGeo = new THREE.ConeGeometry(0.65, 2.2, 24, 1, true);
    coneGeo.translate(0, 1.1, 0);
    coneGeo.rotateX(Math.PI / 2);
    const coneMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const slewCone = new THREE.Mesh(coneGeo, coneMat);
    swiftGroup.add(slewCone);

    // 6. TDRSS GEOSTATIONARY SATELLITES & RELAY PACKETS
    const tdrssGroup = new THREE.Group();
    scene.add(tdrssGroup);

    const tdrssRadius = 9.8;
    const tdrssEastPos = new THREE.Vector3(
      tdrssRadius * Math.cos(-0.71),
      0,
      tdrssRadius * Math.sin(-0.71)
    );
    const tdrssWestPos = new THREE.Vector3(
      tdrssRadius * Math.cos(3.03),
      0,
      tdrssRadius * Math.sin(3.03)
    );

    [tdrssEastPos, tdrssWestPos].forEach((pos) => {
      const satMesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.15, 12, 12),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
      );
      satMesh.position.copy(pos);
      tdrssGroup.add(satMesh);

      const geoRing = new THREE.RingGeometry(0.2, 0.28, 16);
      const geoMesh = new THREE.Mesh(geoRing, new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide, transparent: true, opacity: 0.4 }));
      geoMesh.position.copy(pos);
      tdrssGroup.add(geoMesh);
    });

    const beamGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), tdrssEastPos]);
    const beamMat = new THREE.LineDashedMaterial({
      color: 0x38bdf8,
      dashSize: 0.35,
      gapSize: 0.2,
      transparent: true,
      opacity: 0.65,
    });
    const beamLine = new THREE.Line(beamGeo, beamMat);
    scene.add(beamLine);

    // 7. ANIMATION LOOP
    let animId;
    let orbitAngle = 0;
    let earthSpin = 0;
    let frameCount = 0;
    const clock = new THREE.Clock();

    const projectToScreen = (worldVec) => {
      const v = worldVec.clone().project(camera);
      const w = container.clientWidth || width;
      const h = container.clientHeight || height;
      const visible = v.z < 1 && v.x > -0.95 && v.x < 0.95 && v.y > -0.95 && v.y < 0.95;
      return {
        x: (v.x * 0.5 + 0.5) * w,
        y: (-(v.y * 0.5) + 0.5) * h,
        visible,
      };
    };

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const delta = clock.getDelta();

      if (isPlayingRef.current) {
        const speedMultiplier = simSpeedRef.current;
        orbitAngle += delta * 0.45 * speedMultiplier;
        earthSpin += delta * 0.05 * speedMultiplier;
      }

      earthMesh.rotation.y = earthSpin;
      cloudMesh.rotation.y = earthSpin * 1.12;

      const pos = calcSwiftPos(orbitAngle, 0);
      swiftGroup.position.copy(pos);
      haloMesh.lookAt(camera.position);

      const curSaaPos = saaCenterPos.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), earthSpin);
      const distToSaa = pos.distanceTo(curSaaPos);
      const inSaaNow = distToSaa < 1.35;
      setIsInSaa(inSaaNow);

      if (inSaaNow) {
        beaconMat.color.setHex(0xfb923c);
        haloMat.color.setHex(0xfb923c);
      } else {
        beaconMat.color.setHex(0xf43f5e);
        haloMat.color.setHex(0xf43f5e);
      }

      const closestTdrss = pos.distanceTo(tdrssEastPos) < pos.distanceTo(tdrssWestPos) ? tdrssEastPos : tdrssWestPos;
      const bPos = beamLine.geometry.attributes.position;
      bPos.setXYZ(0, pos.x, pos.y, pos.z);
      bPos.setXYZ(1, closestTdrss.x, closestTdrss.y, closestTdrss.z);
      bPos.needsUpdate = true;
      beamLine.computeLineDistances();

      if (viewModeRef.current === "saa") {
        controls.target.lerp(curSaaPos, 0.04);
        camera.position.lerp(curSaaPos.clone().normalize().multiplyScalar(9.5).add(new THREE.Vector3(0, 2, 2)), 0.04);
      } else if (viewModeRef.current === "slew") {
        controls.target.lerp(pos, 0.05);
        camera.position.lerp(pos.clone().add(new THREE.Vector3(2, 1.5, 3)), 0.05);
        slewCone.rotation.y += delta * 1.2;
      } else {
        controls.target.lerp(new THREE.Vector3(0, 0, 0), 0.04);
      }

      controls.update();
      renderer.render(scene, camera);

      frameCount++;
      if (frameCount % 3 === 0) {
        setSwiftScreenPos(projectToScreen(pos));
        setSaaScreenPos(projectToScreen(curSaaPos));
      }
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
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const epoch = SWIFT_EPOCHS[activeEpoch] || SWIFT_EPOCHS[0];

  return (
    <section className="section mission-section swift-section soho-section" id="trajectory">
      <div className="psp-wrap swift-wrap">
        {/* Section Header */}
        <div className="psp-section-head mission-section-head swift-section-header">
          <div className="psp-badge-row swift-badge-row">
            <span className="psp-pill swift-pill">
              <span className="psp-dot pulse" style={{ background: "var(--swift-accent, #F43F5E)" }} />
              {isUk ? "3D-ОРБІТАЛЬНА ДИНАМІКА · LEO 570 КМ" : "3D ORBITAL DYNAMICS · 570 KM LEO"}
            </span>
            <span className="psp-pill swift-pill">
              ⚡ {isUk ? "АВТОНОМНИЙ ПОВОРОТ 50° ЗА <50 СЕК" : "AUTONOMOUS SLEW 50° IN <50S"}
            </span>
            <span className="psp-pill swift-pill">
              📡 {isUk ? "TDRSS СУПУТНИКОВИЙ ЗВ'ЯЗОК" : "TDRSS SPACE RELAY LINK"}
            </span>
          </div>

          <h2 className="psp-section-title mission-section-title swift-section-title">
            {isUk
              ? "Орбітальний Трекер Swift: Полювання за Спалахами на Низькій Орбіті"
              : "Swift Orbital Tracker: Low Earth Orbit Burst Hunting"}
          </h2>
          <p className="psp-section-sub mission-section-description swift-section-desc">
            {isUk
              ? "Інтерактивна тривимірна симуляція орбіти Swift (570 км, нахил 20.6°), проходження Південно-Атлантичної Аномалії (SAA) із захисним вимкненням високої напруги BAT та передачі координат через супутники TDRSS."
              : "Interactive 3D simulation of Swift's 570 km circular LEO orbit (20.6° inclination), South Atlantic Anomaly (SAA) passage with detector high-voltage safing, and real-time TDRSS coordinate broadcast."}
          </p>
        </div>

        {/* 3D Simulation Canvas Container */}
        <div
          className="swift-glass-panel soho-glass-panel"
          style={{
            position: "relative",
            width: "100%",
            height: 540,
            padding: 0,
            borderRadius: 18,
            overflow: "hidden",
            background: "radial-gradient(circle at center, rgba(30, 20, 45, 0.4) 0%, rgba(3, 7, 18, 0.98) 100%)",
            border: "1px solid rgba(244, 63, 94, 0.25)",
            boxShadow: "0 16px 48px rgba(0, 0, 0, 0.7), 0 0 32px rgba(244, 63, 94, 0.08)",
          }}
        >
          <div ref={mountRef} style={{ width: "100%", height: "100%" }} />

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
                border: "1px solid rgba(244, 63, 94, 0.35)",
                fontSize: 11,
                fontFamily: "var(--font-mono)",
                color: "var(--swift-accent, #F43F5E)",
                fontWeight: 700,
                display: "flex",
                alignItems: "center",
                gap: 8,
                pointerEvents: "auto",
              }}
            >
              <span className="swift-dot pulse crimson" />
              <span>{isUk ? "РЕАЛІСТИЧНА 3D-МЕХАНІКА LEO (570 КМ, 20.6°)" : "3D REALISTIC LEO ORBIT (570 KM, 20.6° TILT)"}</span>
            </div>

            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", pointerEvents: "auto" }}>
              <button
                type="button"
                className="psp-btn-secondary mission-btn-secondary"
                style={{
                  fontSize: 11,
                  padding: "6px 12px",
                  background: viewMode === "leo" ? "var(--swift-accent, #F43F5E)" : "rgba(11, 15, 29, 0.85)",
                  color: "#FFFFFF",
                  border: "1px solid rgba(244, 63, 94, 0.35)",
                }}
                onClick={() => setViewMode("leo")}
              >
                {isUk ? "Орбіта LEO (570 км)" : "LEO Orbit (570 km)"}
              </button>
              <button
                type="button"
                className="psp-btn-secondary mission-btn-secondary"
                style={{
                  fontSize: 11,
                  padding: "6px 12px",
                  background: viewMode === "saa" ? "var(--swift-amber, #FB923C)" : "rgba(11, 15, 29, 0.85)",
                  color: "#FFFFFF",
                  border: "1px solid rgba(251, 146, 60, 0.4)",
                }}
                onClick={() => setViewMode("saa")}
              >
                {isUk ? "Аномалія SAA" : "SAA Anomaly"}
              </button>
              <button
                type="button"
                className="psp-btn-secondary mission-btn-secondary"
                style={{
                  fontSize: 11,
                  padding: "6px 12px",
                  background: viewMode === "slew" ? "var(--swift-cyan, #38BDF8)" : "rgba(11, 15, 29, 0.85)",
                  color: "#FFFFFF",
                  border: "1px solid rgba(56, 189, 248, 0.4)",
                }}
                onClick={() => setViewMode("slew")}
              >
                {isUk ? "Конус розвороту 50°" : "50° Slew Cone"}
              </button>
              <button
                type="button"
                onClick={() => setIsPlaying(!isPlaying)}
                className="psp-btn-secondary mission-btn-secondary"
                style={{
                  fontSize: 11,
                  padding: "6px 10px",
                  background: "rgba(11, 15, 29, 0.85)",
                  color: "#FFFFFF",
                  border: "1px solid rgba(255, 255, 255, 0.15)",
                }}
              >
                {isPlaying ? "⏸" : "▶"}
              </button>
              <button
                type="button"
                onClick={() => setSimSpeed(simSpeed === 1 ? 2 : simSpeed === 2 ? 4 : 1)}
                className="psp-btn-secondary mission-btn-secondary"
                style={{
                  fontSize: 11,
                  padding: "6px 10px",
                  background: "rgba(11, 15, 29, 0.85)",
                  color: "var(--swift-cyan)",
                  border: "1px solid rgba(56, 189, 248, 0.3)",
                }}
              >
                {simSpeed}x
              </button>
            </div>
          </div>

          {/* Top-Left Orbital Telemetry Overlay Card (Matching SDO & Euclid) */}
          <div
            style={{
              position: "absolute",
              top: 66,
              left: 18,
              zIndex: 10,
              background: "rgba(9, 11, 24, 0.88)",
              backdropFilter: "blur(14px)",
              padding: "14px 18px",
              borderRadius: 12,
              border: "1px solid rgba(244, 63, 94, 0.28)",
              fontFamily: "var(--font-mono)",
              fontSize: 11.5,
              lineHeight: 1.6,
              maxWidth: 325,
              boxShadow: "0 8px 30px rgba(0, 0, 0, 0.7)",
            }}
          >
            <div style={{ color: "var(--swift-accent, #F43F5E)", fontWeight: 700, borderBottom: "1px solid rgba(244, 63, 94, 0.2)", paddingBottom: 6, marginBottom: 8, display: "flex", justifyContent: "space-between" }}>
              <span>{isUk ? "ТЕЛЕМЕТРІЯ ОРБІТИ LEO" : "LEO ORBIT TELEMETRY"}</span>
              <span>SWIFT // TDRSS</span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: "4px 12px" }}>
              <span style={{ color: "#94a3b8" }}>{isUk ? "Висота орбіти:" : "Orbital Altitude:"}</span>
              <span style={{ color: "#fff", fontWeight: 700 }}>570 km (Circular)</span>

              <span style={{ color: "#94a3b8" }}>{isUk ? "Нахил орбіти:" : "Inclination:"}</span>
              <span style={{ color: "var(--swift-violet, #C084FC)", fontWeight: 700 }}>20.6° (Cape Canaveral)</span>

              <span style={{ color: "#94a3b8" }}>{isUk ? "Орбітальна швидкість:" : "Orbital Speed:"}</span>
              <span style={{ color: "var(--swift-cyan, #38BDF8)", fontWeight: 700 }}>7.57 km/s (27,250 km/h)</span>

              <span style={{ color: "#94a3b8" }}>{isUk ? "Період обертання:" : "Orbital Period:"}</span>
              <span style={{ color: "#fff", fontWeight: 700 }}>{isUk ? "95.8 хв (~15 об/добу)" : "95.8 min (~15 orbits/d)"}</span>

              <span style={{ color: "#94a3b8" }}>{isUk ? "Швидкість розвороту:" : "Slew Agility:"}</span>
              <span style={{ color: "var(--swift-accent, #F43F5E)", fontWeight: 700 }}>50° &lt; 50s (4 Wheels)</span>

              <span style={{ color: "#94a3b8" }}>{isUk ? "Статус зони SAA:" : "SAA Radiation Status:"}</span>
              <span style={{ color: isInSaa ? "var(--swift-amber)" : "#10b981", fontWeight: 700 }}>
                {isInSaa ? (isUk ? "⚠️ SAA: ЗАХИСТ HV" : "⚠️ SAA: HV SAFED") : (isUk ? "✓ НОМІНАЛЬНИЙ ОГЛЯД" : "✓ NOMINAL SURVEY")}
              </span>
            </div>
          </div>

          {/* Floating Screen-Space Tags over 3D Entities */}
          {swiftScreenPos.visible && (
            <div
              style={{
                position: "absolute",
                left: swiftScreenPos.x,
                top: swiftScreenPos.y,
                transform: "translate(-50%, -135%)",
                pointerEvents: "none",
                zIndex: 12,
                whiteSpace: "nowrap",
                background: "rgba(10, 15, 30, 0.9)",
                border: "1px solid rgba(244, 63, 94, 0.7)",
                boxShadow: "0 0 14px rgba(244, 63, 94, 0.45)",
                color: "#FFE4E6",
                padding: "3px 8px",
                borderRadius: 6,
                fontSize: 11,
                fontFamily: "var(--font-mono)",
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--swift-accent, #F43F5E)" }} />
              <span>{isUk ? "🛰️ Swift (LEO 570 км · BAT 1.4 sr)" : "🛰️ Swift (LEO 570 km · BAT 1.4 sr)"}</span>
            </div>
          )}

          {saaScreenPos.visible && (
            <div
              style={{
                position: "absolute",
                left: saaScreenPos.x,
                top: saaScreenPos.y,
                transform: "translate(-50%, 65%)",
                pointerEvents: "none",
                zIndex: 12,
                whiteSpace: "nowrap",
                background: "rgba(251, 146, 60, 0.22)",
                backdropFilter: "blur(8px)",
                border: "1px solid rgba(251, 146, 60, 0.55)",
                color: "#FED7AA",
                padding: "3px 8px",
                borderRadius: 6,
                fontSize: 10,
                fontFamily: "var(--font-mono)",
                fontWeight: 600,
              }}
            >
              {isUk ? "⚠️ Зона радіації SAA (Бразильська аномалія)" : "⚠️ South Atlantic Anomaly (SAA Belt)"}
            </div>
          )}

          {/* Bottom Visual Legend */}
          <div
            style={{
              position: "absolute",
              bottom: 12,
              left: 16,
              display: "flex",
              flexWrap: "wrap",
              gap: 14,
              alignItems: "center",
              zIndex: 10,
              background: "rgba(10, 15, 30, 0.82)",
              backdropFilter: "blur(10px)",
              padding: "6px 14px",
              borderRadius: 20,
              border: "1px solid rgba(244, 63, 94, 0.25)",
              fontSize: 11,
              fontFamily: "var(--font-mono)",
              color: "#cbd5e1",
              pointerEvents: "none",
            }}
          >
            <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#F43F5E" }} />
              <span>{isUk ? "Орбіта LEO 570 км (період 95.8 хв)" : "LEO Orbit 570 km (95.8 min period)"}</span>
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#38BDF8" }} />
              <span>{isUk ? "S-Band TDRSS Релей (GCN < 15 сек)" : "S-Band TDRSS Relay (GCN < 15s)"}</span>
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#FB923C" }} />
              <span>{isUk ? "Аномалія SAA (Авто-захист детекторів)" : "SAA Radiation Zone (Detector HV Safing)"}</span>
            </span>
          </div>

          {/* Bottom Mouse Hint */}
          <div
            style={{
              position: "absolute",
              bottom: 12,
              right: 16,
              fontSize: 10.5,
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

        {/* Interactive Flight Scrubber / Milestone Epochs (Matching Euclid & SDO) */}
        <div
          style={{
            marginTop: 20,
            background: "rgba(10, 15, 30, 0.65)",
            border: "1px solid rgba(244, 63, 94, 0.22)",
            borderRadius: 14,
            padding: "18px 24px",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 14,
              flexWrap: "wrap",
              gap: 10,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--swift-accent, #F43F5E)" }} />
              <h3 style={{ margin: 0, fontSize: 15, fontFamily: "var(--font-display)", color: "#fff" }}>
                {isUk ? "Хронологія польоту та ключові віхи місії Swift" : "Flight Timeline & Swift Mission Milestones"}
              </h3>
            </div>
            <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
              {isUk ? "Низька навколоземна орбіта LEO · 22 роки відкриттів" : "Low Earth Orbit (570 km) · 22 Years of Discoveries"}
            </span>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(125px, 1fr))",
              gap: 8,
              marginBottom: 16,
            }}
          >
            {SWIFT_EPOCHS.map((ep, idx) => {
              const isSel = idx === activeEpoch;
              return (
                <button
                  key={ep.year}
                  type="button"
                  onClick={() => setActiveEpoch(idx)}
                  style={{
                    background: isSel
                      ? "linear-gradient(135deg, rgba(244, 63, 94, 0.28) 0%, rgba(192, 132, 252, 0.14) 100%)"
                      : "rgba(255,255,255,0.04)",
                    border: isSel ? "1px solid var(--swift-accent, #F43F5E)" : "1px solid rgba(255, 255, 255, 0.08)",
                    borderRadius: 8,
                    padding: "8px 10px",
                    textAlign: "left",
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                    fontFamily: "var(--font-mono)",
                  }}
                >
                  <div style={{ fontSize: 11, fontWeight: 700, color: isSel ? "var(--swift-accent)" : "#FFFFFF" }}>
                    {ep.year}
                  </div>
                  <div style={{ fontSize: 10, color: "var(--text-dim)", marginTop: 2, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                    {isUk ? ep.dateUk : ep.dateEn}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Epoch Detailed Card */}
          <div
            style={{
              padding: "16px 20px",
              borderRadius: 10,
              background: "rgba(255, 255, 255, 0.02)",
              border: "1px solid rgba(244, 63, 94, 0.2)",
              display: "grid",
              gridTemplateColumns: "1.4fr 0.6fr",
              gap: 16,
              alignItems: "center",
            }}
          >
            <div>
              <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 6, flexWrap: "wrap" }}>
                <span className="swift-badge swift-badge-accent mission-badge" style={{ fontSize: 10 }}>
                  {isUk ? epoch.dateUk : epoch.dateEn}
                </span>
                <h4 style={{ margin: 0, fontSize: 15, fontWeight: 700, color: "#FFFFFF", fontFamily: "var(--font-display)" }}>
                  {isUk ? epoch.titleUk : epoch.titleEn}
                </h4>
              </div>
              <p style={{ margin: 0, fontSize: 13, color: "rgba(226, 232, 240, 0.9)", lineHeight: 1.6 }}>
                {isUk ? epoch.bodyUk : epoch.bodyEn}
              </p>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 6, borderLeft: "1px solid rgba(255, 255, 255, 0.08)", paddingLeft: 16 }}>
              <div>
                <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)", display: "block" }}>
                  {isUk ? "КЛЮЧОВА ШВИДКІСТЬ / ПАРАМЕТР" : "KEY DYNAMICS METRIC"}
                </span>
                <strong style={{ fontSize: 12, fontFamily: "var(--font-mono)", color: "var(--swift-cyan)" }}>
                  {isUk ? epoch.speedUk : epoch.speedEn}
                </strong>
              </div>
              <div>
                <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)", display: "block" }}>
                  {isUk ? "МАСШТАБ / ДИСТАНЦІЯ" : "SCALE / DISTANCE"}
                </span>
                <strong style={{ fontSize: 12, fontFamily: "var(--font-mono)", color: "var(--swift-gold)" }}>
                  {isUk ? epoch.distUk : epoch.distEn}
                </strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
