/*
 * Gravitational-lensing ray-tracing engine for the Euclid simulator.
 *
 * Physics (all angles in arcseconds on the sky):
 *  - Flat ΛCDM cosmology (H0 = 70 km/s/Mpc, Ωm = 0.3, ΩΛ = 0.7); angular-diameter
 *    distances D_l, D_s, D_ls from numerical integration of the comoving distance.
 *  - Cluster dark-matter halo: non-singular isothermal ellipsoid (NIE, Keeton 2001
 *    analytic deflection) normalised so that its Einstein radius equals the SIS value
 *    θ_E = 4π (σ_v / c)² · D_ls / D_s. σ_v follows from M200 via the SIS virial relation
 *    M200 = 2 σ³ / (√50 · G · H(z_l)).
 *  - Cluster member galaxies: truncated pseudo-Jaffe (PJ) sub-halos.
 *  - Large-scale environment: constant external shear.
 *  - Every image pixel θ is mapped to the source plane with the lens equation
 *    β = θ − α(θ) and the background surface brightness is sampled there, so
 *    surface brightness is conserved exactly (arcs, rings, multiple images and
 *    weak shear all emerge from the same equation — nothing is drawn by hand).
 *  - Convergence κ, shear γ, magnification μ = 1 / [(1−κ)² − γ²] and the
 *    tangential / radial critical curves (and their caustics) are derived from the
 *    Jacobian of the lens mapping by finite differences.
 *  - Display: Lupton et al. (2004) asinh colour stretch, Euclid-like PSF blur,
 *    six-spike diffraction pattern for stars, sky noise.
 */

export const C_KMS = 299792.458;
export const H0 = 70;
const OM = 0.3;
const OL = 0.7;
const DH_MPC = C_KMS / H0;
const G_SI = 6.674e-11;
const MPC_M = 3.0857e22;
const PC_M = 3.0857e16;
const MSUN = 1.989e30;
export const ARCSEC = Math.PI / 648000;

export const FOV_X = 145.6; // arcsec
export const FOV_Y = 91; // arcsec
export const GRID_FULL = { W: 560, H: 350, PIX: 0.26 };
export const GRID_FAST = { W: 280, H: 175, PIX: 0.52 };

const HALO_PA = (28 * Math.PI) / 180;
const HALO_CORE = 1.8; // arcsec (~8–10 kpc at z ≈ 0.3)
const EXT_SHEAR = 0.035;
const EXT_SHEAR_PA = (50 * Math.PI) / 180;

/* ------------------------------------------------------------------ */
/* Cosmology                                                          */
/* ------------------------------------------------------------------ */
const E = (z) => Math.sqrt(OM * (1 + z) ** 3 + OL);

function simpson(f, a, b, n = 200) {
  if (b <= a) return 0;
  const h = (b - a) / n;
  let s = f(a) + f(b);
  for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2);
  return (s * h) / 3;
}

const comovingMpc = (z) => DH_MPC * simpson((x) => 1 / E(x), 0, z);
const lookbackGyr = (z) => (977.792 / H0) * simpson((x) => 1 / ((1 + x) * E(x)), 0, z);

/* Cluster member galaxies: position relative to the halo centre (arcsec),
   velocity dispersion (km/s) and light profile. */
const MEMBERS = [
  { x: -14, y: 9, sigma: 260, re: 2.0, q: 0.82, pa: 0.4 },
  { x: 18, y: -6, sigma: 280, re: 2.2, q: 0.75, pa: -0.6 },
  { x: -6, y: -17, sigma: 220, re: 1.6, q: 0.85, pa: 1.1 },
  { x: 24, y: 14, sigma: 240, re: 1.8, q: 0.7, pa: 0.2 },
  { x: -27, y: -4, sigma: 200, re: 1.5, q: 0.8, pa: -1.2 },
  { x: 8, y: 24, sigma: 210, re: 1.5, q: 0.9, pa: 0.9 },
  { x: -20, y: 21, sigma: 180, re: 1.2, q: 0.78, pa: 0.0 },
  { x: 34, y: -19, sigma: 230, re: 1.7, q: 0.72, pa: 0.5 },
  { x: -36, y: -23, sigma: 190, re: 1.4, q: 0.88, pa: -0.3 },
].map((m) => ({ ...m, c: Math.cos(m.pa), s: Math.sin(m.pa) }));

