const fs = require('fs');
const path = require('path');

const targetDir = path.join(__dirname, '..', 'public', 'images');
if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

// -------------------------------------------------------------
// 1. utah_radar_elevation.svg (1200 x 675)
// -------------------------------------------------------------
const radarSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675" width="1200" height="675" style="background:#070807; font-family:'Courier New', monospace;">
  <defs>
    <radialGradient id="lakeGrad" cx="35%" cy="40%" r="50%">
      <stop offset="0%" stop-color="#0a1f18" />
      <stop offset="60%" stop-color="#06120e" />
      <stop offset="100%" stop-color="#040807" />
    </radialGradient>
    <linearGradient id="wasatchGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="rgba(200,255,0,0.05)" />
      <stop offset="50%" stop-color="rgba(200,255,0,0.3)" />
      <stop offset="100%" stop-color="rgba(255,255,255,0.8)" />
    </linearGradient>
    <linearGradient id="heatGrad" x1="0%" y1="100%" x2="0%" y2="0%">
      <stop offset="0%" stop-color="#060907" />
      <stop offset="40%" stop-color="#193322" />
      <stop offset="70%" stop-color="#4e8c32" />
      <stop offset="90%" stop-color="#c8ff00" />
      <stop offset="100%" stop-color="#ffffff" />
    </linearGradient>
    <pattern id="radarGrid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(200,255,0,0.08)" stroke-width="0.75" />
    </pattern>
    <pattern id="dotSub" width="10" height="10" patternUnits="userSpaceOnUse">
      <circle cx="5" cy="5" r="0.6" fill="rgba(244,243,236,0.12)" />
    </pattern>
  </defs>

  <!-- Background Grids -->
  <rect width="1200" height="675" fill="#070908" />
  <rect width="1200" height="675" fill="url(#radarGrid)" />
  <rect width="1200" height="675" fill="url(#dotSub)" />

  <!-- SAR Radar Scan Swaths -->
  <g opacity="0.35">
    <line x1="0" y1="120" x2="1200" y2="120" stroke="rgba(200,255,0,0.25)" stroke-dasharray="8 4" />
    <line x1="0" y1="240" x2="1200" y2="240" stroke="rgba(200,255,0,0.25)" stroke-dasharray="8 4" />
    <line x1="0" y1="360" x2="1200" y2="360" stroke="rgba(200,255,0,0.25)" stroke-dasharray="8 4" />
    <line x1="0" y1="480" x2="1200" y2="480" stroke="rgba(200,255,0,0.25)" stroke-dasharray="8 4" />
  </g>

  <!-- Great Salt Lake Polygon & Islands -->
  <g transform="translate(180, 80)">
    <!-- Water Body -->
    <path d="M 60 40 C 120 20, 240 30, 290 80 C 330 120, 310 200, 340 260 C 360 300, 310 360, 240 370 C 180 380, 140 330, 100 310 C 60 290, 40 210, 30 150 C 20 90, 30 50, 60 40 Z" fill="url(#lakeGrad)" stroke="#1a4233" stroke-width="2" />
    
    <!-- Bathymetric Depth Contours -->
    <path d="M 80 70 C 130 50, 220 60, 260 100 C 290 130, 280 190, 300 240 C 310 270, 280 320, 220 330 C 170 340, 130 300, 95 275 C 65 250, 55 180, 50 140 C 45 95, 55 75, 80 70 Z" fill="none" stroke="rgba(123,240,255,0.2)" stroke-width="1.2" stroke-dasharray="4 2" />
    <path d="M 110 110 C 150 90, 210 100, 235 130 C 255 160, 245 200, 260 240 C 265 260, 240 290, 195 295 C 160 300, 125 270, 100 240 C 85 210, 80 160, 85 135 C 90 115, 95 110, 110 110 Z" fill="none" stroke="rgba(123,240,255,0.4)" stroke-width="1" />

    <!-- Antelope Island -->
    <path d="M 235 190 C 245 180, 255 220, 250 270 C 245 300, 235 305, 230 280 C 225 250, 230 200, 235 190 Z" fill="#1b241c" stroke="var(--acid, #c8ff00)" stroke-width="1" />
    <text x="260" y="240" fill="#a0b89e" font-size="9" letter-spacing="1">ANTELOPE ISL. // 1,401m</text>

    <!-- Stansbury Island -->
    <path d="M 90 230 C 105 220, 110 250, 105 280 C 100 300, 90 295, 85 270 C 80 250, 85 235, 90 230 Z" fill="#1b241c" stroke="#5d735a" stroke-width="0.8" />
    <text x="30" y="270" fill="#a0b89e" font-size="8">STANSBURY</text>

    <!-- Lake Label -->
    <text x="140" y="200" fill="rgba(123,240,255,0.5)" font-size="14" font-weight="bold" letter-spacing="3">GREAT SALT LAKE</text>
    <text x="140" y="218" fill="rgba(123,240,255,0.3)" font-size="9">ELEV: 1,280m // HYPERSALINE</text>
  </g>

  <!-- Bonneville Salt Crust (West) -->
  <g transform="translate(40, 120)">
    <rect x="0" y="0" width="160" height="340" fill="none" stroke="rgba(244,243,236,0.15)" stroke-dasharray="3 3" />
    <line x1="0" y1="60" x2="160" y2="60" stroke="rgba(244,243,236,0.1)" />
    <line x1="0" y1="140" x2="160" y2="140" stroke="rgba(244,243,236,0.1)" />
    <line x1="0" y1="220" x2="160" y2="220" stroke="rgba(244,243,236,0.1)" />
    <!-- Hexagonal crystal lattice pattern -->
    <g stroke="rgba(255,255,255,0.3)" stroke-width="0.8" fill="none">
      <polygon points="40,90 55,80 70,90 70,110 55,120 40,110" />
      <polygon points="70,90 85,80 100,90 100,110 85,120 70,110" />
      <polygon points="55,120 70,110 85,120 85,140 70,150 55,140" />
      <polygon points="85,120 100,110 115,120 115,140 100,150 85,140" />
    </g>
    <text x="15" y="30" fill="#f4f3ec" font-size="10" font-weight="bold" letter-spacing="1">BONNEVILLE PLAYA</text>
    <text x="15" y="46" fill="#889085" font-size="8">HALITE CRYSTALS (NaCl)</text>
    <text x="15" y="180" fill="rgba(200,255,0,0.8)" font-size="8">ALBEDO: 0.78 (SOLAR BLINDING)</text>
  </g>

  <!-- Wasatch Mountain Escarpment (East) -->
  <g transform="translate(680, 60)">
    <!-- Topographic Contour Lines -->
    <path d="M 60 20 Q 90 120 110 200 T 140 380 T 180 480" fill="none" stroke="rgba(200,255,0,0.6)" stroke-width="2.5" />
    <path d="M 90 20 Q 120 110 145 190 T 180 370 T 225 480" fill="none" stroke="rgba(200,255,0,0.4)" stroke-width="1.8" />
    <path d="M 125 15 Q 160 105 185 185 T 225 360 T 270 480" fill="none" stroke="rgba(200,255,0,0.3)" stroke-width="1.4" />
    <path d="M 160 10 Q 200 95 230 175 T 270 350 T 320 480" fill="none" stroke="rgba(200,255,0,0.2)" stroke-width="1" />
    <path d="M 200 10 Q 240 90 275 165 T 315 340 T 370 480" fill="none" stroke="rgba(200,255,0,0.15)" stroke-width="0.8" />

    <!-- Mountain Peaks -->
    <!-- Mt Olympus -->
    <circle cx="150" cy="180" r="5" fill="#ff3366" />
    <circle cx="150" cy="180" r="11" fill="none" stroke="#ff3366" stroke-width="1" stroke-dasharray="2 2" />
    <text x="170" y="183" fill="#ffffff" font-size="10" font-weight="bold">MT OLYMPUS // 2,751m</text>
    <text x="170" y="196" fill="#889085" font-size="8">PRECAMBRIAN QUARTZITE</text>

    <!-- Twin Peaks -->
    <circle cx="210" cy="270" r="4" fill="#ff3366" />
    <text x="225" y="273" fill="#ffffff" font-size="10" font-weight="bold">TWIN PEAKS // 3,456m</text>

    <!-- Lone Peak -->
    <circle cx="250" cy="370" r="4" fill="#c8ff00" />
    <text x="265" y="373" fill="#c8ff00" font-size="10" font-weight="bold">LONE PEAK CIRQUE // 3,430m</text>
    <text x="265" y="386" fill="#889085" font-size="8">LITTLE COTTONWOOD GRANITE</text>

    <!-- Wasatch Fault Scarp Trace -->
    <path d="M 40 40 L 70 140 L 95 240 L 120 340 L 150 440" fill="none" stroke="#ff3366" stroke-width="1.8" stroke-dasharray="6 3" />
    <text x="35" y="30" fill="#ff3366" font-size="9" font-weight="bold" letter-spacing="1">WASATCH FAULT LINE SCARP (ACTIVE NORMAL FAULT)</text>
  </g>

  <!-- Salt Lake City Basin Ground Zero (Between Lake and Mountains) -->
  <g transform="translate(540, 220)">
    <!-- Cartesian Grid Reticle -->
    <rect x="0" y="0" width="140" height="140" fill="rgba(200,255,0,0.03)" stroke="var(--acid, #c8ff00)" stroke-width="1.5" />
    <!-- Crosshairs -->
    <line x1="70" y1="0" x2="70" y2="140" stroke="rgba(200,255,0,0.5)" stroke-width="1" />
    <line x1="0" y1="70" x2="140" y2="70" stroke="rgba(200,255,0,0.5)" stroke-width="1" />
    <circle cx="70" cy="70" r="24" fill="none" stroke="#ff3366" stroke-width="1.5" />
    <circle cx="70" cy="70" r="3" fill="#ff3366" />
    <!-- Pinpoint Label -->
    <rect x="78" y="55" width="130" height="28" fill="#070908" stroke="#ff3366" stroke-width="0.8" />
    <text x="84" y="68" fill="#ff3366" font-size="9" font-weight="bold">SLC GROUND ZERO</text>
    <text x="84" y="79" fill="#f4f3ec" font-size="8">40°45&apos;24&quot;N 111°53&apos;50&quot;W</text>
  </g>

  <!-- Bottom Elevation Slice Graph (Cross-section West to East) -->
  <g transform="translate(80, 525)">
    <rect x="0" y="0" width="1040" height="110" fill="#0d110e" stroke="rgba(244,243,236,0.2)" stroke-width="1" />
    <text x="16" y="20" fill="#c8ff00" font-size="9" font-weight="bold" letter-spacing="2">TOPOGRAPHICAL ELEVATION PROFILE // WEST-TO-EAST TRANSECT [LAT 40°45&apos;N]</text>

    <!-- Elevation Axis Lines -->
    <line x1="60" y1="35" x2="1010" y2="35" stroke="rgba(244,243,236,0.1)" stroke-width="0.5" />
    <text x="12" y="38" fill="#717a6e" font-size="8">3,500m</text>
    <line x1="60" y1="65" x2="1010" y2="65" stroke="rgba(244,243,236,0.1)" stroke-width="0.5" />
    <text x="12" y="68" fill="#717a6e" font-size="8">2,000m</text>
    <line x1="60" y1="95" x2="1010" y2="95" stroke="rgba(244,243,236,0.1)" stroke-width="0.5" />
    <text x="12" y="98" fill="#717a6e" font-size="8">1,280m</text>

    <!-- Elevation Curve -->
    <!-- Flat Bonneville -> Great Salt Lake -> SLC Valley -> Wasatch Wall Ramp -->
    <path d="M 60 95 L 200 95 L 280 97 L 420 97 L 480 93 L 560 91 L 640 90 L 720 70 L 780 42 L 840 38 L 910 50 L 980 45 L 1010 60" fill="none" stroke="#c8ff00" stroke-width="2.5" />
    <!-- Gradient fill under curve -->
    <path d="M 60 95 L 200 95 L 280 97 L 420 97 L 480 93 L 560 91 L 640 90 L 720 70 L 780 42 L 840 38 L 910 50 L 980 45 L 1010 60 L 1010 105 L 60 105 Z" fill="url(#heatGrad)" opacity="0.25" />

    <!-- Markers on Transect -->
    <line x1="130" y1="95" x2="130" y2="82" stroke="#889085" stroke-width="1" />
    <text x="100" y="78" fill="#889085" font-size="7">SALT FLATS</text>

    <line x1="350" y1="97" x2="350" y2="84" stroke="#7bf0ff" stroke-width="1" />
    <text x="320" y="80" fill="#7bf0ff" font-size="7">SALT LAKE DEEP</text>

    <line x1="600" y1="90" x2="600" y2="60" stroke="#ff3366" stroke-width="1" />
    <text x="580" y="54" fill="#ff3366" font-size="8" font-weight="bold">SLC BASIN (1,288m)</text>

    <line x1="840" y1="38" x2="840" y2="24" stroke="#ffffff" stroke-width="1" />
    <text x="810" y="20" fill="#ffffff" font-size="8" font-weight="bold">WASATCH CREST (3,456m)</text>
  </g>

  <!-- Top Metadata Header Strip -->
  <g transform="translate(40, 25)">
    <text x="0" y="16" fill="#c8ff00" font-size="12" font-weight="bold" letter-spacing="3">HEAV3NS // GEODETIC RADAR SURVEY</text>
    <text x="0" y="32" fill="#889085" font-size="9">SYNTHETIC APERTURE RADAR (SAR) • FALSE COLOR INTERFEROMETRY • PASS 092B</text>
    <rect x="940" y="4" width="180" height="24" fill="#141a15" stroke="rgba(200,255,0,0.4)" stroke-width="1" />
    <text x="952" y="20" fill="#c8ff00" font-size="9" font-weight="bold">FREQ: 5.405 GHz [C-BAND]</text>
  </g>

  <!-- Corner Registration Marks -->
  <path d="M 15 15 L 35 15 M 15 15 L 15 35" stroke="#f4f3ec" stroke-width="1.5" />
  <path d="M 1185 15 L 1165 15 M 1185 15 L 1185 35" stroke="#f4f3ec" stroke-width="1.5" />
  <path d="M 15 660 L 35 660 M 15 660 L 15 640" stroke="#f4f3ec" stroke-width="1.5" />
  <path d="M 1185 660 L 1165 660 M 1185 660 L 1185 640" stroke="#f4f3ec" stroke-width="1.5" />
