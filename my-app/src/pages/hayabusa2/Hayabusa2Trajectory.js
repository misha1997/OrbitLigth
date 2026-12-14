import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";

const HYB2_EPOCHS = [
  {
    year: "2014",
    dateUk: "3 грудня 2014",
    dateEn: "3 Dec 2014",
    titleUk: "Старт ракети H-IIA 202 з космодрому Танеґасіма",
    titleEn: "H-IIA 202 Launch from Tanegashima & Ion Cruise",
    bodyUk: "Ракета H-IIA 202 вивела 609-кілограмовий зонд Hayabusa2 на геліоцентричну орбіту. Увімкнено чотири ксенонові іонні двигуни μ10 для 3.5-річного міжпланетного перельоту.",
    bodyEn: "H-IIA 202 lifted off from Tanegashima, injecting the 609 kg Hayabusa2 spacecraft into heliocentric orbit powered by four μ10 microwave-discharge xenon ion engines.",
    speedUk: "Швидкість: 31.2 км/с (геліоцентр.)",
    speedEn: "Velocity: 31.2 km/s (heliocentric)",
    distUk: "Тяга: 4 × 8 мН (іони ксенону)",
    distEn: "Thrust: 4 × 8 mN (Xenon Ion)",
  },
  {
    year: "2018",
    dateUk: "27 червня 2018",
    dateEn: "27 Jun 2018",
    titleUk: "Прибуття до (162173) Рюґу та позиція Box-A (20 км)",
    titleEn: "Arrival at (162173) Ryugu & 20 km Home Position",
    bodyUk: "Після 3.2 млрд км шляху зонд завис у «Home Position» (Box-A) за 20 км від обертового ромбоподібного астероїда Рюґу діаметром 900 м і скинув ровери MINERVA-II1 та модуль MASCOT.",
    bodyEn: "After a 3.2 billion km journey, Hayabusa2 stationed itself at the 20 km Home Position (Box-A) above 900 m diamond-shaped asteroid Ryugu and deployed MINERVA-II1 and MASCOT.",
    speedUk: "Відносна швидкість: < 1 см/с",
    speedEn: "Relative speed: < 1 cm/s",
    distUk: "Дистанція: 20.0 км (Box-A)",
    distEn: "Station: 20.0 km (Box-A)",
  },
  {
    year: "2019 TD1",
    dateUk: "21 лютого 2019",
    dateEn: "21 Feb 2019",
    titleUk: "Перше торкання TD1 та постріл танталової кулі",
    titleEn: "First Touchdown (TD1) & Tantalum Projectile Firing",
    bodyUk: "Автономне зниження між гострими валунами майданчика L08-E1 за світловідбивним маркером. Постріл 5-грамової кулі зі швидкістю 300 м/с зібрав первинний поверхневий реголіт у камеру А.",
    bodyEn: "Autonomous descent onto boulder-strewn site L08-E1 locked to a reflective target marker. A 5 g tantalum bullet fired at 300 m/s lofted surface regolith into Chamber A.",
    speedUk: "Куля: 300 м/с (5 г Ta)",
    speedEn: "Bullet: 300 m/s (5 g Ta)",
    distUk: "Точність посадки: 1.0 метр",
    distEn: "Touchdown precision: 1.0 m",
  },
  {
    year: "2019 SCI",
    dateUk: "5 квітня 2019",
    dateEn: "5 Apr 2019",
    titleUk: "Кінетичний удар SCI та другий забір глибинних порід (PPTD)",
    titleEn: "SCI Kinetic Impactor & Subsurface Touchdown (PPTD)",
    bodyUk: "Мідний кумулятивний ударник масою 2.5 кг на швидкості 2 км/с вибив 14.5-метровий кратер Omusubi-Kororin. 11 липня зонд сів за 20 м від кратера, зібравши підземні породи в камеру С.",
    bodyEn: "A 2.5 kg copper shaped-charge liner hit Ryugu at 2 km/s, excavating a 14.5 m artificial crater. On July 11, Hayabusa2 touched down adjacent to the crater, capturing pristine subsurface grains.",
    speedUk: "Ударник: 2 000 м/с (2.5 кг Cu)",
    speedEn: "Impactor: 2,000 m/s (2.5 kg Cu)",
    distUk: "Кратер: Ø 14.5 м (глибина 2.3 м)",
    distEn: "Crater: Ø 14.5 m (2.3 m deep)",
  },
  {
    year: "2020",
    dateUk: "6 грудня 2020",
    dateEn: "6 Dec 2020",
    titleUk: "Повернення капсули у Вумері (5.424 г зразків) та старт #SHIN",
    titleEn: "Woomera Capsule Recovery (5.424 g) & Extended Escape",
    bodyUk: "Герметична капсула увійшла в атмосферу Землі на швидкості 12 км/с і приземлилася в пустелі Вумера (Австралія), доставивши 5.424 г реголіту та газів, а сам зонд вирушив до нових астероїдів.",
    bodyEn: "The re-entry capsule entered Earth's atmosphere at 12 km/s and parachuted into Woomera, Australia with 5.424 g of pristine samples, while the main spacecraft diverted onto an extended cruise.",
    speedUk: "Вхід у атмосферу: 12.0 км/с",
    speedEn: "Atmospheric entry: 12.0 km/s",
    distUk: "Доставлено: 5.424 г (54× плану)",
    distEn: "Returned: 5.424 g (54× goal)",
  },
  {
    year: "2026–2028",
    dateUk: "Липень 2026 – квітень 2028",
    dateEn: "Jul 2026 – Apr 2028",
    titleUk: "Проліт Торіфуне та план зустрічі з 2015 BM510",
    titleEn: "Torifune flyby and planned 2015 BM510 encounter",
    bodyUk: "5 липня 2026 року зонд пройшов приблизно за 400 м від поверхні Торіфуне зі швидкістю 5,3 км/с. Наступним JAXA планує проліт 2015 BM510 у квітні 2028 року.",
    bodyEn: "On 5 July 2026, Hayabusa2 passed about 400 m from Torifune’s surface at 5.3 km/s. JAXA plans a flyby of 2015 BM510 for April 2028.",
    speedUk: "Проліт Торіфуне: 5.0 км/с",
    speedEn: "Torifune flyby: 5.0 km/s",
    distUk: "Ціль 2028: 2015 BM510",
    distEn: "2028 target: 2015 BM510",
  },
];