export function computePhysics({ mass, zl, zs, q }) {
  const Dcl = comovingMpc(zl);
  const Dcs = comovingMpc(zs);
  const Dl = Dcl / (1 + zl);
  const Ds = Dcs / (1 + zs);
  const Dls = zs > zl ? (Dcs - Dcl) / (1 + zs) : 0;
  const ratio = Ds > 0 ? Dls / Ds : 0;

  const Hz = (H0 * E(zl) * 1000) / MPC_M; // s^-1
  const M200 = mass * 1e14 * MSUN;
  const sigma = Math.cbrt((M200 * Math.sqrt(50) * G_SI * Hz) / 2) / 1000; // km/s
  const r200kpc = (sigma * 1000) / (Math.sqrt(50) * Hz) / (MPC_M / 1000);

  const thetaERad = 4 * Math.PI * (sigma / C_KMS) ** 2 * ratio;
  const thetaE = thetaERad / ARCSEC;
  const kpcPerArcsec = Dl * 1000 * ARCSEC;
  const sig = sigma * 1000;
  const massEinstein = ratio > 0 ? (Math.PI * sig * sig * thetaERad * Dl * MPC_M) / G_SI / MSUN : 0;
  const sigmaCrit = Dls > 0
    ? (((C_KMS * 1000) ** 2 * Ds) / (4 * Math.PI * G_SI * Dl * Dls * MPC_M)) * (PC_M * PC_M) / MSUN
    : Infinity;

  const qc = Math.min(Math.max(q, 0.3), 1);
  const lens = {
    b: thetaE * Math.sqrt(qc),
    q: qc,
    core: HALO_CORE,
    cos: Math.cos(HALO_PA),
    sin: Math.sin(HALO_PA),
    g1: EXT_SHEAR * (ratio / 0.77) * Math.cos(2 * EXT_SHEAR_PA),
    g2: EXT_SHEAR * (ratio / 0.77) * Math.sin(2 * EXT_SHEAR_PA),
    members: MEMBERS.map((m) => ({
      x: m.x,
      y: m.y,
      b: (4 * Math.PI * (m.sigma / C_KMS) ** 2 * ratio) / ARCSEC,
      a: 10, // truncation radius, arcsec
    })),
  };

  return {
    Dl, Ds, Dls, ratio, sigma, r200kpc, thetaE, kpcPerArcsec, massEinstein, sigmaCrit,
    lookbackLens: lookbackGyr(zl),
    lookbackSource: lookbackGyr(zs),
    lens,
  };
}

/* ------------------------------------------------------------------ */
/* Deflection field                                                   */
/* ------------------------------------------------------------------ */
function deflect(dx, dy, L, out) {
  // Main NIE halo in its principal-axis frame.
  const xr = dx * L.cos + dy * L.sin;
  const yr = -dx * L.sin + dy * L.cos;
  const { q, core: s, b } = L;
  let axr;
  let ayr;
  if (b === 0) {
    axr = 0;
    ayr = 0;
  } else if (q > 0.995) {
    const psi = Math.sqrt(s * s + xr * xr + yr * yr);
    axr = (b * xr) / (psi + s);
    ayr = (b * yr) / (psi + s);
  } else {
    const psi = Math.sqrt(q * q * (s * s + xr * xr) + yr * yr);
    const f = Math.sqrt(1 - q * q);
    const k = (b * q) / f;
    axr = k * Math.atan((f * xr) / (psi + s));
    ayr = k * Math.atanh((f * yr) / (psi + q * q * s));
  }
  let ax = axr * L.cos - ayr * L.sin;
  let ay = axr * L.sin + ayr * L.cos;

  // Truncated pseudo-Jaffe member galaxies.
  const M = L.members;
  for (let n = 0; n < M.length; n++) {
    const m = M[n];
    if (m.b === 0) continue;
    const mx = dx - m.x;
    const my = dy - m.y;
    const r2 = mx * mx + my * my + 1e-6;
    const r = Math.sqrt(r2);
    const mag = (m.b * (r - Math.sqrt(r2 + m.a * m.a) + m.a)) / r;
    ax += (mag * mx) / r;
    ay += (mag * my) / r;
  }

  // External shear of the surrounding large-scale structure.
  ax += L.g1 * dx + L.g2 * dy;
  ay += L.g2 * dx - L.g1 * dy;
  out[0] = ax;
  out[1] = ay;
}

