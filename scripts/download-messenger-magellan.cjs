const fs = require('node:fs/promises');
const path = require('node:path');

const downloads = [
  // MESSENGER GLB
  {
    dest: 'messenger/models/messenger.glb',
    url: 'https://raw.githubusercontent.com/nasa/NASA-3D-Resources/master/3D%20Models/MErcury%20Surface%2C%20Space%20ENvironment%2C%20GEochemistry%2C%20and%20Ranging%20(MESSENGER)/MErcury%20Surface%2C%20Space%20ENvironment%2C%20GEochemistry%2C%20and%20Ranging%20(MESSENGER).glb',
    isGlb: true,
  },
  // MESSENGER Images
  {
    dest: 'messenger/images/preview.jpg',
    url: 'https://images-assets.nasa.gov/image/PIA11245/PIA11245~orig.jpg',
    isGlb: false,
  },
  {
    dest: 'messenger/images/mercury.jpg',
    url: 'https://images-assets.nasa.gov/image/PIA16853/PIA16853~orig.jpg',
    isGlb: false,
  },
  {
    dest: 'messenger/images/caloris.jpg',
    url: 'https://images-assets.nasa.gov/image/PIA10398/PIA10398~medium.jpg',
    isGlb: false,
  },
  {
    dest: 'messenger/images/ice.jpg',
    url: 'https://images-assets.nasa.gov/image/PIA16496/PIA16496~medium.jpg',
    isGlb: false,
  },
  // Magellan GLB
  {
    dest: 'magellan/models/magellan.glb',
    url: 'https://raw.githubusercontent.com/nasa/NASA-3D-Resources/master/3D%20Models/Magellan/Magellan.glb',
    isGlb: true,
  },
  // Magellan Images
  {
    dest: 'magellan/images/preview.jpg',
    url: 'https://images-assets.nasa.gov/image/PIA00271/PIA00271~medium.jpg',
    isGlb: false,
  },
  {
    dest: 'magellan/images/venus.jpg',
    url: 'https://images-assets.nasa.gov/image/PIA00108/PIA00108~orig.jpg',
    isGlb: false,
  },
  {
    dest: 'magellan/images/maat.jpg',
    url: 'https://images-assets.nasa.gov/image/PIA00106/PIA00106~medium.jpg',
    isGlb: false,
  },
  {
    dest: 'magellan/images/pancake.jpg',
    url: 'https://images-assets.nasa.gov/image/PIA00084/PIA00084~medium.jpg',
    isGlb: false,
  },
];

async function main() {
  for (const item of downloads) {
    const fullPath = path.resolve(__dirname, '../my-app/public', item.dest);
    console.log(`Downloading ${item.url} -> ${item.dest}...`);
    const res = await fetch(item.url);
    if (!res.ok) throw new Error(`HTTP ${res.status} for ${item.url}`);
    const buffer = Buffer.from(await res.arrayBuffer());

    if (item.isGlb) {
      if (buffer.toString('ascii', 0, 4) !== 'glTF') {
        throw new Error(`Invalid GLB header for ${item.dest}`);
      }
    } else {
      if (buffer[0] !== 0xff || buffer[1] !== 0xd8) {
        throw new Error(`Invalid JPEG header for ${item.dest}`);
      }
    }

    await fs.mkdir(path.dirname(fullPath), { recursive: true });
    await fs.writeFile(fullPath, buffer);
    console.log(`Saved ${item.dest} (${buffer.length} bytes)`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