export default function Hayabusa2Trajectory({ isUk }) {
  const mountRef = useRef(null);
  const [activeEpoch, setActiveEpoch] = useState(3);
  const [viewMode, setViewMode] = useState("heliocentric"); // "heliocentric", "ryugu_box", "torifune"
  const [isPlaying, setIsPlaying] = useState(true);
  const [simSpeed, setSimSpeed] = useState(1);

  const [hyb2ScreenPos, setHyb2ScreenPos] = useState({ x: -100, y: -100, visible: false });
  const [ryuguScreenPos, setRyuguScreenPos] = useState({ x: -100, y: -100, visible: false });
  const [earthScreenPos, setEarthScreenPos] = useState({ x: -100, y: -100, visible: false });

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
    camera.position.set(0, 18, 24);

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.minDistance = 3.5;
    controls.maxDistance = 55.0;
    controls.target.set(0, 0, 0);

    // 1. LIGHTING & STARFIELD
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambientLight);

    const sunLight = new THREE.PointLight(0xfff4cc, 4.5, 160);
    sunLight.position.set(0, 0, 0);
    scene.add(sunLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.6);
    dirLight.position.set(20, 25, 20);
    scene.add(dirLight);

    const starGeo = new THREE.BufferGeometry();
    const starCount = 2800;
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
    scene.add(new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 0.75, transparent: true, opacity: 0.85 })));

    // 2. SUN AT HELIOCENTRIC ORIGIN
    const sunGroup = new THREE.Group();
    scene.add(sunGroup);
    const sunMesh = new THREE.Mesh(
      new THREE.SphereGeometry(1.15, 32, 32),
      new THREE.MeshBasicMaterial({ color: 0xfcd34d })
    );
    sunGroup.add(sunMesh);

    const coronaMesh = new THREE.Mesh(
      new THREE.SphereGeometry(1.65, 32, 32),
      new THREE.MeshBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.25, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    sunGroup.add(coronaMesh);

    // 3. EARTH ORBIT (1.00 AU -> radius 7.5)
    const earthOrbitR = 7.5;
    const earthPts = [];
    for (let i = 0; i <= 160; i++) {
      const a = (i / 160) * Math.PI * 2;
      earthPts.push(new THREE.Vector3(earthOrbitR * Math.cos(a), 0, earthOrbitR * Math.sin(a)));
    }
    scene.add(
      new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(earthPts),
        new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.45 })
      )
    );

    const earthGroup = new THREE.Group();
    scene.add(earthGroup);
    const earthMesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.42, 32, 32),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.6, metalness: 0.1, emissive: 0x0c4a6e, emissiveIntensity: 0.35 })
    );
    earthGroup.add(earthMesh);

    // 4. RYUGU ORBIT (0.96 AU Perihelion to 1.42 AU Aphelion, inclination 5.88°)
    const ryuguA = 9.2;
    const ryuguE = 0.19;
    const ryuguB = ryuguA * Math.sqrt(1 - ryuguE * ryuguE);
    const ryuguInc = (5.88 * Math.PI) / 180;
    const calcRyuguPos = (angle) => {
      const x = ryuguA * Math.cos(angle) - ryuguA * ryuguE;
      const z = ryuguB * Math.sin(angle);
      const y = z * Math.sin(ryuguInc);
      return new THREE.Vector3(x, y, z * Math.cos(ryuguInc));
    };

    const ryuguOrbitPts = [];
    for (let i = 0; i <= 180; i++) {
      ryuguOrbitPts.push(calcRyuguPos((i / 180) * Math.PI * 2));
    }
    scene.add(
      new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(ryuguOrbitPts),
        new THREE.LineDashedMaterial({ color: 0xf59e0b, dashSize: 0.35, gapSize: 0.18, transparent: true, opacity: 0.75 })
      ).computeLineDistances()
    );

    // Diamond-shaped spinning Ryugu mesh (octahedral top-shape)
    const ryuguGroup = new THREE.Group();
    scene.add(ryuguGroup);
    const ryuguGeo = new THREE.OctahedronGeometry(0.52, 1);
    ryuguGeo.scale(1.12, 0.88, 1.12);
    const ryuguMat = new THREE.MeshStandardMaterial({
      color: 0x475569,
      roughness: 0.92,
      metalness: 0.08,
      flatShading: true,
    });
    const ryuguMesh = new THREE.Mesh(ryuguGeo, ryuguMat);
    ryuguGroup.add(ryuguMesh);

    // 5. HAYABUSA2 SPACECRAFT & XENON ION PLUME
    const hyb2Group = new THREE.Group();
    scene.add(hyb2Group);

    const haloMesh = new THREE.Mesh(
      new THREE.RingGeometry(0.22, 0.32, 24),
      new THREE.MeshBasicMaterial({ color: 0xf59e0b, side: THREE.DoubleSide, transparent: true, opacity: 0.8 })
    );
    hyb2Group.add(haloMesh);

    // Cyan Xenon Ion Engine Plume
    const plumeGeo = new THREE.ConeGeometry(0.14, 0.75, 16, 1, true);
    plumeGeo.translate(0, -0.4, 0);
    plumeGeo.rotateX(Math.PI / 2);
    const plumeMesh = new THREE.Mesh(
      plumeGeo,
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.65, side: THREE.DoubleSide, blending: THREE.AdditiveBlending })
    );
    hyb2Group.add(plumeMesh);

    const gltfLoader = new GLTFLoader();
    gltfLoader.load(
      "/hayabusa2/models/hayabusa2.glb",
      (gltf) => {
        const model = gltf.scene;
        const box = new THREE.Box3().setFromObject(model);
        const sphere = box.getBoundingSphere(new THREE.Sphere());
        if (sphere.radius > 0) {
          model.position.copy(sphere.center).negate();
          model.scale.setScalar(0.55 / sphere.radius);
        }
        hyb2Group.add(model);
      },
      undefined,
      () => {
        const bus = new THREE.Mesh(
          new THREE.BoxGeometry(0.24, 0.24, 0.24),
          new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.7, roughness: 0.3 })
        );
        hyb2Group.add(bus);
      }
    );

    // LIDAR laser beam from Hayabusa2 to Ryugu
    const lidarGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), new THREE.Vector3(1, 0, 0)]);
    const lidarLine = new THREE.Line(
      lidarGeo,
      new THREE.LineBasicMaterial({ color: 0x10b981, transparent: true, opacity: 0.75 })
    );
    scene.add(lidarLine);

    // 6. ANIMATION LOOP
    let animId;
    let angle = 0.7;
    let earthAngle = 0.3;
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
        angle += delta * 0.22 * simSpeedRef.current;
        earthAngle += delta * 0.31 * simSpeedRef.current;
      }

      ryuguMesh.rotation.y += delta * 0.9;

      const ePos = new THREE.Vector3(earthOrbitR * Math.cos(earthAngle), 0, earthOrbitR * Math.sin(earthAngle));
      earthGroup.position.copy(ePos);

      const rPos = calcRyuguPos(angle);
      ryuguGroup.position.copy(rPos);

      // Position Hayabusa2 in Home Position (Box-A) offset from Ryugu toward Earth/Sun
      const offsetDir = rPos.clone().normalize().multiplyScalar(-1.35).add(new THREE.Vector3(0, 0.45, 0));
      const hPos = rPos.clone().add(offsetDir);
      hyb2Group.position.copy(hPos);
      hyb2Group.lookAt(rPos);
      haloMesh.lookAt(camera.position);

      // Update LIDAR beam between Hayabusa2 and Ryugu
      const lAttr = lidarLine.geometry.attributes.position;
      lAttr.setXYZ(0, hPos.x, hPos.y, hPos.z);
      lAttr.setXYZ(1, rPos.x, rPos.y, rPos.z);
      lAttr.needsUpdate = true;

      if (viewModeRef.current === "ryugu_box") {
        controls.target.lerp(rPos, 0.06);
        camera.position.lerp(rPos.clone().add(new THREE.Vector3(-3.2, 1.8, 3.4)), 0.05);
      } else if (viewModeRef.current === "torifune") {
        controls.target.lerp(hPos, 0.06);
        camera.position.lerp(hPos.clone().add(new THREE.Vector3(1.8, 1.1, 2.2)), 0.05);
      } else {
        controls.target.lerp(new THREE.Vector3(0, 0, 0), 0.04);
      }

      controls.update();
      renderer.render(scene, camera);

      frameCount++;
      if (frameCount % 3 === 0) {
        setHyb2ScreenPos(projectToScreen(hPos));
        setRyuguScreenPos(projectToScreen(rPos));
        setEarthScreenPos(projectToScreen(ePos));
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

  const epoch = HYB2_EPOCHS[activeEpoch] || HYB2_EPOCHS[0];

  return (
    <section className="section mission-section hyb2-section soho-section" id="trajectory">
      <div className="hyb2-wrap psp-wrap">
        {/* Section Header */}
        <div className="psp-section-head mission-section-head hyb2-section-header">
          <div className="psp-badge-row hyb2-badge-row">
            <span className="psp-pill hyb2-pill">
              <span className="psp-dot pulse" style={{ background: "var(--hyb2-accent, #F59E0B)" }} />
              {isUk ? "3D-ГЕЛІОЦЕНТРИЧНА ДИНАМІКА · КРУЇЗ НА ІОННИХ ДВИГУНАХ" : "3D HELIOCENTRIC DYNAMICS · XENON ION CRUISE"}
            </span>
            <span className="psp-pill hyb2-pill">
              ☄️ {isUk ? "ПОЗИЦІЯ BOX-A (20 КМ НАД РЮҐУ)" : "20 KM RYUGU HOME POSITION (BOX-A)"}
            </span>
            <span className="psp-pill hyb2-pill">
              ⚡ {isUk ? "РОЗШИРЕНА МІСІЯ #SHIN → 2015 BM510" : "EXTENDED #SHIN → 2015 BM510"}
            </span>
          </div>

          <h2 className="psp-section-title mission-section-title hyb2-section-title">
            {isUk
              ? "Міжпланетна Траєкторія Hayabusa2: Від Рюґу до Торіфуне та 2015 BM510"
              : "Hayabusa2 Interplanetary Trajectory: From Ryugu to Torifune & 2015 BM510"}
          </h2>
          <p className="psp-section-sub mission-section-description hyb2-section-desc">
            {isUk
              ? "Інтерактивна 3D-модель геліоцентричного перельоту на мікрохвильових іонних двигунах μ10, зависання в точці Box-A на відстані 20 км від ромбоподібного астероїда (162173) Рюґу з лазерним наведенням LIDAR та маршруту розширеної місії."
              : "Interactive 3D simulation of the μ10 xenon ion heliocentric transfer, 20 km Home Position (Box-A) hovering above diamond-shaped asteroid (162173) Ryugu with LIDAR lock, and the Hayabusa2# extended trajectory."}
          </p>
        </div>

        {/* 3D Simulation Canvas Container */}
        <div
          className="hyb2-glass-panel soho-glass-panel"
          style={{
            position: "relative",
            width: "100%",
            height: 540,
            padding: 0,
            borderRadius: 18,
            overflow: "hidden",
            background: "radial-gradient(circle at center, rgba(35, 25, 10, 0.35) 0%, rgba(3, 7, 18, 0.98) 100%)",
            border: "1px solid rgba(245, 158, 11, 0.25)",
            boxShadow: "0 16px 48px rgba(0, 0, 0, 0.75), 0 0 32px rgba(245, 158, 11, 0.08)",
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
                border: "1px solid rgba(245, 158, 11, 0.35)",
                fontSize: 11,
                fontFamily: "var(--font-mono)",
                color: "var(--hyb2-gold, #FCD34D)",
                fontWeight: 700,
                display: "flex",
                alignItems: "center",
                gap: 8,
                pointerEvents: "auto",
              }}
            >
              <span className="hyb2-dot pulse gold" />
              <span>{isUk ? "АСТРОДИНАМІКА АСТЕРОЇДА APOLLO-КЛАСУ (0.96–1.42 А.О.)" : "APOLLO-CLASS ASTEROID ASTRODYNAMICS (0.96–1.42 AU)"}</span>
            </div>

            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", pointerEvents: "auto" }}>
              <button
                type="button"
                className="psp-btn-secondary mission-btn-secondary"
                style={{
                  fontSize: 11,
                  padding: "6px 12px",
                  background: viewMode === "heliocentric" ? "var(--hyb2-accent, #F59E0B)" : "rgba(11, 15, 29, 0.85)",
                  color: viewMode === "heliocentric" ? "#090A14" : "#FFFFFF",
                  fontWeight: 700,
                  border: "1px solid rgba(245, 158, 11, 0.35)",
                }}
                onClick={() => setViewMode("heliocentric")}
              >
                {isUk ? "Геліоцентрична орбіта" : "Heliocentric Orbit"}
              </button>
              <button
                type="button"
                className="psp-btn-secondary mission-btn-secondary"
                style={{
                  fontSize: 11,
                  padding: "6px 12px",
                  background: viewMode === "ryugu_box" ? "var(--hyb2-accent, #F59E0B)" : "rgba(11, 15, 29, 0.85)",
                  color: viewMode === "ryugu_box" ? "#090A14" : "#FFFFFF",
                  fontWeight: 700,
                  border: "1px solid rgba(245, 158, 11, 0.35)",
                }}
                onClick={() => setViewMode("ryugu_box")}
              >
                {isUk ? "Зависання Box-A (Рюґу)" : "Ryugu Box-A (20 km)"}
              </button>
              <button
                type="button"
                className="psp-btn-secondary mission-btn-secondary"
                style={{
                  fontSize: 11,
                  padding: "6px 12px",
                  background: viewMode === "torifune" ? "var(--hyb2-cyan, #38BDF8)" : "rgba(11, 15, 29, 0.85)",
                  color: viewMode === "torifune" ? "#090A14" : "#FFFFFF",
                  fontWeight: 700,
                  border: "1px solid rgba(56, 189, 248, 0.4)",
                }}
                onClick={() => setViewMode("torifune")}
              >
                {isUk ? "Іонний факел μ10" : "μ10 Ion Thruster"}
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
                  color: "var(--hyb2-gold)",
                  border: "1px solid rgba(245, 158, 11, 0.3)",
                }}
              >
                {simSpeed}x
              </button>
            </div>
          </div>

          {/* Top-Left Orbital Telemetry Overlay Card */}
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
              border: "1px solid rgba(245, 158, 11, 0.28)",
              fontFamily: "var(--font-mono)",
              fontSize: 11.5,
              lineHeight: 1.6,
              maxWidth: 330,
              boxShadow: "0 8px 30px rgba(0, 0, 0, 0.7)",
            }}
          >
            <div style={{ color: "var(--hyb2-accent, #F59E0B)", fontWeight: 700, borderBottom: "1px solid rgba(245, 158, 11, 0.2)", paddingBottom: 6, marginBottom: 8, display: "flex", justifyContent: "space-between" }}>
              <span>{isUk ? "ТЕЛЕМЕТРІЯ НАВІГАЦІЇ JAXA" : "JAXA NAVIGATION TELEMETRY"}</span>
              <span>HYB2 // BOX-A</span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: "4px 12px" }}>
              <span style={{ color: "#94a3b8" }}>{isUk ? "Орбіта Рюґу:" : "Ryugu Orbit:"}</span>
              <span style={{ color: "#fff", fontWeight: 700 }}>0.96 – 1.42 AU (i = 5.88°)</span>

              <span style={{ color: "#94a3b8" }}>{isUk ? "Позиція зависання:" : "Home Position:"}</span>
              <span style={{ color: "var(--hyb2-gold, #FCD34D)", fontWeight: 700 }}>20.0 km (Box-A Lock)</span>

              <span style={{ color: "#94a3b8" }}>{isUk ? "Гравітація Рюґу:" : "Surface Gravity:"}</span>
              <span style={{ color: "var(--hyb2-cyan, #38BDF8)", fontWeight: 700 }}>0.11–0.15 mm/s² (1/80,000 g)</span>

              <span style={{ color: "#94a3b8" }}>{isUk ? "Іонні двигуни μ10:" : "μ10 Ion Thrusters:"}</span>
              <span style={{ color: "#fff", fontWeight: 700 }}>4 × 8 mN (66 kg Xenon)</span>

              <span style={{ color: "#94a3b8" }}>{isUk ? "Пройдений шлях:" : "Total Distance:"}</span>
              <span style={{ color: "var(--hyb2-accent, #F59E0B)", fontWeight: 700 }}>&gt; 5.24 Billion km</span>

              <span style={{ color: "#94a3b8" }}>{isUk ? "Наступна ціль:" : "Next Target:"}</span>
              <span style={{ color: "#10b981", fontWeight: 700 }}>2015 BM510</span>
            </div>
          </div>

          {/* Floating Screen-Space Tags */}
          {hyb2ScreenPos.visible && (
            <div
              style={{
                position: "absolute",
                left: hyb2ScreenPos.x,
                top: hyb2ScreenPos.y,
                transform: "translate(-50%, -135%)",
                pointerEvents: "none",
                zIndex: 12,
                whiteSpace: "nowrap",
                background: "rgba(10, 15, 30, 0.9)",
                border: "1px solid rgba(245, 158, 11, 0.7)",
                boxShadow: "0 0 14px rgba(245, 158, 11, 0.45)",
                color: "#FEF3C7",
                padding: "3px 8px",
                borderRadius: 6,
                fontSize: 11,
                fontFamily: "var(--font-mono)",
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--hyb2-accent, #F59E0B)" }} />
              <span>{isUk ? "🛰️ Hayabusa2 (Іонна тяга μ10)" : "🛰️ Hayabusa2 (μ10 Ion Thrust)"}</span>
            </div>
          )}

          {ryuguScreenPos.visible && (
            <div
              style={{
                position: "absolute",
                left: ryuguScreenPos.x,
                top: ryuguScreenPos.y,
                transform: "translate(-50%, 60%)",
                pointerEvents: "none",
                zIndex: 12,
                whiteSpace: "nowrap",
                background: "rgba(15, 23, 42, 0.88)",
                border: "1px solid rgba(16, 185, 129, 0.6)",
                color: "#A7F3D0",
                padding: "3px 8px",
                borderRadius: 6,
                fontSize: 10.5,
                fontFamily: "var(--font-mono)",
              }}
            >
              {isUk ? "☄️ (162173) Рюґу · Ø 900 м" : "☄️ (162173) Ryugu · Ø 900 m"}
            </div>
          )}

          {earthScreenPos.visible && (
            <div
              style={{
                position: "absolute",
                left: earthScreenPos.x,
                top: earthScreenPos.y,
                transform: "translate(-50%, -130%)",
                pointerEvents: "none",
                zIndex: 12,
                whiteSpace: "nowrap",
                background: "rgba(10, 15, 30, 0.85)",
                border: "1px solid rgba(56, 189, 248, 0.55)",
                color: "#E0F2FE",
                padding: "3px 8px",
                borderRadius: 6,
                fontSize: 10.5,
                fontFamily: "var(--font-mono)",
              }}
            >
              {isUk ? "🌍 Земля (Капсула Вумера 2020)" : "🌍 Earth (Woomera Return 2020)"}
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
              border: "1px solid rgba(245, 158, 11, 0.25)",
              fontSize: 11,
              fontFamily: "var(--font-mono)",
              color: "#cbd5e1",
              pointerEvents: "none",
            }}
          >
            <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#F59E0B" }} />
              <span>{isUk ? "Орбіта Рюґу (1.19 а.о., період 474 доби)" : "Ryugu Orbit (1.19 AU, 474-day period)"}</span>
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#10B981" }} />
              <span>{isUk ? "Лазерний промінь LIDAR (1064 нм, ±0.5 м)" : "LIDAR Ranging Beam (1064 nm, ±0.5 m)"}</span>
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#38BDF8" }} />
              <span>{isUk ? "Іонний рушій μ10 (Ксенон, Δv > 2 км/с)" : "μ10 Xenon Ion Plume (Δv > 2 km/s)"}</span>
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

        {/* Interactive Flight Scrubber / Milestone Epochs */}
        <div
          style={{
            marginTop: 20,
            background: "rgba(10, 15, 30, 0.65)",
            border: "1px solid rgba(245, 158, 11, 0.22)",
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
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--hyb2-accent, #F59E0B)" }} />
              <h3 style={{ margin: 0, fontSize: 15, fontFamily: "var(--font-display)", color: "#fff" }}>
                {isUk ? "Етапи міжпланетного перельоту та операцій Hayabusa2" : "Hayabusa2 Interplanetary Epochs & Mission Milestones"}
              </h3>
            </div>
            <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
              {isUk ? "2014–2028 · Основна програма Рюґу та розширена місія #SHIN" : "2014–2028 · Primary Ryugu Sample Return & Extended #SHIN"}
            </span>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))",
              gap: 8,
              marginBottom: 16,
            }}
          >
            {HYB2_EPOCHS.map((ep, idx) => {
              const isSel = idx === activeEpoch;
              return (
                <button
                  key={ep.year}
                  type="button"
                  onClick={() => setActiveEpoch(idx)}
                  style={{
                    background: isSel
                      ? "linear-gradient(135deg, rgba(245, 158, 11, 0.28) 0%, rgba(56, 189, 248, 0.14) 100%)"
                      : "rgba(255,255,255,0.04)",
                    border: isSel ? "1px solid var(--hyb2-accent, #F59E0B)" : "1px solid rgba(255, 255, 255, 0.08)",
                    borderRadius: 8,
                    padding: "8px 10px",
                    textAlign: "left",
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                    fontFamily: "var(--font-mono)",
                  }}
                >
                  <div style={{ fontSize: 11, fontWeight: 700, color: isSel ? "var(--hyb2-gold)" : "#FFFFFF" }}>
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
              border: "1px solid rgba(245, 158, 11, 0.2)",
              display: "grid",
              gridTemplateColumns: "1.4fr 0.6fr",
              gap: 16,
              alignItems: "center",
            }}
          >
            <div>
              <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 6, flexWrap: "wrap" }}>
                <span className="hyb2-badge hyb2-badge-accent mission-badge" style={{ fontSize: 10 }}>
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
                  {isUk ? "ДИНАМІКА / ШВИДКІСТЬ" : "DYNAMICS METRIC"}
                </span>
                <strong style={{ fontSize: 12, fontFamily: "var(--font-mono)", color: "var(--hyb2-cyan)" }}>
                  {isUk ? epoch.speedUk : epoch.speedEn}
                </strong>
              </div>
              <div>
                <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)", display: "block" }}>
                  {isUk ? "РЕЗУЛЬТАТ / ДИСТАНЦІЯ" : "OUTCOME / RANGE"}
                </span>
                <strong style={{ fontSize: 12, fontFamily: "var(--font-mono)", color: "var(--hyb2-gold)" }}>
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
