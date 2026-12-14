import * as THREE from "three";

let solarTex = null;
let goldTex = null;
let latTex = null;

function getSolarTexture() {
  if (solarTex) return solarTex;
  if (typeof document === "undefined") return null;

  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  // Deep space GaAs navy blue foundation
  ctx.fillStyle = "#102a5c";
  ctx.fillRect(0, 0, 512, 512);

  // 4 columns x 8 rows of high-efficiency silicon wafers
  const cols = 4;
  const rows = 8;
  const cellW = 512 / cols;
  const cellH = 512 / rows;

  for (let c = 0; c < cols; c++) {
    for (let r = 0; r < rows; r++) {
      const x = c * cellW;
      const y = r * cellH;

      // Vivid antireflective blue gradient
      const grad = ctx.createLinearGradient(x, y, x + cellW, y + cellH);
      grad.addColorStop(0, "#2563eb");
      grad.addColorStop(0.5, "#1d4ed8");
      grad.addColorStop(1, "#1e3a8a");
      ctx.fillStyle = grad;
      ctx.fillRect(x + 2, y + 2, cellW - 4, cellH - 4);

      // Fine collector grid wires
      ctx.strokeStyle = "rgba(186, 230, 253, 0.6)";
      ctx.lineWidth = 1;
      for (let gx = x + 6; gx < x + cellW - 4; gx += 8) {
        ctx.beginPath();
        ctx.moveTo(gx, y + 2);
        ctx.lineTo(gx, y + cellH - 2);
        ctx.stroke();
      }

      // Silver busbars (double horizontal conductors)
      ctx.strokeStyle = "rgba(255, 255, 255, 0.95)";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(x + 2, y + cellH * 0.33);
      ctx.lineTo(x + cellW - 2, y + cellH * 0.33);
      ctx.moveTo(x + 2, y + cellH * 0.67);
      ctx.lineTo(x + cellW - 2, y + cellH * 0.67);
      ctx.stroke();

      // Gold contact pads at intersections
      ctx.fillStyle = "#fbbf24";
      ctx.fillRect(x + cellW * 0.5 - 2, y + cellH * 0.33 - 2, 4, 4);
      ctx.fillRect(x + cellW * 0.5 - 2, y + cellH * 0.67 - 2, 4, 4);

      // Isolation trench border
      ctx.strokeStyle = "#091224";
      ctx.lineWidth = 2;
      ctx.strokeRect(x, y, cellW, cellH);
    }
  }

  solarTex = new THREE.CanvasTexture(canvas);
  solarTex.wrapS = THREE.RepeatWrapping;
  solarTex.wrapT = THREE.RepeatWrapping;
  solarTex.repeat.set(1, 2);
  solarTex.colorSpace = THREE.SRGBColorSpace;
  solarTex.needsUpdate = true;
  return solarTex;
}

function getGoldFoilTexture() {
  if (goldTex) return goldTex;
  if (typeof document === "undefined") return null;

  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  // Radiant amber gold foundation
  ctx.fillStyle = "#d97706";
  ctx.fillRect(0, 0, 512, 512);

  // Wrinkled multilayer insulation facets
  for (let i = 0; i < 400; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const rad = 10 + Math.random() * 35;
    const pts = 3 + Math.floor(Math.random() * 4);

    ctx.beginPath();
    for (let p = 0; p < pts; p++) {
      const angle = (p / pts) * Math.PI * 2 + Math.random() * 0.5;
      const r = rad * (0.6 + Math.random() * 0.8);
      const px = x + Math.cos(angle) * r;
      const py = y + Math.sin(angle) * r;
      if (p === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();

    const colors = [
      "rgba(251, 191, 36, 0.55)",
      "rgba(245, 158, 11, 0.5)",
      "rgba(217, 119, 6, 0.45)",
      "rgba(254, 240, 138, 0.45)",
      "rgba(180, 83, 9, 0.4)",
    ];
    ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)];
    ctx.fill();

    // Subtle edge highlight
    ctx.strokeStyle = "rgba(254, 240, 138, 0.3)";
    ctx.lineWidth = 0.8;
    ctx.stroke();
  }

  goldTex = new THREE.CanvasTexture(canvas);
  goldTex.wrapS = THREE.RepeatWrapping;
  goldTex.wrapT = THREE.RepeatWrapping;
  goldTex.repeat.set(4, 4);
  goldTex.colorSpace = THREE.SRGBColorSpace;
  goldTex.needsUpdate = true;
  return goldTex;
}