</svg>`;

fs.writeFileSync(path.join(targetDir, 'utah_radar_elevation.svg'), radarSvg);
console.log('✓ Generated utah_radar_elevation.svg');

// -------------------------------------------------------------
// 2. slc_cartesian_survey.svg (1200 x 675)
// -------------------------------------------------------------
const surveySvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675" width="1200" height="675" style="background:#090a0b; font-family:'Courier New', monospace;">
  <defs>
    <linearGradient id="skyFade" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#0a0f18" />
      <stop offset="65%" stop-color="#141a22" />
      <stop offset="100%" stop-color="#050608" />
    </linearGradient>
    <linearGradient id="mtnShadow" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#ffffff" />
      <stop offset="25%" stop-color="#b0bcc9" />
      <stop offset="70%" stop-color="#2d3744" />
      <stop offset="100%" stop-color="#12161c" />
    </linearGradient>
  </defs>

  <!-- Sky Dome -->
  <rect width="1200" height="675" fill="url(#skyFade)" />

  <!-- Massive Wasatch Mountain Backdrop in Distance -->
  <!-- Mount Olympus sheer western face -->
  <polygon points="120,420 320,180 440,240 560,110 740,210 920,160 1150,420 1200,420 1200,675 0,675 0,420" fill="url(#mtnShadow)" opacity="0.9" />
  
  <!-- Snow Chutes and Ridge Lines -->
  <path d="M 560 110 L 530 200 L 580 310 L 610 420" stroke="rgba(255,255,255,0.7)" stroke-width="3" fill="none" />
  <path d="M 560 110 L 630 190 L 690 280 L 730 420" stroke="rgba(255,255,255,0.5)" stroke-width="2" fill="none" />
  <path d="M 320 180 L 370 260 L 410 380" stroke="rgba(255,255,255,0.6)" stroke-width="2" fill="none" />
  <path d="M 920 160 L 880 250 L 860 380" stroke="rgba(255,255,255,0.5)" stroke-width="2" fill="none" />

  <!-- Mountain Peak Annotations -->
  <line x1="560" y1="110" x2="560" y2="70" stroke="#c8ff00" stroke-width="1" />
  <circle cx="560" cy="110" r="3" fill="#c8ff00" />
  <rect x="470" y="48" width="180" height="20" fill="#090a0b" stroke="#c8ff00" stroke-width="1" />
  <text x="480" y="62" fill="#c8ff00" font-size="9" font-weight="bold">MT OLYMPUS // 9,026 FT</text>

  <!-- Urban Ground Floor: Cartesian 132-foot Wide Avenue Receding to Mountain Wall -->
  <!-- Vanishing Point at (600, 360) -->
  <g>
    <!-- Road Surface -->
    <polygon points="600,360 480,675 720,675" fill="#13171b" stroke="rgba(200,255,0,0.4)" stroke-width="1" />
    
    <!-- Center Line Dash -->
    <line x1="600" y1="360" x2="600" y2="675" stroke="#c8ff00" stroke-width="2" stroke-dasharray="20 15" />

    <!-- Sidewalk Curbs (132-Foot Width) -->
    <line x1="600" y1="360" x2="320" y2="675" stroke="rgba(244,243,236,0.5)" stroke-width="2" />
    <line x1="600" y1="360" x2="880" y2="675" stroke="rgba(244,243,236,0.5)" stroke-width="2" />

    <!-- Warehouse Brick Blocks & Modernist Volumes (Left) -->
    <polygon points="320,675 320,440 450,420 450,675" fill="#1e1815" stroke="rgba(244,243,236,0.2)" stroke-width="1" />
    <polygon points="450,675 450,420 540,390 540,675" fill="#161311" stroke="rgba(244,243,236,0.15)" stroke-width="1" />

    <!-- Power Pylons & Catenary Cables Overhead -->
    <!-- Pylon Left -->
    <line x1="300" y1="675" x2="300" y2="320" stroke="#f4f3ec" stroke-width="2" />
    <line x1="260" y1="340" x2="340" y2="340" stroke="#f4f3ec" stroke-width="1.5" />
    <line x1="270" y1="370" x2="330" y2="370" stroke="#f4f3ec" stroke-width="1.5" />
    <!-- Pylon Right -->
    <line x1="900" y1="675" x2="900" y2="320" stroke="#f4f3ec" stroke-width="2" />
    <line x1="860" y1="340" x2="940" y2="340" stroke="#f4f3ec" stroke-width="1.5" />

    <!-- High Voltage Transmission Lines Sweeping Across Avenue -->
    <path d="M 260 340 Q 600 420 860 340" fill="none" stroke="rgba(200,255,0,0.6)" stroke-width="1.5" />
    <path d="M 270 370 Q 600 440 870 370" fill="none" stroke="rgba(200,255,0,0.35)" stroke-width="1" />
    <path d="M 340 340 Q 600 410 940 340" fill="none" stroke="rgba(200,255,0,0.5)" stroke-width="1" />
  </g>

  <!-- Surveyor Optical Transit Crosshair Overlay -->
  <g transform="translate(600, 360)">
    <!-- Main Crosshair Circle -->
    <circle cx="0" cy="0" r="180" fill="none" stroke="rgba(200,255,0,0.3)" stroke-width="1.5" />
    <circle cx="0" cy="0" r="176" fill="none" stroke="rgba(200,255,0,0.15)" stroke-width="0.75" />
    <circle cx="0" cy="0" r="80" fill="none" stroke="rgba(200,255,0,0.4)" stroke-width="1" stroke-dasharray="4 4" />
    <circle cx="0" cy="0" r="6" fill="none" stroke="#ff3366" stroke-width="2" />
    <circle cx="0" cy="0" r="1.5" fill="#ff3366" />

    <!-- Crosshair Ticks -->
    <line x1="-220" y1="0" x2="-20" y2="0" stroke="#c8ff00" stroke-width="1" />
    <line x1="20" y1="0" x2="220" y2="0" stroke="#c8ff00" stroke-width="1" />
    <line x1="0" y1="-220" x2="0" y2="-20" stroke="#c8ff00" stroke-width="1" />
    <line x1="0" y1="20" x2="0" y2="220" stroke="#c8ff00" stroke-width="1" />

    <!-- Stadia Reticle Hash Marks -->
    <line x1="-10" y1="-40" x2="10" y2="-40" stroke="#c8ff00" stroke-width="1" />
    <line x1="-10" y1="40" x2="10" y2="40" stroke="#c8ff00" stroke-width="1" />
    <line x1="-10" y1="-80" x2="10" y2="-80" stroke="#c8ff00" stroke-width="1" />
    <line x1="-10" y1="80" x2="10" y2="80" stroke="#c8ff00" stroke-width="1" />

    <!-- Azimuth Angle Marks -->
    <text x="188" y="4" fill="#c8ff00" font-size="8">089°32&apos;E [WASATCH VECTOR]</text>
    <text x="-4" y="-188" fill="#c8ff00" font-size="8">ZENITH +14.2°</text>
  </g>

  <!-- Left Dimensional Telemetry Card -->
  <g transform="translate(40, 480)">
    <rect x="0" y="0" width="260" height="150" fill="#0c0e12" stroke="rgba(200,255,0,0.3)" stroke-width="1" />
    <rect x="0" y="0" width="260" height="24" fill="#141920" />
    <text x="12" y="16" fill="#c8ff00" font-size="9" font-weight="bold" letter-spacing="1">SURVEY RECORD // SLC CARTESIAN</text>
    
    <text x="12" y="42" fill="#889085" font-size="8">STREET CORRIDOR:</text>
    <text x="12" y="55" fill="#f4f3ec" font-size="10" font-weight="bold">400 SOUTH (132 FT / 8 RODS)</text>

    <text x="12" y="75" fill="#889085" font-size="8">BASE MERIDIAN DISTANCE:</text>
    <text x="12" y="88" fill="#7bf0ff" font-size="9">ΔX: +1,609m // ΔY: -804m</text>

    <text x="12" y="108" fill="#889085" font-size="8">DIST TO MOUNTAIN WALL:</text>
    <text x="12" y="122" fill="#ff3366" font-size="10" font-weight="bold">6,840m (TERMINATION PLANE)</text>

    <text x="12" y="140" fill="#a0a89d" font-size="8">NO ESCAPE FROM GEOLOGY</text>
  </g>

  <!-- Right Technical Spec Stamp -->
  <g transform="translate(900, 480)">
    <rect x="0" y="0" width="260" height="150" fill="#0c0e12" stroke="rgba(255,51,102,0.3)" stroke-width="1" />
    <rect x="0" y="0" width="260" height="24" fill="#200d14" />
    <text x="12" y="16" fill="#ff3366" font-size="9" font-weight="bold" letter-spacing="1">PLAT OF ZION // 1833-1847</text>

    <text x="12" y="44" fill="#889085" font-size="8">BLOCK DIMENSION:</text>
    <text x="12" y="57" fill="#f4f3ec" font-size="9">10 ACRES (660 FT × 660 FT)</text>

    <text x="12" y="78" fill="#889085" font-size="8">BROADWAY TURN RADIUS:</text>
    <text x="12" y="91" fill="#c8ff00" font-size="9">4 OXEN TEAM UNBACKED</text>

    <text x="12" y="112" fill="#889085" font-size="8">ATMOSPHERIC INVERSION:</text>
    <text x="12" y="125" fill="#ff3366" font-size="9">TRAPPED VALLEY COLD POOL</text>

    <text x="12" y="140" fill="#889085" font-size="7">SYSTEM IMPOSED ON DESERT FLOOR</text>
  </g>

  <!-- Header Title Tag -->
  <g transform="translate(40, 30)">
    <text x="0" y="16" fill="#f4f3ec" font-size="12" font-weight="bold" letter-spacing="3">SLC SURVEYOR STATION // 400 SOUTH LOOKING EAST</text>
    <text x="0" y="32" fill="#889085" font-size="9">CARTESIAN GRID COLLIDING ABRUPTLY WITH PRECAMBRIAN WASATCH SCARP</text>
  </g>
</svg>`;