export function computeMaps(grid, L, lx, ly) {
  const { W, H, PIX } = grid;
  const N = W * H;
  const ax = new Float32Array(N);
  const ay = new Float32Array(N);
  const tmp = [0, 0];
  for (let j = 0; j < H; j++) {
    const ty = (H / 2 - j - 0.5) * PIX;
    for (let i = 0; i < W; i++) {
      const tx = (i + 0.5 - W / 2) * PIX;
      deflect(tx - lx, ty - ly, L, tmp);
      const k = j * W + i;
      ax[k] = tmp[0];
      ay[k] = tmp[1];
    }
  }

  const kappa = new Float32Array(N);
  const g1 = new Float32Array(N);
  const g2 = new Float32Array(N);
  const lamT = new Float32Array(N);
  const lamR = new Float32Array(N);
  for (let j = 0; j < H; j++) {
    const j0 = j > 0 ? j - 1 : j;
    const j1 = j < H - 1 ? j + 1 : j;
    const dyStep = (j1 - j0) * PIX;
    for (let i = 0; i < W; i++) {
      const i0 = i > 0 ? i - 1 : i;
      const i1 = i < W - 1 ? i + 1 : i;
      const dxStep = (i1 - i0) * PIX;
      const row = j * W;
      const a11 = (ax[row + i1] - ax[row + i0]) / dxStep;
      const a21 = (ay[row + i1] - ay[row + i0]) / dxStep;
      // image rows grow downwards, sky y grows upwards
      const a12 = (ax[j0 * W + i] - ax[j1 * W + i]) / dyStep;
      const a22 = (ay[j0 * W + i] - ay[j1 * W + i]) / dyStep;
      const k = row + i;
      const kap = 0.5 * (a11 + a22);
      const s1 = 0.5 * (a11 - a22);
      const s2 = 0.5 * (a12 + a21);
      const gam = Math.sqrt(s1 * s1 + s2 * s2);
      kappa[k] = kap;
      g1[k] = s1;
      g2[k] = s2;
      lamT[k] = 1 - kap - gam;
      lamR[k] = 1 - kap + gam;
    }
  }

  // Critical curves (zero contours of the Jacobian eigenvalues) and caustics.
  const tan = [];
  const rad = [];
  const causT = [];
  const causR = [];
  const push = (k, k2, lam, crit, caus) => {
    if (lam[k] * lam[k2] >= 0) return;
    const i = k % W;
    const j = (k / W) | 0;
    const i2 = k2 % W;
    const j2 = (k2 / W) | 0;
    const t = lam[k] / (lam[k] - lam[k2]);
    const tx = (i + t * (i2 - i) + 0.5 - W / 2) * PIX;
    const ty = (H / 2 - (j + t * (j2 - j)) - 0.5) * PIX;
    const axm = ax[k] + t * (ax[k2] - ax[k]);
    const aym = ay[k] + t * (ay[k2] - ay[k]);
    crit.push(tx, ty);
    caus.push(tx - axm, ty - aym);
  };
  for (let j = 0; j < H - 1; j++) {
    for (let i = 0; i < W - 1; i++) {
      const k = j * W + i;
      push(k, k + 1, lamT, tan, causT);
      push(k, k + W, lamT, tan, causT);
      push(k, k + 1, lamR, rad, causR);
      push(k, k + W, lamR, rad, causR);
    }
  }

  return { grid, ax, ay, kappa, g1, g2, lamT, lamR, tan, rad, causT, causR, lx, ly };
}

