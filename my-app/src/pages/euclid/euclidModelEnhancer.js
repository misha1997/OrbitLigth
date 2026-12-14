import * as THREE from "three";

let solarTex = null;
let goldTex = null;
let sicTex = null;

function getSolarTexture() {
  if (solarTex) return solarTex;
  if (typeof document === "undefined") return null;

  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  // Deep space GaAs navy blue foundation
  ctx.fillStyle = "#0c1b3d";
  ctx.fillRect(0, 0, 512, 512);

  // 4 columns x 8 rows of silicon wafers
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
      grad.addColorStop(1, "#172554");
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
      ctx.strokeStyle = "#020617";
      ctx.lineWidth = 2;
      ctx.strokeRect(x, y, cellW, cellH);
    }
  }

  solarTex = new THREE.CanvasTexture(canvas);
  solarTex.wrapS = THREE.RepeatWrapping;
  solarTex.wrapT = THREE.RepeatWrapping;
  solarTex.repeat.set(2, 6);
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

function getSiliconCarbideTexture() {
  if (sicTex) return sicTex;
  if (typeof document === "undefined") return null;

  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  // Ultra-rigid sintered silicon carbide (SiC) dark matte slate
  ctx.fillStyle = "#1e222d";
  ctx.fillRect(0, 0, 512, 512);

  // Micro-weave structural grid
  ctx.strokeStyle = "rgba(71, 85, 105, 0.35)";
  ctx.lineWidth = 1;
  const step = 16;
  for (let x = 0; x < 512; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 512);
    ctx.stroke();
  }
  for (let y = 0; y < 512; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }

  // Subtle noise speckles
  for (let i = 0; i < 800; i++) {
    const rx = Math.random() * 512;
    const ry = Math.random() * 512;
    ctx.fillStyle = Math.random() > 0.5 ? "rgba(203, 213, 225, 0.12)" : "rgba(15, 23, 42, 0.3)";
    ctx.fillRect(rx, ry, 1.5, 1.5);
  }

  sicTex = new THREE.CanvasTexture(canvas);
  sicTex.wrapS = THREE.RepeatWrapping;
  sicTex.wrapT = THREE.RepeatWrapping;
  sicTex.repeat.set(8, 8);
  sicTex.colorSpace = THREE.SRGBColorSpace;
  sicTex.needsUpdate = true;
  return sicTex;
}

/**
 * Triplanar UV generation based on vertex normal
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
      uvs[i * 2] = (x - bb.min.x) / sizeX;
      uvs[i * 2 + 1] = (z - bb.min.z) / sizeZ;
    } else if (nx >= ny && nx >= nz) {
      uvs[i * 2] = (z - bb.min.z) / sizeZ;
      uvs[i * 2 + 1] = (y - bb.min.y) / sizeY;
    } else {
      uvs[i * 2] = (x - bb.min.x) / sizeX;
      uvs[i * 2 + 1] = (y - bb.min.y) / sizeY;
    }
  }

  geometry.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
}

/**
 * Enhances the ESA Euclid 3D model with space PBR materials and realistic surface maps
 */
export function enhanceEuclidModel(rootScene) {
  const solarMap = getSolarTexture();
  const goldMap = getGoldFoilTexture();
  const sicMap = getSiliconCarbideTexture();

  rootScene.traverse((child) => {
    if (!child.isMesh) return;

    if (child.geometry) {
      child.geometry = child.geometry.clone();
      ensureTriplanarUVs(child.geometry);
    }

    const mat = child.material;
    const baseColor = mat && mat.color ? mat.color : new THREE.Color(0xffffff);

    // Identify material by hue / luminance characteristics from GLB:
    // Gold MLI: high red/green, low blue (hue ~ 38-45 deg)
    // Solar cell: high blue, low red/green
    // Silver/White: high luminance, neutral
    // Carbon/Baffle: low luminance dark
    const r = baseColor.r;
    const g = baseColor.g;
    const b = baseColor.b;

    if (r > 0.45 && g > 0.28 && b < 0.15) {
      // 1. Radiant Gold MLI Foil (Sunshield & payload insulation)
      child.material = new THREE.MeshStandardMaterial({
        map: goldMap,
        color: new THREE.Color(0xffffff),
        metalness: 0.85,
        roughness: 0.28,
        side: THREE.DoubleSide,
      });
    } else if (b > 0.05 && b > r * 1.8) {
      // 2. Gallium Arsenide (GaAs) Solar Panel Arrays
      child.material = new THREE.MeshStandardMaterial({
        map: solarMap,
        color: new THREE.Color(0xffffff),
        metalness: 0.45,
        roughness: 0.25,
        side: THREE.DoubleSide,
      });
    } else if (r > 0.6 && g > 0.6 && b > 0.6) {
      // 3. Metallic Silver & White Thermal Control Radiators (OSR)
      child.material = new THREE.MeshStandardMaterial({
        color: new THREE.Color(0xf1f5f9),
        metalness: 0.82,
        roughness: 0.22,
        side: THREE.DoubleSide,
      });
    } else {
      // 4. Sintered Silicon Carbide (SiC) Structure & Telescope Baffle
      child.material = new THREE.MeshStandardMaterial({
        map: sicMap,
        color: new THREE.Color(0xd1d5db),
        metalness: 0.35,
        roughness: 0.45,
        side: THREE.DoubleSide,
      });
    }

    child.castShadow = true;
    child.receiveShadow = true;
  });

  return rootScene;
}