fs.writeFileSync(path.join(targetDir, 'slc_cartesian_survey.svg'), surveySvg);
console.log('✓ Generated slc_cartesian_survey.svg');

// -------------------------------------------------------------
// 3. workshop_schematic_bench.svg (1200 x 675)
// -------------------------------------------------------------
const benchSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675" width="1200" height="675" style="background:#080b09; font-family:'Courier New', monospace;">
  <defs>
    <pattern id="benchGrid" width="20" height="20" patternUnits="userSpaceOnUse">
      <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(200,255,0,0.06)" stroke-width="0.5" />
    </pattern>
  </defs>

  <rect width="1200" height="675" fill="#080b09" />
  <rect width="1200" height="675" fill="url(#benchGrid)" />

  <!-- Technical Drawing Border & Title Block -->
  <rect x="25" y="25" width="1150" height="625" fill="none" stroke="#223326" stroke-width="1.5" />
  <rect x="28" y="28" width="1144" height="619" fill="none" stroke="rgba(200,255,0,0.15)" stroke-width="0.5" />

  <!-- Title Block Bottom Right -->
  <g transform="translate(810, 520)">
    <rect x="0" y="0" width="365" height="130" fill="#0e1410" stroke="#c8ff00" stroke-width="1.5" />
    <line x1="0" y1="32" x2="365" y2="32" stroke="#223326" stroke-width="1" />
    <line x1="0" y1="64" x2="365" y2="64" stroke="#223326" stroke-width="1" />
    <line x1="0" y1="96" x2="365" y2="96" stroke="#223326" stroke-width="1" />
    <line x1="180" y1="32" x2="180" y2="130" stroke="#223326" stroke-width="1" />

    <text x="12" y="22" fill="#c8ff00" font-size="11" font-weight="bold" letter-spacing="2">HEAV3NS // FABRICATION BENCH SCHEMATIC</text>
    
    <text x="12" y="48" fill="#889085" font-size="8">ORIGIN COORDINATES:</text>
    <text x="12" y="58" fill="#f4f3ec" font-size="9" font-weight="bold">40°45&apos;24&quot;N 111°53&apos;50&quot;W</text>

    <text x="192" y="48" fill="#889085" font-size="8">FACILITY CLASSIFICATION:</text>
    <text x="192" y="58" fill="#ff3366" font-size="9" font-weight="bold">SLC 300 W WAREHOUSE</text>

    <text x="12" y="80" fill="#889085" font-size="8">DRAWING NUMBER:</text>
    <text x="12" y="90" fill="#c8ff00" font-size="9">H3-SLC-DWG-0007-REV-D</text>

    <text x="192" y="80" fill="#889085" font-size="8">TOLERANCE RATING:</text>
    <text x="192" y="90" fill="#f4f3ec" font-size="9">±0.005mm [HIGH ACCURACY]</text>

    <text x="12" y="114" fill="#889085" font-size="8">ATMOSPHERE:</text>
    <text x="12" y="124" fill="#7bf0ff" font-size="9">21.4°C • 14% RH DRY DESERT</text>

    <text x="192" y="114" fill="#889085" font-size="8">VALIDATION:</text>
    <text x="192" y="124" fill="#c8ff00" font-size="9">NO CONSENSUS REQUIRED</text>
  </g>

  <!-- Apparatus 01: 3-Axis CNC Vertical Mill Enclosure (Left) -->
  <g transform="translate(60, 80)">
    <!-- Machine Base Frame -->
    <rect x="0" y="0" width="340" height="400" fill="#0d130f" stroke="#334737" stroke-width="1.5" />
    <rect x="20" y="20" width="300" height="280" fill="#060907" stroke="rgba(200,255,0,0.3)" stroke-width="1" />
    
    <!-- Machine Enclosure Window -->
    <rect x="30" y="30" width="280" height="260" fill="none" stroke="#223326" stroke-width="0.5" stroke-dasharray="4 4" />
    
    <!-- T-Slot Mill Table -->
    <rect x="60" y="220" width="220" height="30" fill="#1b251f" stroke="#c8ff00" stroke-width="1" />
    <line x1="60" y1="230" x2="280" y2="230" stroke="#080b09" stroke-width="1.5" />
    <line x1="60" y1="240" x2="280" y2="240" stroke="#080b09" stroke-width="1.5" />

    <!-- Kurt Precision Vise -->
    <rect x="120" y="195" width="100" height="25" fill="#2a382d" stroke="#f4f3ec" stroke-width="1" />
    <!-- Clamped Billet (Raw 6061 Aluminum) -->
    <rect x="135" y="175" width="70" height="20" fill="#c0c9c2" stroke="#c8ff00" stroke-width="1.5" />
    <text x="140" y="188" fill="#080b09" font-size="7" font-weight="bold">6061-T6</text>

    <!-- Spindle & Carbide Endmill -->
    <rect x="160" y="70" width="20" height="60" fill="#394d3e" stroke="#c8ff00" stroke-width="1" />
    <polygon points="168,130 172,130 173,150 167,150" fill="#ff3366" />
    <!-- Toolpath Helix Trajectory -->
    <path d="M 170 150 Q 150 160 170 170 T 190 175" fill="none" stroke="#ff3366" stroke-width="1" stroke-dasharray="2 2" />

    <!-- Axis Readouts -->
    <text x="35" y="325" fill="#c8ff00" font-size="9" font-weight="bold">CNC APPARATUS // 3-AXIS MILL</text>
    <text x="35" y="342" fill="#889085" font-size="8">SPINDLE: 24,000 RPM • WATER COOLED</text>
    <text x="35" y="356" fill="#889085" font-size="8">X: +142.085mm  Y: -084.210mm  Z: -003.500mm</text>
    <text x="35" y="372" fill="#7bf0ff" font-size="8">FEED: 1,800 mm/min [ALUMINUM CARVING]</text>
  </g>

  <!-- Apparatus 02: Trinocular Inspection Microscope & Optical Bench (Center) -->
  <g transform="translate(440, 80)">
    <!-- Bench Platform -->
    <rect x="0" y="0" width="320" height="400" fill="#0d130f" stroke="#334737" stroke-width="1.5" />
    
    <!-- Microscope Stand & Heavy Base -->
    <rect x="40" y="240" width="240" height="40" fill="#1b251f" stroke="#c8ff00" stroke-width="1" />
    <line x1="160" y1="240" x2="160" y2="70" stroke="#f4f3ec" stroke-width="6" />

    <!-- Optical Head & Eyepieces -->
    <polygon points="120,70 200,70 180,120 140,120" fill="#2a382d" stroke="#c8ff00" stroke-width="1" />
    <line x1="135" y1="70" x2="115" y2="40" stroke="#f4f3ec" stroke-width="4" />
    <line x1="185" y1="70" x2="205" y2="40" stroke="#f4f3ec" stroke-width="4" />

    <!-- Fiber-Optic Ring Illuminator -->
    <circle cx="160" cy="150" r="22" fill="none" stroke="#7bf0ff" stroke-width="3" />
    <!-- Specimen Stage -->
    <rect x="100" y="210" width="120" height="15" fill="#394d3e" stroke="#f4f3ec" stroke-width="1" />
    <!-- Specimen: Micro-machined silicon stylus tip -->
    <polygon points="160,195 156,210 164,210" fill="#c8ff00" />

    <!-- Calibration Reticle Circle -->
    <circle cx="160" cy="180" r="50" fill="none" stroke="rgba(200,255,0,0.25)" stroke-width="0.75" stroke-dasharray="2 2" />
    <line x1="100" y1="180" x2="220" y2="180" stroke="rgba(200,255,0,0.4)" stroke-width="0.5" />
    <line x1="160" y1="120" x2="160" y2="240" stroke="rgba(200,255,0,0.4)" stroke-width="0.5" />

    <text x="25" y="325" fill="#7bf0ff" font-size="9" font-weight="bold">TRINOCULAR OPTICAL METROLOGY</text>
    <text x="25" y="342" fill="#889085" font-size="8">ZOOM RATIO: 1:8.5 (6.7x - 50x CONTINUOUS)</text>
    <text x="25" y="356" fill="#889085" font-size="8">SURFACE PROFILOMETRY: Ra = 0.12 μm</text>
    <text x="25" y="372" fill="#c8ff00" font-size="8">DEFECT DETECTION: ZERO MICRON CRACKS</text>
  </g>

  <!-- Apparatus 03: Nitrogen Dry Box & Vacuum Sealer (Right Top) -->
  <g transform="translate(800, 80)">
    <rect x="0" y="0" width="340" height="400" fill="#0d130f" stroke="#334737" stroke-width="1.5" />
    
    <!-- Sealed Glove Port Chamber -->
    <rect x="25" y="25" width="290" height="250" fill="#050806" stroke="#ff3366" stroke-width="1" />
    <circle cx="100" cy="150" r="38" fill="#1b251f" stroke="#f4f3ec" stroke-width="2" />
    <circle cx="210" cy="150" r="38" fill="#1b251f" stroke="#f4f3ec" stroke-width="2" />

    <!-- Nitrogen Tank Regulator -->
    <line x1="155" y1="25" x2="155" y2="0" stroke="#7bf0ff" stroke-width="2" />
    <circle cx="155" cy="45" r="12" fill="#1b251f" stroke="#7bf0ff" stroke-width="1.5" />

    <!-- Inside Chamber: Vacuum Sealed Foil Pouches (Object 0007) -->
    <rect x="110" y="195" width="90" height="50" fill="#2d3a31" stroke="#c8ff00" stroke-width="1" stroke-dasharray="3 1" />
    <text x="120" y="222" fill="#c8ff00" font-size="8" font-weight="bold">SPECIMEN 0007</text>
    <text x="120" y="234" fill="#a0b89e" font-size="7">VACUUM FOIL</text>

    <text x="25" y="325" fill="#ff3366" font-size="9" font-weight="bold">INERT NITROGEN DESICCATION</text>
    <text x="25" y="342" fill="#889085" font-size="8">PURITY: 99.999% N2 PURGE</text>
    <text x="25" y="356" fill="#889085" font-size="8">OXYGEN SENSOR: &lt; 0.5 PPM</text>
    <text x="25" y="372" fill="#ff3366" font-size="8">PURPOSE: FOIL PACKAGING ARTIFACTS</text>
  </g>

  <!-- Calibrated Scale Bar Bottom Left -->
  <g transform="translate(60, 560)">
    <line x1="0" y1="10" x2="300" y2="10" stroke="#f4f3ec" stroke-width="2" />
    <line x1="0" y1="0" x2="0" y2="20" stroke="#f4f3ec" stroke-width="2" />
    <line x1="75" y1="5" x2="75" y2="15" stroke="#f4f3ec" stroke-width="1" />
    <line x1="150" y1="2" x2="150" y2="18" stroke="#f4f3ec" stroke-width="1.5" />
    <line x1="225" y1="5" x2="225" y2="15" stroke="#f4f3ec" stroke-width="1" />
    <line x1="300" y1="0" x2="300" y2="20" stroke="#f4f3ec" stroke-width="2" />
    <text x="0" y="35" fill="#889085" font-size="8">0mm</text>
    <text x="135" y="35" fill="#889085" font-size="8">150mm</text>
    <text x="285" y="35" fill="#889085" font-size="8">300mm</text>
    <text x="0" y="55" fill="#c8ff00" font-size="9" font-weight="bold">METRIC BENCH SCALE (1:1 TRUE PROTOTYPE CAD)</text>
  </g>