/* ------------------------------------------------------------------ */
/* Background (source-plane) galaxy catalogue                         */
/* ------------------------------------------------------------------ */
function mulberry32(a) {
  return function rnd() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const COL_SF = [0.55, 0.72, 1.0];
const COL_KNOT = [1.0, 0.78, 0.98];
const COL_RED = [1.0, 0.58, 0.32];
const COL_LENS = [1.0, 0.8, 0.52];

const SRC_X0 = -124;
const SRC_Y0 = -92;
const SRC_CELL = 4;

export function buildSourceCatalog() {
  const rnd = mulberry32(20230701);
  const src = [];

  const add = (g) => {
    const c = Math.cos(g.pa);
    const s = Math.sin(g.pa);
    const knots = (g.knots || []).map((k) => ({
      x: g.x + k.u * c - k.v * g.q * s,
      y: g.y + k.u * s + k.v * g.q * c,
      I: k.I,
      a: 1 / (2 * k.sig * k.sig),
      col: k.col,
    }));
    const R = (g.n === 1 ? 5 : 8) * g.re + 0.6;
    src.push({ ...g, c, s, knots, R, R2: R * R });
  };

  const makeKnots = (count, re, I0) => {
    const ks = [];
    for (let i = 0; i < count; i++) {
      const rr = re * (0.15 + rnd() * 0.85);
      const ph = rnd() * Math.PI * 2;
      const tint = rnd();
      ks.push({
        u: rr * Math.cos(ph),
        v: rr * Math.sin(ph),
        sig: 0.12 + rnd() * 0.12,
        I: I0 * (3 + rnd() * 6),
        col: tint < 0.5 ? COL_KNOT : [0.82, 0.9, 1.0],
      });
    }
    return ks;
  };

  // Bright clumpy star-forming galaxies placed close to the caustics of the default
  // cluster — these become the giant arcs, the near-Einstein ring and the counter-images.
  const heroes = [
    { x: 0.5, y: 0.35, re: 0.9, q: 0.8, pa: 0.35, I0: 0.045, k: 6 },
    { x: 2.6, y: -1.6, re: 1.1, q: 0.6, pa: -0.6, I0: 0.04, k: 7 },
    { x: -2.3, y: 1.9, re: 0.95, q: 0.7, pa: 1.2, I0: 0.04, k: 5 },
    { x: 7.0, y: 5.2, re: 1.3, q: 0.5, pa: 0.18, I0: 0.035, k: 6 },
    { x: -9.5, y: -6.5, re: 1.0, q: 0.65, pa: -1.0, I0: 0.035, k: 5 },
    { x: 13.5, y: -9.5, re: 1.2, q: 0.55, pa: 0.9, I0: 0.03, k: 5 },
  ];
  heroes.forEach((h) => add({
    x: h.x, y: h.y, re: h.re, q: h.q, pa: h.pa, n: 1, I0: h.I0,
    col: COL_SF, knots: makeKnots(h.k, h.re, h.I0),
  }));
  // A compact red (passive) galaxy behind the cluster for colour contrast.
  add({ x: -5.5, y: -3.2, re: 0.45, q: 0.75, pa: 0.4, n: 4, I0: 0.012, col: COL_RED });

  // Field population: ~30 galaxies per arcmin², realistic sizes for z ≈ 1–2.
  for (let i = 0; i < 300; i++) {
    const x = SRC_X0 + 4 + rnd() * (-2 * SRC_X0 - 8);
    const y = SRC_Y0 + 4 + rnd() * (-2 * SRC_Y0 - 8);
    const isRed = rnd() < 0.28;
    const re = isRed ? 0.22 + rnd() * 0.35 : 0.25 + rnd() ** 2 * 1.0;
    const q = 0.35 + rnd() * 0.6;
    const pa = rnd() * Math.PI;
    if (isRed) {
      add({ x, y, re, q, pa, n: 4, I0: 0.004 + rnd() * 0.01, col: COL_RED });
    } else {
      const I0 = 0.01 + rnd() * 0.028;
      const tint = 0.85 + rnd() * 0.3;
      add({
        x, y, re, q, pa, n: 1, I0,
        col: [COL_SF[0] * tint, COL_SF[1], COL_SF[2] / tint],
        knots: re > 0.6 ? makeKnots(1 + ((rnd() * 3) | 0), re, I0) : [],
      });
    }
  }

  const nx = Math.ceil((-2 * SRC_X0) / SRC_CELL);
  const ny = Math.ceil((-2 * SRC_Y0) / SRC_CELL);
  const cells = new Array(nx * ny);
  src.forEach((g, idx) => {
    const ci0 = Math.max(0, Math.floor((g.x - g.R - SRC_X0) / SRC_CELL));
    const ci1 = Math.min(nx - 1, Math.floor((g.x + g.R - SRC_X0) / SRC_CELL));
    const cj0 = Math.max(0, Math.floor((g.y - g.R - SRC_Y0) / SRC_CELL));
    const cj1 = Math.min(ny - 1, Math.floor((g.y + g.R - SRC_Y0) / SRC_CELL));
    for (let cj = cj0; cj <= cj1; cj++) {
      for (let ci = ci0; ci <= ci1; ci++) {
        const c = cj * nx + ci;
        (cells[c] || (cells[c] = [])).push(idx);
      }
    }
  });
  return { src, cells, nx, ny };
}

function evalSources(bx, by, cat, out) {
  const fx = (bx - SRC_X0) / SRC_CELL;
  const fy = (by - SRC_Y0) / SRC_CELL;
  if (fx < 0 || fy < 0 || fx >= cat.nx || fy >= cat.ny) return;
  const list = cat.cells[(fy | 0) * cat.nx + (fx | 0)];
  if (!list) return;
  for (let n = 0; n < list.length; n++) {
    const g = cat.src[list[n]];
    const dx = bx - g.x;
    const dy = by - g.y;
    if (dx * dx + dy * dy > g.R2) continue;
    const u = dx * g.c + dy * g.s;
    const v = (-dx * g.s + dy * g.c) / g.q;
    let r = Math.sqrt(u * u + v * v);
    let prof;
    if (g.n === 1) {
      prof = Math.exp(-1.678 * (r / g.re - 1));
    } else {
      if (r < 0.04) r = 0.04;
      prof = Math.exp(-7.669 * (Math.sqrt(Math.sqrt(r / g.re)) - 1));
    }
    const I = g.I0 * prof;
    out[0] += I * g.col[0];
    out[1] += I * g.col[1];
    out[2] += I * g.col[2];
    const K = g.knots;
    for (let m = 0; m < K.length; m++) {
      const kn = K[m];
      const kx = bx - kn.x;
      const ky = by - kn.y;
      const e = kn.I * Math.exp(-(kx * kx + ky * ky) * kn.a);
      out[0] += e * kn.col[0];
      out[1] += e * kn.col[1];
      out[2] += e * kn.col[2];
    }
  }
}

/* Foreground cluster light (not lensed): BCG, intra-cluster light, members. */
function lensLight(dx, dy, out) {
  // BCG — de Vaucouleurs profile aligned with the dark-matter halo
  const u = dx * Math.cos(HALO_PA) + dy * Math.sin(HALO_PA);
  const v = (-dx * Math.sin(HALO_PA) + dy * Math.cos(HALO_PA)) / 0.78;
  let r = Math.sqrt(u * u + v * v);
  const icl = 0.0055 * Math.exp(-1.678 * (r / 32 - 1));
  if (r < 0.05) r = 0.05;
  let I = 0.05 * Math.exp(-7.669 * (Math.sqrt(Math.sqrt(r / 7)) - 1)) + icl;
  for (let n = 0; n < MEMBERS.length; n++) {
    const m = MEMBERS[n];
    const mx = dx - m.x;
    const my = dy - m.y;
    if (mx * mx + my * my > 196) continue;
    const mu = mx * m.c + my * m.s;
    const mv = (-mx * m.s + my * m.c) / m.q;
    let mr = Math.sqrt(mu * mu + mv * mv);
    if (mr < 0.05) mr = 0.05;
    I += 0.035 * Math.exp(-7.669 * (Math.sqrt(Math.sqrt(mr / m.re)) - 1));
  }
  out[0] += I * COL_LENS[0];
  out[1] += I * COL_LENS[1];
  out[2] += I * COL_LENS[2];
}

/* Static foreground: sky + noise + Milky Way stars with Euclid's six-spike PSF. */
const STARS = [
  { x: -54, y: 31, F: 4.0, col: [1.0, 0.94, 0.82] },
  { x: 49, y: -35, F: 1.8, col: [0.86, 0.92, 1.0] },
  { x: 61, y: 29, F: 0.9, col: [1.0, 0.9, 0.78] },
  { x: -40, y: -37, F: 0.6, col: [0.9, 0.95, 1.0] },
  { x: 22, y: 38, F: 0.35, col: [1.0, 0.92, 0.85] },
];
const SPIKE_ANGLES = [0.26, 0.26 + Math.PI / 3, 0.26 + (2 * Math.PI) / 3];

export function buildForeground(grid) {
  const { W, H, PIX } = grid;
  const N = W * H;
  const R = new Float32Array(N);
  const G = new Float32Array(N);
  const B = new Float32Array(N);
  const rnd = mulberry32(777);
  const noiseScale = 0.0022 * (0.26 / PIX); // coarser pixels average down the noise
  for (let k = 0; k < N; k++) {
    const u1 = Math.max(rnd(), 1e-9);
    const g = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * rnd());
    const chroma = (rnd() - 0.5) * 0.6;
    const n = g * noiseScale;
    R[k] = 0.0011 + n * (1 + chroma);
    G[k] = 0.0013 + n;
    B[k] = 0.002 + n * (1 - chroma);
  }
  const spikeSig = Math.max(0.09, 0.55 * PIX);
  STARS.forEach((st) => {
    const box = 9 + 6 * Math.sqrt(st.F);
    const L = 3.2 * Math.sqrt(st.F);
    const i0 = Math.max(0, Math.floor((st.x - box) / PIX + W / 2));
    const i1 = Math.min(W - 1, Math.ceil((st.x + box) / PIX + W / 2));
    const j0 = Math.max(0, Math.floor(H / 2 - (st.y + box) / PIX));
    const j1 = Math.min(H - 1, Math.ceil(H / 2 - (st.y - box) / PIX));
    for (let j = j0; j <= j1; j++) {
      const ty = (H / 2 - j - 0.5) * PIX;
      for (let i = i0; i <= i1; i++) {
        const tx = (i + 0.5 - W / 2) * PIX;
        const dx = tx - st.x;
        const dy = ty - st.y;
        const r2 = dx * dx + dy * dy;
        let I = st.F * (Math.exp(-r2 / (2 * 0.2 * 0.2)) + 0.06 * Math.exp(-r2 / (2 * 0.9 * 0.9)) + 0.004 * Math.exp(-Math.sqrt(r2) / 3));
        for (let a = 0; a < 3; a++) {
          const ca = Math.cos(SPIKE_ANGLES[a]);
          const sa = Math.sin(SPIKE_ANGLES[a]);
          const along = dx * ca + dy * sa;
          const perp = -dx * sa + dy * ca;
          I += st.F * 0.05 * (0.09 / spikeSig) * Math.exp(-(perp * perp) / (2 * spikeSig * spikeSig)) * Math.exp(-Math.abs(along) / L);
        }
        const k = j * W + i;
        R[k] += I * st.col[0];
        G[k] += I * st.col[1];
        B[k] += I * st.col[2];
      }
    }
  });
  return { R, G, B };
}