function getLatCoverTexture() {
  if (latTex) return latTex;
  if (typeof document === "undefined") return null;

  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  // Slate graphite backing
  ctx.fillStyle = "#1e293b";
  ctx.fillRect(0, 0, 512, 512);

  // 4x4 array of LAT pair-conversion tracker tower modules
  const step = 512 / 4;
  for (let c = 0; c < 4; c++) {
    for (let r = 0; r < 4; r++) {
      const x = c * step;
      const y = r * step;

      // Module titanium housing
      ctx.fillStyle = "#334155";
      ctx.fillRect(x + 4, y + 4, step - 8, step - 8);

      // Silicon microstrip crosshair perimeter (purple LAT accent)
      ctx.strokeStyle = "rgba(192, 132, 252, 0.65)";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x + 10, y + 10, step - 20, step - 20);

      // Sub-grid lines
      ctx.strokeStyle = "rgba(148, 163, 184, 0.3)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x + step * 0.5, y + 10);
      ctx.lineTo(x + step * 0.5, y + step - 10);
      ctx.moveTo(x + 10, y + step * 0.5);
      ctx.lineTo(x + step - 10, y + step * 0.5);
      ctx.stroke();

      // Center CsI calorimeter indicator (cyan core)
      ctx.fillStyle = "rgba(6, 182, 212, 0.65)";
      ctx.fillRect(x + step * 0.35, y + step * 0.35, step * 0.3, step * 0.3);

      // Gold contact pad
      ctx.fillStyle = "#fbbf24";
      ctx.beginPath();
      ctx.arc(x + step * 0.5, y + step * 0.5, 4, 0, Math.PI * 2);
      ctx.fill();

      // Corner rivets
      ctx.fillStyle = "#94a3b8";
      ctx.fillRect(x + 6, y + 6, 2.5, 2.5);
      ctx.fillRect(x + step - 8.5, y + 6, 2.5, 2.5);
      ctx.fillRect(x + 6, y + step - 8.5, 2.5, 2.5);
      ctx.fillRect(x + step - 8.5, y + step - 8.5, 2.5, 2.5);
    }
  }

  // Outer framing
  ctx.strokeStyle = "#0f172a";
  ctx.lineWidth = 4;
  ctx.strokeRect(0, 0, 512, 512);

  latTex = new THREE.CanvasTexture(canvas);
  latTex.wrapS = THREE.ClampToEdgeWrapping;
  latTex.wrapT = THREE.ClampToEdgeWrapping;
  latTex.colorSpace = THREE.SRGBColorSpace;
  latTex.needsUpdate = true;
  return latTex;
}

/**
 * Robust triplanar UV generation based on vertex normal
 */
function ensureTriplanarUVs(geometry) {
  if (geometry.attributes.uv) return;

  geometry.computeBoundingBox();
  const bb = geometry.boundingBox;
  const sizeX = Math.max(bb.max.x - bb.min.x, 0.001);
  const sizeY = Math.max(bb.max.y - bb.min.y, 0.001);
  const sizeZ = Math.max(bb.max.z - bb.min.z, 0.001);

  const pos = geometry.attributes.position;
  const norm = geometry.attributes.normal;
  const count = pos.count;
  const uvs = new Float32Array(count * 2);

  for (let i = 0; i < count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);

    let nx = 0, ny = 1, nz = 0;
    if (norm) {
      nx = Math.abs(norm.getX(i));
      ny = Math.abs(norm.getY(i));
      nz = Math.abs(norm.getZ(i));
    }

    if (ny >= nx && ny >= nz) {
      // Faces normal to Y (+/- Y) -> project X and Z (solar panels & top LAT cover)
      uvs[i * 2] = (x - bb.min.x) / sizeX;
      uvs[i * 2 + 1] = (z - bb.min.z) / sizeZ;
    } else if (nx >= ny && nx >= nz) {
      // Faces normal to X (+/- X) -> project Z and Y
      uvs[i * 2] = (z - bb.min.z) / sizeZ;
      uvs[i * 2 + 1] = (y - bb.min.y) / sizeY;
    } else {
      // Faces normal to Z (+/- Z) -> project X and Y
      uvs[i * 2] = (x - bb.min.x) / sizeX;
      uvs[i * 2 + 1] = (y - bb.min.y) / sizeY;
    }
  }

  geometry.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
}