</svg>`;

fs.writeFileSync(path.join(targetDir, 'workshop_schematic_bench.svg'), benchSvg);
console.log('✓ Generated workshop_schematic_bench.svg');

// -------------------------------------------------------------
// 4. joyzone_street_artifact.svg (1200 x 675)
// -------------------------------------------------------------
const joyzoneSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675" width="1200" height="675" style="background:#0e1013; font-family:'Courier New', monospace;">
  <defs>
    <linearGradient id="concreteGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#2a2e33" />
      <stop offset="50%" stop-color="#1b1e22" />
      <stop offset="100%" stop-color="#111316" />
    </linearGradient>
    <linearGradient id="hologramFoil" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ff3366" />
      <stop offset="25%" stop-color="#c8ff00" />
      <stop offset="50%" stop-color="#7bf0ff" />
      <stop offset="75%" stop-color="#9d4edd" />
      <stop offset="100%" stop-color="#ffffff" />
    </linearGradient>
  </defs>

  <rect width="1200" height="675" fill="#0d0f12" />

  <!-- Heavy Cast-Concrete Highway Barrier Texture & Utility Box Plate -->
  <g transform="translate(60, 50)">
    <!-- Industrial Enclosure Steel Panel -->
    <rect x="0" y="0" width="1080" height="575" fill="url(#concreteGrad)" stroke="#3a424d" stroke-width="2" rx="6" />
    <!-- Rivet Bolts around perimeter -->
    <g fill="#4e5866">
      <circle cx="20" cy="20" r="5" />
      <circle cx="540" cy="20" r="5" />
      <circle cx="1060" cy="20" r="5" />
      <circle cx="20" cy="287" r="5" />
      <circle cx="1060" cy="287" r="5" />
      <circle cx="20" cy="555" r="5" />
      <circle cx="540" cy="555" r="5" />
      <circle cx="1060" cy="555" r="5" />
    </g>

    <!-- Industrial High Voltage Stencil in Faint White -->
    <text x="60" y="80" fill="rgba(244,243,236,0.12)" font-size="28" font-weight="900" letter-spacing="4">UTAH POWER &amp; LIGHT // SUBSTATION 04</text>
    <text x="60" y="105" fill="rgba(244,243,236,0.08)" font-size="12">DANGER: 44,000 VOLTS 3-PHASE • AUTHORIZED PERSONNEL ONLY</text>

    <!-- Sticker 01: Giant Acid Lime Slap (VANDALIZE THE GRID) -->
    <g transform="translate(100, 150) rotate(-6)">
      <rect x="0" y="0" width="340" height="180" fill="#c8ff00" rx="3" filter="drop-shadow(4px 8px 12px rgba(0,0,0,0.8))" />
      <rect x="6" y="6" width="328" height="168" fill="none" stroke="#000000" stroke-width="3" />
      <text x="24" y="55" fill="#000000" font-size="34" font-weight="900" font-family="'Impact', sans-serif">VANDALIZE</text>
      <text x="24" y="95" fill="#000000" font-size="34" font-weight="900" font-family="'Impact', sans-serif">THE GRID.</text>
      <text x="24" y="130" fill="#000000" font-size="11" font-weight="bold">HEAV3NS // JOYZONING CORRIDOR SLC</text>
      <text x="24" y="148" fill="#000000" font-size="9">CARTESIAN RECTIFICATION PROTOCOL 01</text>
    </g>

    <!-- Sticker 02: Holographic Prism Foil Badge (Sigil Specimen) -->
    <g transform="translate(460, 110) rotate(8)">
      <rect x="0" y="0" width="240" height="240" fill="url(#hologramFoil)" rx="8" filter="drop-shadow(6px 12px 18px rgba(0,0,0,0.9))" />
      <circle cx="120" cy="120" r="95" fill="#080a0d" />
      <!-- Ancient Relic Sigil Geometric Overlay -->
      <polygon points="120,40 180,150 60,150" fill="none" stroke="url(#hologramFoil)" stroke-width="4" />
      <polygon points="120,200 60,90 180,90" fill="none" stroke="url(#hologramFoil)" stroke-width="4" />
      <circle cx="120" cy="120" r="30" fill="none" stroke="#c8ff00" stroke-width="3" />
      <circle cx="120" cy="120" r="8" fill="#ff3366" />
      <text x="55" y="224" fill="#ffffff" font-size="9" font-weight="bold" letter-spacing="2">HEAV3NS • RELIC 2026</text>
    </g>

    <!-- Sticker 03: Pink High-Impact Stencil (THE WORLD ARRIVED UNFINISHED) -->
    <g transform="translate(240, 340) rotate(3)">
      <rect x="0" y="0" width="460" height="150" fill="#ff3366" rx="2" filter="drop-shadow(4px 6px 14px rgba(0,0,0,0.8))" />
      <text x="25" y="45" fill="#ffffff" font-size="24" font-weight="900" letter-spacing="1">THE WORLD ARRIVED</text>
      <text x="25" y="78" fill="#ffffff" font-size="28" font-weight="900" letter-spacing="1">UNFINISHED.</text>
      <text x="25" y="118" fill="#000000" font-size="16" font-weight="bold" letter-spacing="3">GOOD. MAKE IT STRANGER.</text>
      <text x="25" y="136" fill="#ffffff" font-size="9">SLC 300 WEST // PERMISSION REVOKED</text>
    </g>

    <!-- Sticker 04: White Vinyl Barcode / Calibration Mark -->
    <g transform="translate(740, 260) rotate(-12)">
      <rect x="0" y="0" width="260" height="230" fill="#f4f3ec" rx="4" filter="drop-shadow(3px 5px 10px rgba(0,0,0,0.7))" />
      <rect x="12" y="12" width="236" height="206" fill="none" stroke="#12161c" stroke-width="1.5" />
      
      <!-- Barcode Lines -->
      <g fill="#12161c">
        <rect x="25" y="30" width="4" height="60" />
        <rect x="33" y="30" width="8" height="60" />
        <rect x="45" y="30" width="2" height="60" />
        <rect x="52" y="30" width="6" height="60" />
        <rect x="64" y="30" width="3" height="60" />
        <rect x="72" y="30" width="10" height="60" />
        <rect x="87" y="30" width="4" height="60" />
        <rect x="96" y="30" width="7" height="60" />
        <rect x="110" y="30" width="3" height="60" />
        <rect x="118" y="30" width="9" height="60" />
        <rect x="133" y="30" width="2" height="60" />
        <rect x="140" y="30" width="5" height="60" />
        <rect x="152" y="30" width="8" height="60" />
        <rect x="165" y="30" width="4" height="60" />
        <rect x="175" y="30" width="6" height="60" />
        <rect x="188" y="30" width="12" height="60" />
        <rect x="206" y="30" width="4" height="60" />
        <rect x="215" y="30" width="8" height="60" />
      </g>
      <text x="45" y="105" fill="#12161c" font-size="10" font-weight="bold">SERIAL: H3-JOYZONE-801</text>
      <text x="25" y="130" fill="#12161c" font-size="12" font-weight="900">TOUCH IT. CHANGE IT.</text>
      <text x="25" y="148" fill="#12161c" font-size="10">MAKE IT YOURS.</text>
      <text x="25" y="180" fill="#ff3366" font-size="9" font-weight="bold">NO PERMISSION REQUESTED</text>
      <text x="25" y="196" fill="#555555" font-size="8">VERIFIED SLC FIELD SPECIMEN</text>
    </g>
  </g>

  <!-- Top Metadata Bar -->
  <g transform="translate(60, 24)">
    <text x="0" y="16" fill="#c8ff00" font-size="11" font-weight="bold" letter-spacing="2">FIELD SPECIMEN // SLC URBAN INFRASTRUCTURE MODIFICATION</text>
    <text x="780" y="16" fill="#889085" font-size="9">HIGH UV DEGRADATION • ADHESIVE RESISTANCE: 7 YEARS</text>
  </g>
</svg>`;