/* ------------------------------------------------------------------ */
/* Image synthesis                                                    */
/* ------------------------------------------------------------------ */
const STRETCH = 45;
const STRETCH_NORM = Math.asinh(STRETCH * 1.2);

function blur121(src, tmp, W, H) {
  for (let j = 0; j < H; j++) {
    const row = j * W;
    for (let i = 0; i < W; i++) {
      const a = src[row + (i > 0 ? i - 1 : i)];
      const c = src[row + (i < W - 1 ? i + 1 : i)];
      tmp[row + i] = 0.25 * a + 0.5 * src[row + i] + 0.25 * c;
    }
  }
  for (let j = 0; j < H; j++) {
    const up = (j > 0 ? j - 1 : j) * W;
    const dn = (j < H - 1 ? j + 1 : j) * W;
    const row = j * W;
    for (let i = 0; i < W; i++) {
      src[row + i] = 0.25 * tmp[up + i] + 0.5 * tmp[row + i] + 0.25 * tmp[dn + i];
    }
  }
}

export function renderSky({ grid, maps, mode, cat, fg, out }) {
  const { W, H, PIX } = grid;
  const N = W * H;
  const R = new Float32Array(N);
  const G = new Float32Array(N);
  const B = new Float32Array(N);
  const acc = [0, 0, 0];
  const lensed = mode !== "source";
  const { ax, ay, lx, ly } = maps;
  for (let j = 0; j < H; j++) {
    const ty = (H / 2 - j - 0.5) * PIX;
    for (let i = 0; i < W; i++) {
      const tx = (i + 0.5 - W / 2) * PIX;
      const k = j * W + i;
      acc[0] = 0;
      acc[1] = 0;
      acc[2] = 0;
      if (lensed) evalSources(tx - ax[k], ty - ay[k], cat, acc);
      else evalSources(tx, ty, cat, acc);
      lensLight(tx - lx, ty - ly, acc);
      R[k] = acc[0];
      G[k] = acc[1];
      B[k] = acc[2];
    }
  }
  // Euclid VIS-like PSF (FWHM ≈ 0.2″) and anti-aliasing
  const tmp = new Float32Array(N);
  blur121(R, tmp, W, H);
  blur121(G, tmp, W, H);
  blur121(B, tmp, W, H);

  // Lupton et al. (2004) colour-preserving asinh stretch
  const d = out && out.data;
  if (!d) return;
  for (let k = 0; k < N; k++) {
    let r = R[k] + fg.R[k];
    let g = G[k] + fg.G[k];
    let b = B[k] + fg.B[k];
    const I = (r + g + b) / 3;
    if (I <= 0) {
      r = 0; g = 0; b = 0;
    } else {
      const s = Math.asinh(STRETCH * I) / STRETCH_NORM / I;
      r *= s; g *= s; b *= s;
      const m = Math.max(r, g, b);
      if (m > 1) { r /= m; g /= m; b /= m; }
    }
    const p = k * 4;
    d[p] = r * 255;
    d[p + 1] = g * 255;
    d[p + 2] = b * 255;
    d[p + 3] = 255;
  }
}