/**
 * Enhances the NASA Fermi GLB model with realistic space PBR textures and materials
 */
export function enhanceFermiModel(rootScene) {
  const solarMap = getSolarTexture();
  const goldMap = getGoldFoilTexture();
  const latMap = getLatCoverTexture();

  rootScene.traverse((child) => {
    if (!child.isMesh) return;

    if (child.geometry) {
      child.geometry = child.geometry.clone();
      ensureTriplanarUVs(child.geometry);
    }

    const mat = child.material;
    const matName = (mat && mat.name ? mat.name : "").toLowerCase();

    // 1. Solar array front face (GaAs silicon cells with texture map)
    if (matName.includes("solarfaces") || matName.includes("solarcell") || matName.includes("solarface")) {
      child.material = new THREE.MeshStandardMaterial({
        map: solarMap,
        color: new THREE.Color(0xffffff),
        metalness: 0.45,
        roughness: 0.25,
        side: THREE.DoubleSide,
      });
    }
    // 2. Solar array back face (dark carbon-composite substrate)
    else if (matName.includes("solarpanelback")) {
      child.material = new THREE.MeshStandardMaterial({
        color: new THREE.Color(0x334155),
        metalness: 0.2,
        roughness: 0.7,
        side: THREE.DoubleSide,
      });
    }
    // 3. Multi-layer insulation gold foil (MLI)
    else if (matName.includes("gold") || matName.includes("main body") || matName.includes("center")) {
      child.material = new THREE.MeshStandardMaterial({
        map: goldMap,
        color: new THREE.Color(0xffd54f),
        metalness: 0.82,
        roughness: 0.26,
        side: THREE.DoubleSide,
      });
    }
    // 4. White quartz thermal control radiators (OSR)
    else if (matName.includes("radiator") || matName.includes("white")) {
      child.material = new THREE.MeshStandardMaterial({
        color: new THREE.Color(0xf1f5f9),
        metalness: 0.2,
        roughness: 0.25,
        side: THREE.DoubleSide,
      });
    }
    // 5. LAT pair-conversion tracker top cover
    else if (matName.includes("top-lat-cover") || matName.includes("lat")) {
      child.material = new THREE.MeshStandardMaterial({
        map: latMap,
        color: new THREE.Color(0xffffff),
        metalness: 0.45,
        roughness: 0.3,
        side: THREE.DoubleSide,
      });
    }
    // 6. Black anodized instrument shields & GBM mounts
    else if (matName.includes("black")) {
      child.material = new THREE.MeshStandardMaterial({
        color: new THREE.Color(0x334155),
        metalness: 0.45,
        roughness: 0.4,
        side: THREE.DoubleSide,
      });
    }
    // 7. Dark grey composite sections
    else if (matName.includes("dkgrey") || matName.includes("grey")) {
      child.material = new THREE.MeshStandardMaterial({
        color: new THREE.Color(0x64748b),
        metalness: 0.5,
        roughness: 0.35,
        side: THREE.DoubleSide,
      });
    }
    // 8. Bronze detector mounts and hinge mechanisms
    else if (matName.includes("bronze")) {
      child.material = new THREE.MeshStandardMaterial({
        color: new THREE.Color(0xf59e0b),
        metalness: 0.78,
        roughness: 0.28,
        side: THREE.DoubleSide,
      });
    }
    // 9. Metallic silver trusses, hinges and high-gain Ku-band dish
    else if (matName.includes("silver") || matName.includes("foil")) {
      child.material = new THREE.MeshStandardMaterial({
        color: new THREE.Color(0xe2e8f0),
        metalness: 0.88,
        roughness: 0.2,
        side: THREE.DoubleSide,
      });
    }
    // 10. Main spacecraft bus core & general platform
    else {
      child.material = new THREE.MeshStandardMaterial({
        color: new THREE.Color(0x94a3b8),
        metalness: 0.6,
        roughness: 0.3,
        side: THREE.DoubleSide,
      });
    }

    child.castShadow = true;
    child.receiveShadow = true;
  });

  return rootScene;
}