fs.writeFileSync(path.join(targetDir, 'joyzone_street_artifact.svg'), joyzoneSvg);
console.log('✓ Generated joyzone_street_artifact.svg');

// -------------------------------------------------------------
// 5. aci_symbiosis_diagram.svg (1200 x 675)
// -------------------------------------------------------------
const aciSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675" width="1200" height="675" style="background:#09070c; font-family:'Courier New', monospace;">
  <defs>
    <radialGradient id="humanGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="rgba(255,51,102,0.25)" />
      <stop offset="100%" stop-color="transparent" />
    </radialGradient>
    <radialGradient id="machGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="rgba(200,255,0,0.25)" />
      <stop offset="100%" stop-color="transparent" />
    </radialGradient>
    <radialGradient id="worldGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="rgba(123,240,255,0.25)" />
      <stop offset="100%" stop-color="transparent" />
    </radialGradient>
  </defs>

  <rect width="1200" height="675" fill="#08070b" />

  <!-- Background Coordinate Web -->
  <g stroke="rgba(244,243,236,0.06)" stroke-width="0.75" fill="none">
    <circle cx="600" cy="340" r="100" />
    <circle cx="600" cy="340" r="220" />
    <circle cx="600" cy="340" r="340" />
    <line x1="600" y1="0" x2="600" y2="675" />
    <line x1="0" y1="340" x2="1200" y2="340" />
  </g>

  <!-- The Three Sovereign Pillars of ACI -->

  <!-- Pillar 01: THE HUMAN (Left) -->
  <g transform="translate(240, 240)">
    <circle cx="0" cy="0" r="140" fill="url(#humanGlow)" />
    <circle cx="0" cy="0" r="110" fill="#130910" stroke="#ff3366" stroke-width="2" />
    <circle cx="0" cy="0" r="100" fill="none" stroke="rgba(255,51,102,0.3)" stroke-width="1" stroke-dasharray="4 4" />
    
    <!-- Human Icon / Vector Core -->
    <circle cx="0" cy="-25" r="18" fill="none" stroke="#ff3366" stroke-width="2" />
    <path d="M -30 25 C -30 -2, 30 -2, 30 25" fill="none" stroke="#ff3366" stroke-width="2" />

    <text x="0" y="55" fill="#ffffff" font-size="14" font-weight="900" text-anchor="middle" letter-spacing="2">01 // HUMAN</text>
    <text x="0" y="75" fill="#ff3366" font-size="9" text-anchor="middle" font-weight="bold">SOVEREIGN INTENT</text>
    <text x="0" y="90" fill="#a09095" font-size="8" text-anchor="middle">TASTE • REFUSAL • DESIRE</text>
  </g>

  <!-- Pillar 02: THE MACHINE (Right) -->
  <g transform="translate(960, 240)">
    <circle cx="0" cy="0" r="140" fill="url(#machGlow)" />
    <circle cx="0" cy="0" r="110" fill="#0f1409" stroke="#c8ff00" stroke-width="2" />
    <circle cx="0" cy="0" r="100" fill="none" stroke="rgba(200,255,0,0.3)" stroke-width="1" stroke-dasharray="4 4" />

    <!-- Machine Latent Tensor Symbol -->
    <rect x="-24" y="-34" width="48" height="48" fill="none" stroke="#c8ff00" stroke-width="2" />
    <line x1="-12" y1="-34" x2="-12" y2="14" stroke="#c8ff00" stroke-width="1" />
    <line x1="12" y1="-34" x2="12" y2="14" stroke="#c8ff00" stroke-width="1" />
    <line x1="-24" y1="-10" x2="24" y2="-10" stroke="#c8ff00" stroke-width="1" />

    <text x="0" y="55" fill="#ffffff" font-size="14" font-weight="900" text-anchor="middle" letter-spacing="2">02 // MACHINE</text>
    <text x="0" y="75" fill="#c8ff00" font-size="9" text-anchor="middle" font-weight="bold">COMPUTATIONAL ENGINE</text>
    <text x="0" y="90" fill="#95a090" font-size="8" text-anchor="middle">VELOCITY • LATENT SPACE • RECURSION</text>
  </g>

  <!-- Pillar 03: THE WORLD / UTAH (Bottom Center) -->
  <g transform="translate(600, 480)">
    <circle cx="0" cy="0" r="140" fill="url(#worldGlow)" />
    <circle cx="0" cy="0" r="110" fill="#081014" stroke="#7bf0ff" stroke-width="2" />
    <circle cx="0" cy="0" r="100" fill="none" stroke="rgba(123,240,255,0.3)" stroke-width="1" stroke-dasharray="4 4" />

    <!-- Mountain / Salt Crust Polygon -->
    <polygon points="-30,15 0,-25 30,15" fill="none" stroke="#7bf0ff" stroke-width="2" />
    <line x1="-40" y1="15" x2="40" y2="15" stroke="#7bf0ff" stroke-width="2" />

    <text x="0" y="45" fill="#ffffff" font-size="14" font-weight="900" text-anchor="middle" letter-spacing="2">03 // WORLD</text>
    <text x="0" y="65" fill="#7bf0ff" font-size="9" text-anchor="middle" font-weight="bold">PHYSICAL SUBSTRATE</text>
    <text x="0" y="80" fill="#90a0a5" font-size="8" text-anchor="middle">UTAH HIGH DESERT • COLD SILICON</text>
  </g>

  <!-- Triad Vector Connections (High-Speed Synaptic Bus) -->
  <g stroke-width="3" fill="none">
    <!-- Human to Machine -->
    <path d="M 350 240 L 850 240" stroke="#c8ff00" stroke-dasharray="8 6" />
    <!-- Human to World -->
    <path d="M 320 320 L 515 425" stroke="#ff3366" stroke-dasharray="8 6" />
    <!-- Machine to World -->
    <path d="M 880 320 L 685 425" stroke="#7bf0ff" stroke-dasharray="8 6" />
  </g>

  <!-- Central Nexus (The Coupled Symbiosis Unit) -->
  <g transform="translate(600, 240)">
    <circle cx="0" cy="0" r="60" fill="#0d0e12" stroke="#ffffff" stroke-width="2" />
    <circle cx="0" cy="0" r="50" fill="none" stroke="#c8ff00" stroke-width="1.5" />
    <text x="0" y="-8" fill="#ffffff" font-size="16" font-weight="900" text-anchor="middle">ACI</text>
    <text x="0" y="10" fill="#c8ff00" font-size="8" font-weight="bold" text-anchor="middle">THE COUPLED UNIT</text>
    <text x="0" y="24" fill="#a0b0a5" font-size="7" text-anchor="middle">HUMAN × MACHINE × WORLD</text>
  </g>

  <!-- Top Title Strip -->
  <g transform="translate(60, 40)">
    <text x="0" y="18" fill="#ff3366" font-size="13" font-weight="bold" letter-spacing="3">ACI ARCHITECTURE // AUGMENTED CREATIVE INTELLIGENCE</text>
    <text x="0" y="36" fill="#889085" font-size="9">THE UNIT OF CREATION IS NOT THE MODEL IN ISOLATION, NOR THE UNASSISTED HUMAN.</text>
    <text x="0" y="50" fill="#889085" font-size="9">IT IS WHAT YOU BECOME TOGETHER INSIDE A REAL PHYSICAL GEOGRAPHY.</text>
  </g>

  <!-- Bottom Proof Axiom -->
  <g transform="translate(60, 620)">
    <rect x="0" y="0" width="1080" height="30" fill="#0e1014" stroke="rgba(244,243,236,0.15)" stroke-width="1" />
    <text x="20" y="19" fill="#c8ff00" font-size="9" font-weight="bold">AXIOM: AI IS NOT A SURROGATE CREATOR. AI IS A RADIANT INSTRUMENT WIELDED BY SOVEREIGN WILL.</text>
  </g>
