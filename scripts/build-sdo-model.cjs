const fs = require('node:fs');
const path = require('node:path');
const THREE = require('../my-app/node_modules/three');

global.FileReader = class {
  readAsArrayBuffer(blob) {
    blob.arrayBuffer().then((result) => {
      this.result = result;
      this.onloadend?.();
    });
  }
};

async function buildSdo() {
  const { GLTFExporter } = await import(
    '../my-app/node_modules/three/examples/jsm/exporters/GLTFExporter.js'
  );
  const scene = new THREE.Scene();

  // Materials
  const goldMLI = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    metalness: 0.85,
    roughness: 0.25,
    name: 'Gold_MLI',
  });
  const darkGraphite = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    metalness: 0.6,
    roughness: 0.35,
    name: 'Dark_Graphite',
  });
  const titanium = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    metalness: 0.75,
    roughness: 0.3,
    name: 'Titanium_Alloy',
  });
  const whiteCeramic = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    metalness: 0.2,
    roughness: 0.25,
    name: 'White_Antenna',
  });
  const solarBlue = new THREE.MeshStandardMaterial({
    color: 0x1d4ed8,
    metalness: 0.7,
    roughness: 0.2,
    name: 'Silicon_Solar_Cell',
  });
  const solarBacking = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    metalness: 0.4,
    roughness: 0.5,
    name: 'Carbon_Backing',
  });
  const opticsGold = new THREE.MeshStandardMaterial({
    color: 0xfcd34d,
    metalness: 0.9,
    roughness: 0.15,
    name: 'Optical_Filter',
  });

  const add = (geom, mat, pos = [0, 0, 0], rot = [0, 0, 0], name = '') => {
    const mesh = new THREE.Mesh(geom, mat);
    mesh.position.set(...pos);
    mesh.rotation.set(...rot);
    if (name) mesh.name = name;
    scene.add(mesh);
    return mesh;
  };

  // 1. Central Spacecraft Bus (Octagonal/Chamfered Rectangular Box)
  add(new THREE.BoxGeometry(1.0, 1.4, 1.0), goldMLI, [0, 0, 0], [0, 0, 0], 'Main_Bus');

  // Radiator Panels on +/- X sides
  add(new THREE.BoxGeometry(0.04, 1.1, 0.7), titanium, [0.51, 0, 0], [0, 0, 0], 'Radiator_East');
  add(new THREE.BoxGeometry(0.04, 1.1, 0.7), titanium, [-0.51, 0, 0], [0, 0, 0], 'Radiator_West');

  // Launch Vehicle Adapter Ring (Atlas V Centaur interface)
  add(new THREE.CylinderGeometry(0.42, 0.48, 0.35, 24), darkGraphite, [0, -0.85, 0], [0, 0, 0], 'Adapter_Ring');

  // 2. Optical Bench (Forward Payload Deck at +Y facing the Sun)
  add(new THREE.BoxGeometry(1.05, 0.12, 1.05), titanium, [0, 0.76, 0], [0, 0, 0], 'Optical_Bench');

  // 3. AIA - Atmospheric Imaging Assembly (4 co-aligned telescopes in 2x2 grid)
  const aiaPositions = [
    [0.24, 1.35, 0.24],
    [-0.24, 1.35, 0.24],
    [0.24, 1.35, -0.24],
    [-0.24, 1.35, -0.24],
  ];
  aiaPositions.forEach((pos, idx) => {
    const num = idx + 1;
    // Telescope tube
    add(new THREE.CylinderGeometry(0.11, 0.11, 1.05, 24), darkGraphite, pos, [0, 0, 0], 'AIA_Tube_' + num);
    // Front thermal sunshield & baffle ring
    add(new THREE.CylinderGeometry(0.125, 0.125, 0.12, 24), opticsGold, [pos[0], pos[1] + 0.52, pos[2]], [0, 0, 0], 'AIA_Aperture_' + num);
    // Optical filter aperture face
    add(new THREE.CircleGeometry(0.10, 24), opticsGold, [pos[0], pos[1] + 0.58, pos[2]], [-Math.PI / 2, 0, 0], 'AIA_Lens_' + num);
  });

  // 4. HMI - Helioseismic and Magnetic Imager (Large primary telescope)
  add(new THREE.CylinderGeometry(0.14, 0.15, 1.12, 24), titanium, [0.0, 1.38, 0.54], [0, 0, 0], 'HMI_Tube');
  add(new THREE.CylinderGeometry(0.16, 0.16, 0.14, 24), opticsGold, [0.0, 1.95, 0.54], [0, 0, 0], 'HMI_Aperture');
  add(new THREE.CircleGeometry(0.13, 24), opticsGold, [0.0, 2.02, 0.54], [-Math.PI / 2, 0, 0], 'HMI_Lens');

  // 5. EVE - Extreme Ultraviolet Variability Experiment
  add(new THREE.BoxGeometry(0.42, 0.35, 0.35), goldMLI, [0.0, 0.95, -0.56], [0, 0, 0], 'EVE_Package');
  // MEGS / ESP entrance slits
  add(new THREE.CylinderGeometry(0.04, 0.04, 0.22, 16), darkGraphite, [-0.10, 1.18, -0.56], [0, 0, 0], 'EVE_MEGS_A');
  add(new THREE.CylinderGeometry(0.04, 0.04, 0.22, 16), darkGraphite, [0.10, 1.18, -0.56], [0, 0, 0], 'EVE_MEGS_B');

  // 6. Dual Solar Array Wings (+X and -X)
  // Total wingspan: ~5.2 units
  const createWing = (dir) => {
    const group = new THREE.Group();
    // Gimbal yoke strut
    const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.45, 12), titanium);
    strut.rotation.z = Math.PI / 2;
    strut.position.set(dir * 0.72, 0, 0);
    group.add(strut);

    // Primary Solar Panel
    const panel = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.85, 0.025), solarBlue);
    panel.position.set(dir * 1.82, 0, 0);
    group.add(panel);

    // Backing panel
    const back = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.85, 0.005), solarBacking);
    back.position.set(dir * 1.82, 0, -0.015);
    group.add(back);

    // Panel grid rib lines (6 rows)
    for (let r = -0.35; r <= 0.35; r += 0.17) {
      const rib = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.008, 0.03), titanium);
      rib.position.set(dir * 1.82, r, 0.002);
      group.add(rib);
    }
    return group;
  };
  scene.add(createWing(1));
  scene.add(createWing(-1));

  // 7. Twin High-Gain Ka-band Antenna Booms (Pointing Earthward at White Sands)
  const createAntenna = (xDir, zDir) => {
    const group = new THREE.Group();
    // Articulated deployment boom
    const boom = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.8, 12), titanium);
    boom.rotation.x = (Math.PI / 4) * zDir;
    boom.rotation.z = (-Math.PI / 6) * xDir;
    boom.position.set(xDir * 0.65, -0.4, zDir * 0.65);
    group.add(boom);

    // Parabolic Dish (pointing at Earth)
    const dish = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.05, 0.09, 24), whiteCeramic);
    dish.rotation.x = (Math.PI / 3) * zDir;
    dish.position.set(xDir * 0.95, -0.75, zDir * 0.95);
    group.add(dish);

    // Feed horn
    const feed = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.14, 8), darkGraphite);
    feed.rotation.x = (Math.PI / 3) * zDir;
    feed.position.set(xDir * 0.98, -0.70, zDir * 0.98);
    group.add(feed);

    return group;
  };
  scene.add(createAntenna(1, 1));
  scene.add(createAntenna(-1, 1));

  // 8. RCS Thruster Pods (4 corners at bottom)
  [
    [0.52, -0.65, 0.52],
    [-0.52, -0.65, 0.52],
    [0.52, -0.65, -0.52],
    [-0.52, -0.65, -0.52],
  ].forEach((pos, i) => {
    add(new THREE.BoxGeometry(0.08, 0.08, 0.08), darkGraphite, pos, [0, 0, 0], 'RCS_Block_' + (i + 1));
  });

  scene.userData = {
    title: 'NASA Solar Dynamics Observatory (SDO)',
    author: 'NeoWatch · NASA GSFC Spacecraft Architecture',
    source: 'https://sdo.gsfc.nasa.gov/',
  };

  const buffer = await new GLTFExporter().parseAsync(scene, { binary: true });
  const outDir = path.resolve(__dirname, '../my-app/public/sdo/models');
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'sdo.glb'), Buffer.from(buffer));
  console.log('Successfully built sdo.glb! Size:', buffer.byteLength, 'bytes');
}

buildSdo().catch((err) => {
  console.error(err);
  process.exit(1);
});
