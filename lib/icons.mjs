// Hand-drawn flat SVG icons, one per story. Each function returns the inner
// markup of an SVG with viewBox "0 0 160 120"; the composition wraps it. The
// style is deliberately simple: bold flat shapes, a dark base and one accent
// colour, so each symbol stays readable when the whole image is shrunk.

// ---- small shared helpers -------------------------------------------------

// A scatter of star dots for the space panel.
function stars(points) {
  return points
    .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#dfeaff"/>`)
    .join('');
}

// ---- icons ----------------------------------------------------------------

// Hormuz: an oil tanker ablaze beside a spiked naval mine on the water.
export function tanker(p, accent) {
  return `
    <rect x="0" y="86" width="160" height="34" fill="${p.water}"/>
    <path d="M4 94 q10 -6 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t16 0" fill="none" stroke="#2c5886" stroke-width="3" stroke-linecap="round"/>
    <!-- hull -->
    <path d="M26 86 L150 86 L138 104 L40 104 Z" fill="${p.night}"/>
    <rect x="30" y="72" width="78" height="16" fill="#20405f"/>
    <!-- bridge -->
    <rect x="112" y="58" width="22" height="30" fill="#2b4f72"/>
    <rect x="116" y="62" width="4" height="6" fill="#bcd2ea"/>
    <rect x="124" y="62" width="4" height="6" fill="#bcd2ea"/>
    <!-- flame -->
    <path d="M62 72 q-10 -18 2 -34 q4 12 12 14 q10 -6 6 -20 q16 14 10 36 q-4 14 -18 14 q-10 0 -12 -10 z" fill="${accent}"/>
    <path d="M66 68 q-4 -10 4 -18 q1 8 7 9 q4 -4 2 -11 q8 8 5 20 q-3 8 -12 8 q-6 0 -6 -8 z" fill="${p.gold}"/>
    <!-- naval mine -->
    <g>
      ${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
        const r = (a * Math.PI) / 180;
        const x1 = 26 + Math.cos(r) * 12;
        const y1 = 90 + Math.sin(r) * 12;
        const x2 = 26 + Math.cos(r) * 19;
        const y2 = 90 + Math.sin(r) * 19;
        return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#102033" stroke-width="3" stroke-linecap="round"/>`;
      }).join('')}
      <circle cx="26" cy="90" r="12" fill="#0c1a2b" stroke="#35557a" stroke-width="2"/>
    </g>`;
}

// Riyadh: a cruise missile intercepted above an office tower.
export function intercept(p, accent) {
  const windows = [];
  for (let r = 0; r < 6; r++) {
    for (let c = 0; c < 3; c++) {
      windows.push(`<rect x="${104 + c * 13}" y="${44 + r * 11}" width="7" height="6" fill="#9fc0e6"/>`);
    }
  }
  return `
    <!-- tower -->
    <rect x="98" y="34" width="50" height="86" fill="#20405f"/>
    <rect x="98" y="34" width="50" height="8" fill="#2b5579"/>
    ${windows.join('')}
    <!-- defence arc -->
    <path d="M14 96 A70 70 0 0 1 96 30" fill="none" stroke="${p.sky}" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="round" opacity="0.8"/>
    <!-- missile streaking in -->
    <g transform="rotate(32 60 44)">
      <rect x="30" y="40" width="40" height="9" rx="4" fill="#d7e3f0"/>
      <path d="M70 40 L82 44.5 L70 49 Z" fill="${accent}"/>
      <path d="M30 40 L22 36 L30 44 Z" fill="#8fa8c4"/>
      <path d="M30 49 L22 53 L30 45 Z" fill="#8fa8c4"/>
    </g>
    <!-- interception burst -->
    <g transform="translate(70 40)">
      ${[0, 40, 80, 120, 160, 200, 240, 280, 320].map((a) => {
        const r = (a * Math.PI) / 180;
        const x = Math.cos(r) * 20;
        const y = Math.sin(r) * 20;
        return `<line x1="0" y1="0" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${accent}" stroke-width="3" stroke-linecap="round"/>`;
      }).join('')}
      <circle cx="0" cy="0" r="9" fill="${p.gold}"/>
    </g>`;
}

// US + new Syrian flags raised side by side.
export function flags(p, accent) {
  return `
    <!-- poles -->
    <rect x="34" y="18" width="4" height="96" rx="2" fill="#86a0bd"/>
    <rect x="118" y="18" width="4" height="96" rx="2" fill="#86a0bd"/>
    <circle cx="36" cy="18" r="4" fill="${p.gold}"/>
    <circle cx="120" cy="18" r="4" fill="${p.gold}"/>
    <!-- US flag -->
    <g>
      <rect x="38" y="22" width="60" height="38" fill="#f5f2ea"/>
      ${[0, 1, 2, 3].map((i) => `<rect x="38" y="${22 + i * 10.86}" width="60" height="5.4" fill="${p.ember}"/>`).join('')}
      <rect x="38" y="22" width="26" height="21" fill="#2b4f8e"/>
      ${[[44, 28], [54, 28], [44, 36], [54, 36], [49, 32]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.4" fill="#f5f2ea"/>`).join('')}
    </g>
    <!-- new Syria flag: green / white / black with three red stars -->
    <g>
      <rect x="122" y="22" width="60" height="12.7" fill="#2a7d4f"/>
      <rect x="122" y="34.7" width="60" height="12.7" fill="#f5f2ea"/>
      <rect x="122" y="47.3" width="60" height="12.7" fill="#121212"/>
      ${[140, 152, 164].map((x) => `<path d="M${x} 37 l1.6 4.2 4.4 .2 -3.4 2.9 1.2 4.3 -3.8 -2.5 -3.8 2.5 1.2 -4.3 -3.4 -2.9 4.4 -.2 z" fill="${p.ember}"/>`).join('')}
    </g>`;
}

// Ukraine: a flag with a warning sign and ripples spreading outward.
export function spread(p, accent) {
  return `
    ${[26, 40, 54].map((r, i) => `<circle cx="80" cy="60" r="${r}" fill="none" stroke="${accent}" stroke-width="2.5" opacity="${0.8 - i * 0.22}"/>`).join('')}
    <!-- Ukraine flag tile -->
    <rect x="58" y="40" width="44" height="40" rx="3" fill="#2b7fd4"/>
    <rect x="58" y="60" width="44" height="20" rx="0" fill="${p.gold}"/>
    <rect x="58" y="40" width="44" height="40" rx="3" fill="none" stroke="#0a1626" stroke-width="2"/>
    <!-- warning triangle -->
    <g transform="translate(80 58)">
      <path d="M0 -17 L17 13 L-17 13 Z" fill="${accent}" stroke="#0a1626" stroke-width="2.5" stroke-linejoin="round"/>
      <rect x="-2.3" y="-8" width="4.6" height="12" rx="2" fill="#0a1626"/>
      <circle cx="0" cy="9" r="2.6" fill="#0a1626"/>
    </g>
    <!-- arrows outward -->
    ${[[138, 30], [138, 90], [22, 30], [22, 90]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="${accent}" opacity="0.85"/>`).join('')}`;
}

// Gaza: a storm cloud over flooded tents.
export function storm(p, accent) {
  return `
    <!-- flood water -->
    <rect x="0" y="96" width="160" height="24" fill="${p.water}"/>
    <!-- tents -->
    <path d="M40 96 L62 60 L84 96 Z" fill="#cdbfa6"/>
    <path d="M62 60 L62 96" stroke="#9c8e75" stroke-width="2"/>
    <path d="M88 96 L108 66 L128 96 Z" fill="#b7a98f"/>
    <path d="M108 66 L108 96" stroke="#8d8068" stroke-width="2"/>
    <!-- cloud -->
    <g>
      <ellipse cx="70" cy="30" rx="30" ry="16" fill="#3a5675"/>
      <ellipse cx="98" cy="34" rx="22" ry="14" fill="#3a5675"/>
      <ellipse cx="50" cy="38" rx="20" ry="12" fill="#2e475f"/>
      <rect x="48" y="36" width="64" height="10" fill="#2e475f"/>
    </g>
    <!-- lightning -->
    <path d="M78 44 L68 64 L76 64 L66 82 L86 58 L78 58 L86 44 Z" fill="${p.gold}"/>
    <!-- rain -->
    ${[46, 58, 118, 130, 142].map((x, i) => `<line x1="${x}" y1="${50 + (i % 2) * 6}" x2="${x - 6}" y2="${64 + (i % 2) * 6}" stroke="${accent}" stroke-width="2.5" stroke-linecap="round"/>`).join('')}`;
}

// Senegal: an overloaded pirogue on heavy swell.
export function boat(p, accent) {
  return `
    <rect x="0" y="70" width="160" height="50" fill="${p.water}"/>
    <!-- swell -->
    <path d="M0 78 q20 -16 40 0 t40 0 t40 0 t40 0" fill="none" stroke="#2c5886" stroke-width="4" stroke-linecap="round"/>
    <path d="M0 96 q20 -14 40 0 t40 0 t40 0 t40 0" fill="none" stroke="#244a73" stroke-width="4" stroke-linecap="round"/>
    <!-- pirogue -->
    <g transform="rotate(-6 80 66)">
      <path d="M34 60 L126 60 L116 78 L44 78 Z" fill="${p.night}"/>
      <rect x="34" y="56" width="92" height="6" fill="${accent}"/>
      <!-- people as dots -->
      ${[46, 56, 66, 76, 86, 96, 106, 116].map((x, i) => `<circle cx="${x}" cy="${52 - (i % 2) * 3}" r="4" fill="#e7d8bf"/>`).join('')}
    </g>`;
}

// Nvidia: a microchip labelled AI, pins on four sides.
export function chip(p, accent) {
  const pins = [];
  for (let i = 0; i < 5; i++) {
    const x = 56 + i * 12;
    pins.push(`<rect x="${x}" y="30" width="6" height="12" fill="#8fa8c4"/>`);
    pins.push(`<rect x="${x}" y="78" width="6" height="12" fill="#8fa8c4"/>`);
  }
  for (let i = 0; i < 4; i++) {
    const y = 48 + i * 11;
    pins.push(`<rect x="42" y="${y}" width="12" height="6" fill="#8fa8c4"/>`);
    pins.push(`<rect x="106" y="${y}" width="12" height="6" fill="#8fa8c4"/>`);
  }
  return `
    ${pins.join('')}
    <rect x="52" y="40" width="56" height="40" rx="6" fill="${p.night}" stroke="${accent}" stroke-width="3"/>
    <rect x="62" y="50" width="36" height="20" rx="3" fill="#13283f"/>
    <text x="80" y="65" text-anchor="middle" font-family="Arial, sans-serif" font-weight="800" font-size="15" fill="${accent}">AI</text>`;
}

// Japan: an island over rare-earth crystals with a counterstrike arrow.
export function island(p, accent) {
  return `
    <rect x="0" y="66" width="160" height="54" fill="${p.water}"/>
    <path d="M0 70 q20 -8 40 0 t40 0 t40 0 t40 0" fill="none" stroke="#2c5886" stroke-width="3" stroke-linecap="round"/>
    <!-- island -->
    <path d="M44 66 q8 -22 36 -22 q28 0 36 22 Z" fill="#2a7d4f"/>
    <path d="M70 48 q10 -6 20 0" fill="none" stroke="#1d5c38" stroke-width="2"/>
    <!-- rare-earth crystals below -->
    ${[[58, 92], [72, 100], [86, 94], [100, 100]].map(([x, y]) => `<path d="M${x} ${y} l6 -16 6 16 z" fill="${p.gold}" opacity="0.9"/>`).join('')}
    <!-- counterstrike missile arrow -->
    <g transform="translate(118 40) rotate(-38)">
      <rect x="0" y="-4" width="30" height="8" rx="3" fill="#d7e3f0"/>
      <path d="M30 -4 L40 0 L30 4 Z" fill="${accent}"/>
      <path d="M0 -4 L-8 -8 L0 0 Z" fill="#8fa8c4"/>
      <path d="M0 4 L-8 8 L0 0 Z" fill="#8fa8c4"/>
    </g>`;
}

// ESA Gaia: a spiral galaxy of stars with a small survey satellite.
export function galaxy(p, accent) {
  const arms = [];
  for (let a = 0; a < 3; a++) {
    for (let t = 0; t < 14; t++) {
      const ang = (a * 120 + t * 20) * (Math.PI / 180);
      const rad = 4 + t * 2.6;
      const x = 74 + Math.cos(ang) * rad;
      const y = 58 + Math.sin(ang) * rad * 0.74;
      const r = 1.1 + (14 - t) * 0.12;
      arms.push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="#cfe0ff" opacity="${(0.4 + t * 0.04).toFixed(2)}"/>`);
    }
  }
  return `
    ${stars([[18, 24, 1.4], [40, 96, 1.2], [126, 30, 1.3], [20, 70, 1], [140, 86, 1.4], [108, 100, 1]])}
    ${arms.join('')}
    <circle cx="74" cy="58" r="8" fill="${p.gold}"/>
    <circle cx="74" cy="58" r="14" fill="none" stroke="${accent}" stroke-width="1.5" opacity="0.5"/>
    <!-- satellite -->
    <g transform="translate(128 86)">
      <rect x="-5" y="-6" width="10" height="12" rx="2" fill="#cdd9ea"/>
      <rect x="-16" y="-4" width="9" height="8" fill="${p.sky}"/>
      <rect x="7" y="-4" width="9" height="8" fill="${p.sky}"/>
    </g>`;
}

export const icons = { tanker, intercept, flags, spread, storm, boat, chip, island, galaxy };
