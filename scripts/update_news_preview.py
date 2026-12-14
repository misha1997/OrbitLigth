import base64
import random
from PIL import Image
import io
import os

# Load the 512x512 logo
logo_path = 'my-app/public/web-app-manifest-512x512.png'
logo_img = Image.open(logo_path)
buf = io.BytesIO()
logo_img.save(buf, format='PNG', optimize=True)
b64_logo = base64.b64encode(buf.getvalue()).decode('ascii')

# Deterministic stars field
random.seed(42)
stars = []
for _ in range(85):
    x = random.randint(20, 940)
    y = random.randint(20, 520)
    # Avoid logo center (x: 340-620, y: 80-380) and text area (x: 360-600, y: 440-510)
    if (340 <= x <= 620 and 80 <= y <= 380) or (360 <= x <= 600 and 440 <= y <= 510):
        if random.random() > 0.15:
            continue
    r = random.choice([0.75, 1.0, 1.25, 1.5, 2.0])
    op = round(random.uniform(0.25, 0.85), 2)
    color = random.choice(['#ffffff', '#ffffff', '#e0f2fe', '#dbeafe', '#fef3c7'])
    stars.append(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{color}" opacity="{op}"/>')

stars_svg = '\n    '.join(stars)

svg_content = f'''<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="960" height="540" viewBox="0 0 960 540" fill="none">
  <defs>
    <linearGradient id="space-sky" x1="0" y1="0" x2="960" y2="540" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#060814"/>
      <stop offset="40%" stop-color="#0a1024"/>
      <stop offset="70%" stop-color="#070a18"/>
      <stop offset="100%" stop-color="#04050b"/>
    </linearGradient>

    <!-- Ambient Earth blue aura -->
    <radialGradient id="earth-glow" cx="460" cy="230" r="240" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#1d4ed8" stop-opacity="0.35"/>
      <stop offset="45%" stop-color="#0284c7" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#0284c7" stop-opacity="0"/>
    </radialGradient>

    <!-- Ambient Meteor fiery aura -->
    <radialGradient id="meteor-glow" cx="595" cy="170" r="220" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#f97316" stop-opacity="0.24"/>
      <stop offset="45%" stop-color="#ef4444" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#ef4444" stop-opacity="0"/>
    </radialGradient>

    <!-- Deep space vignette -->
    <radialGradient id="space-vignette" cx="480" cy="270" r="480" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#000000" stop-opacity="0"/>
      <stop offset="75%" stop-color="#000000" stop-opacity="0.2"/>
      <stop offset="100%" stop-color="#02040a" stop-opacity="0.75"/>
    </radialGradient>
  </defs>

  <!-- Deep space background -->
  <rect width="960" height="540" fill="url(#space-sky)"/>

  <!-- Atmospheric and flame nebula glows -->
  <circle cx="460" cy="230" r="240" fill="url(#earth-glow)"/>
  <circle cx="595" cy="170" r="220" fill="url(#meteor-glow)"/>

  <!-- Orbital telemetry ellipses -->
  <ellipse cx="482" cy="230" rx="360" ry="138" transform="rotate(-18 482 230)" stroke="#38bdf8" stroke-width="1" stroke-opacity="0.14" stroke-dasharray="5 8"/>
  <ellipse cx="482" cy="230" rx="420" ry="162" transform="rotate(-18 482 230)" stroke="#38bdf8" stroke-width="1" stroke-opacity="0.06"/>

  <!-- Stars -->
  <g>
    {stars_svg}
  </g>

  <!-- Bright star cross sparkles -->
  <g transform="translate(140, 110)" stroke="#93c5fd" stroke-width="1" opacity="0.65">
    <path d="M-6 0h12M0 -6v12" stroke-linecap="round"/><circle r="1.5" fill="#fff"/>
  </g>
  <g transform="translate(820, 130)" stroke="#fde047" stroke-width="1" opacity="0.65">
    <path d="M-6 0h12M0 -6v12" stroke-linecap="round"/><circle r="1.5" fill="#fff"/>
  </g>
  <g transform="translate(210, 420)" stroke="#93c5fd" stroke-width="1" opacity="0.5">
    <path d="M-5 0h10M0 -5v10" stroke-linecap="round"/><circle r="1.2" fill="#fff"/>
  </g>
  <g transform="translate(790, 410)" stroke="#93c5fd" stroke-width="1" opacity="0.5">
    <path d="M-5 0h10M0 -5v10" stroke-linecap="round"/><circle r="1.2" fill="#fff"/>
  </g>

  <!-- Technical HUD corner markers -->
  <path d="M 40 48 H 56 M 40 48 V 64" stroke="#38bdf8" stroke-width="1.5" stroke-opacity="0.28" stroke-linecap="round"/>
  <path d="M 920 48 H 904 M 920 48 V 64" stroke="#38bdf8" stroke-width="1.5" stroke-opacity="0.28" stroke-linecap="round"/>
  <path d="M 40 492 H 56 M 40 492 V 476" stroke="#38bdf8" stroke-width="1.5" stroke-opacity="0.28" stroke-linecap="round"/>
  <path d="M 920 492 H 904 M 920 492 V 476" stroke="#38bdf8" stroke-width="1.5" stroke-opacity="0.28" stroke-linecap="round"/>

  <text x="40" y="36" fill="#38bdf8" fill-opacity="0.35" font-family="'IBM Plex Mono', 'Courier New', monospace" font-size="9" letter-spacing="2">SYS::NEO-OBS</text>
  <text x="920" y="36" text-anchor="end" fill="#38bdf8" fill-opacity="0.35" font-family="'IBM Plex Mono', 'Courier New', monospace" font-size="9" letter-spacing="2">ORBIT::TRACK</text>

  <!-- Central Authentic Logo -->
  <image x="270" y="20" width="420" height="420" href="data:image/png;base64,{b64_logo}" xlink:href="data:image/png;base64,{b64_logo}"/>

  <!-- Vignette overlay -->
  <rect width="960" height="540" fill="url(#space-vignette)"/>

  <!-- Typography -->
  <g text-anchor="middle">
    <text x="480" y="462" fill="#dbe6f5" font-family="'Unbounded', 'Inter', -apple-system, sans-serif" font-size="16" font-weight="600" letter-spacing="7">ORBITLIGHT</text>
    <text x="480" y="486" fill="#647d9f" font-family="'IBM Plex Mono', 'Courier New', monospace" font-size="9.5" font-weight="500" letter-spacing="4">SPACE NEWS &amp; RESEARCH</text>
  </g>
</svg>
'''

pub_path = 'my-app/public/news-preview.svg'
with open(pub_path, 'w', encoding='utf-8') as f:
    f.write(svg_content)
print(f'Wrote {pub_path} ({len(svg_content)} chars)')

bld_path = 'my-app/build/news-preview.svg'
if os.path.exists('my-app/build'):
    with open(bld_path, 'w', encoding='utf-8') as f:
        f.write(svg_content)
    print(f'Wrote {bld_path}')