</svg>`;

fs.writeFileSync(path.join(targetDir, 'aci_symbiosis_diagram.svg'), aciSvg);
console.log('✓ Generated aci_symbiosis_diagram.svg');

// -------------------------------------------------------------
// 6. planetary_transmission_map.svg (1200 x 675)
// -------------------------------------------------------------
const transSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675" width="1200" height="675" style="background:#050708; font-family:'Courier New', monospace;">
  <defs>
    <radialGradient id="globeGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0a1a15" />
      <stop offset="80%" stop-color="#060c09" />
      <stop offset="100%" stop-color="#040605" />
    </radialGradient>
  </defs>

  <rect width="1200" height="675" fill="#050708" />

  <!-- Polar Azimuthal Projection Globe Centered on Salt Lake City -->
  <g transform="translate(420, 340)">
    <!-- Outer Horizon Circle -->
    <circle cx="0" cy="0" r="280" fill="url(#globeGlow)" stroke="#1a3324" stroke-width="1.5" />
    <circle cx="0" cy="0" r="210" fill="none" stroke="rgba(200,255,0,0.15)" stroke-width="1" />
    <circle cx="0" cy="0" r="140" fill="none" stroke="rgba(200,255,0,0.2)" stroke-width="1" />
    <circle cx="0" cy="0" r="70" fill="none" stroke="rgba(200,255,0,0.3)" stroke-width="1" />

    <!-- Azimuthal Radial Spokes -->
    <g stroke="rgba(244,243,236,0.1)" stroke-width="0.75">
      <line x1="0" y1="-280" x2="0" y2="280" />
      <line x1="-280" y1="0" x2="280" y2="0" />
      <line x1="-198" y1="-198" x2="198" y2="198" />
      <line x1="-198" y1="198" x2="198" y2="-198" />
    </g>

    <!-- Continental Landmass Geometries (North America, Eurasia, Pacific Rim) -->
    <!-- North American continent contour surrounding center -->
    <path d="M -80 -180 C -20 -150, 100 -120, 140 -40 C 180 40, 150 140, 80 200 C 20 250, -40 220, -70 160 C -100 100, -120 40, -140 -40 C -150 -120, -120 -170, -80 -180 Z" fill="none" stroke="rgba(200,255,0,0.4)" stroke-width="1.2" />

    <!-- Great Circle Transmission Beams Radiating From SLC Center (0,0) -->
    <!-- Beam to Tokyo -->
    <path d="M 0 0 Q -140 -120 -230 -60" fill="none" stroke="#7bf0ff" stroke-width="2" stroke-dasharray="6 3" />
    <circle cx="-230" cy="-60" r="4" fill="#7bf0ff" />
    <text x="-275" y="-72" fill="#7bf0ff" font-size="9" font-weight="bold">TOKYO // 8,820km</text>

    <!-- Beam to London -->
    <path d="M 0 0 Q 80 -160 210 -140" fill="none" stroke="#c8ff00" stroke-width="2" stroke-dasharray="6 3" />
    <circle cx="210" cy="-140" r="4" fill="#c8ff00" />
    <text x="220" y="-145" fill="#c8ff00" font-size="9" font-weight="bold">LONDON // 7,720km</text>

    <!-- Beam to Berlin -->
    <path d="M 0 0 Q 120 -140 240 -100" fill="none" stroke="#c8ff00" stroke-width="1.5" stroke-dasharray="6 3" />
    <circle cx="240" cy="-100" r="3" fill="#c8ff00" />
    <text x="250" y="-95" fill="#a0b89e" font-size="8">BERLIN // 8,310km</text>

    <!-- Beam to São Paulo -->
    <path d="M 0 0 Q 90 120 180 240" fill="none" stroke="#ff3366" stroke-width="2" stroke-dasharray="6 3" />
    <circle cx="180" cy="240" r="4" fill="#ff3366" />
    <text x="190" y="250" fill="#ff3366" font-size="9" font-weight="bold">SÃO PAULO // 9,640km</text>

    <!-- Origin: Salt Lake City Center Pulse -->
    <circle cx="0" cy="0" r="14" fill="none" stroke="#ff3366" stroke-width="2" />
    <circle cx="0" cy="0" r="5" fill="#c8ff00" />
    <line x1="0" y1="0" x2="35" y2="-35" stroke="#c8ff00" stroke-width="1.5" />
    <rect x="35" y="-55" width="160" height="24" fill="#080c09" stroke="#c8ff00" stroke-width="1" />
    <text x="42" y="-40" fill="#c8ff00" font-size="9" font-weight="bold">SLC GROUND STATION</text>
    <text x="42" y="-30" fill="#f4f3ec" font-size="8">40°45&apos;N 111°53&apos;W</text>
  </g>

  <!-- Right Side: Radio Spectrum Waterfall & Transmit Telemetry (Right) -->
  <g transform="translate(800, 60)">
    <rect x="0" y="0" width="360" height="550" fill="#090d0b" stroke="#1d2e23" stroke-width="1.5" />
    
    <!-- Title -->
    <rect x="0" y="0" width="360" height="32" fill="#132018" />
    <text x="14" y="21" fill="#c8ff00" font-size="10" font-weight="bold" letter-spacing="2">RADIO TELEMETRY // IONOSPHERIC PROPAGATION</text>

    <!-- Spectrum Waterfall Lines -->
    <g transform="translate(20, 50)">
      <text x="0" y="14" fill="#889085" font-size="8">CARRIER FREQUENCY WATERFALL [14.074 MHz FT8 / USB]</text>
      <!-- Simulated waterfall signal tracks -->
      <rect x="0" y="25" width="320" height="200" fill="#050806" stroke="rgba(200,255,0,0.3)" stroke-width="1" />
      <g stroke-linecap="round">
        <line x1="40" y1="35" x2="40" y2="215" stroke="rgba(200,255,0,0.4)" stroke-width="3" />
        <line x1="85" y1="50" x2="85" y2="190" stroke="rgba(123,240,255,0.6)" stroke-width="2" />
        <line x1="160" y1="30" x2="160" y2="220" stroke="#ff3366" stroke-width="4" />
        <line x1="220" y1="70" x2="220" y2="210" stroke="rgba(200,255,0,0.8)" stroke-width="2" />
        <line x1="270" y1="40" x2="270" y2="180" stroke="rgba(255,255,255,0.5)" stroke-width="1.5" />
      </g>
      <!-- Noise raster dots in waterfall -->
      <g fill="rgba(200,255,0,0.15)">
        <circle cx="30" cy="80" r="1" /><circle cx="70" cy="110" r="1.5" /><circle cx="110" cy="60" r="1" /><circle cx="190" cy="140" r="1" />
        <circle cx="250" cy="100" r="1" /><circle cx="290" cy="160" r="1.5" />
      </g>
      <text x="145" y="240" fill="#ff3366" font-size="8" font-weight="bold">HEAV3NS PRIMARY BEACON</text>
    </g>

    <!-- Transmit Metrics Dossier -->
    <g transform="translate(20, 310)">
      <rect x="0" y="0" width="320" height="210" fill="#060807" stroke="rgba(244,243,236,0.15)" stroke-width="1" />
      
      <text x="14" y="25" fill="#889085" font-size="8">TRANSMISSION DOCTRINE:</text>
      <text x="14" y="42" fill="#f4f3ec" font-size="11" font-weight="bold">BUILT HERE. NOT BOUND HERE.</text>

      <text x="14" y="70" fill="#889085" font-size="8">PROPAGATION MODE:</text>
      <text x="14" y="84" fill="#c8ff00" font-size="9">IONOSPHERIC F2-LAYER SKIP (320km APOGEE)</text>

      <text x="14" y="110" fill="#889085" font-size="8">RF OUTPUT POWER:</text>
      <text x="14" y="124" fill="#7bf0ff" font-size="9">100W CONTINUOUS HORIZONTAL POLARIZATION</text>

      <text x="14" y="150" fill="#889085" font-size="8">DESTINATION:</text>
      <text x="14" y="166" fill="#ff3366" font-size="10" font-weight="bold">PLANETARY ESCAPE // EVERYWHERE</text>

      <text x="14" y="195" fill="#a0b0a5" font-size="8">THE TRANSMISSION NEVER CEASES.</text>
    </g>
  </g>

  <!-- Left Header -->
  <g transform="translate(40, 40)">
    <text x="0" y="18" fill="#c8ff00" font-size="13" font-weight="bold" letter-spacing="3">GLOBAL TRANSMISSION APPARATUS // PLANETARY REACH</text>
    <text x="0" y="36" fill="#889085" font-size="9">GREAT BASIN HIGH-ELEVATION RF PROJECTION • 360° AZIMUTHAL COVERAGE</text>
  </g>
</svg>`;

fs.writeFileSync(path.join(targetDir, 'planetary_transmission_map.svg'), transSvg);
console.log('✓ Generated planetary_transmission_map.svg');

console.log('All 6 standalone SVG image assets generated successfully in public/images/');