/* κ (projected dark-matter density) colour overlay */
export function renderKappa(maps, out) {
  const { kappa } = maps;
  const d = out && out.data;
  if (!d) return;
  const lo = Math.log10(0.05);
  const hi = Math.log10(3);
  for (let k = 0; k < kappa.length; k++) {
    const kv = kappa[k];
    const t = kv > 0 ? Math.min(1, Math.max(0, (Math.log10(kv) - lo) / (hi - lo))) : 0;
    const p = k * 4;
    d[p] = 40 + 150 * t * t;
    d[p + 1] = 90 + 140 * t;
    d[p + 2] = 255;
    d[p + 3] = 210 * t ** 1.3;
  }
}

/* Local lens quantities at a sky position (for the hover read-out). */
export function sampleMaps(maps, x, y) {
  const { W, H, PIX } = maps.grid;
  const i = Math.floor(x / PIX + W / 2);
  const j = Math.floor(H / 2 - y / PIX);
  if (i < 0 || j < 0 || i >= W || j >= H) return null;
  const k = j * W + i;
  const kap = maps.kappa[k];
  const gam = Math.hypot(maps.g1[k], maps.g2[k]);
  const det = maps.lamT[k] * maps.lamR[k];
  return {
    x, y,
    kappa: kap,
    gamma: gam,
    g: gam / Math.abs(1 - kap),
    mu: det !== 0 ? 1 / det : Infinity,
    bx: x - maps.ax[k],
    by: y - maps.ay[k],
  };
}
