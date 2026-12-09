import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

// ============================================================================
// Profile configuration — edit these values and run `node scripts/build-banners.mjs`
// ============================================================================
const CONFIG = {
  imageFile: 'megumin_vector_redrawing_by_arsenyzvonar_dbepnfg-pre.png',
  title: 'Shyrokow',
  subtitle: 'PhD in chem eng · rust · typescript · vibecoding',
  terminalLines: [
    { text: '$ cast explosion --profile=shyrokow', accent: true },
    { text: '> PhD in chemical engineering' },
    { text: '> stack: rust / ts / tauri / react' },
    { text: '> github: Shyrokow' },
  ],
  pills: [
    { label: 'Field', value: 'Chem Eng PhD', variant: 'primary' },
    { label: 'Mode', value: 'Vibecoding', variant: 'secondary' },
  ],
  tagline: 'building fast engineering tools & full-stack apps',
  chips: [
    { label: 'Rust', dot: '#DEA584' },
    { label: 'TypeScript', dot: '#3178C6' },
    { label: 'Tauri v2', dot: '#FFC131' },
    { label: 'React', dot: '#61DAFB' },
    { label: 'Node.js', dot: '#68A063' },
    { label: 'Fastify', dot: '#E84A4A' },
    { label: 'PostgreSQL', dot: '#4F8CC9' },
    { label: 'Redis', dot: '#DC382D' },
  ],
};

const THEMES = {
  dark: {
    bgStart: '#0E0B12',
    bgMid: '#15101B',
    bgEnd: '#1E1117',
    cardBorder: '#2C202E',
    gridStroke: '#FFFFFF',
    gridOpacity: '0.035',
    glowPrimary: '#E03E3E',
    glowSecondary: '#F4B248',
    glowPrimaryOpacity: '0.24',
    glowSecondaryOpacity: '0.16',
    titleColor: '#FAF7F5',
    titleDot: '#E84A4A',
    subtitleColor: '#BEB4BC',
    dividerStart: '#E84A4A',
    dividerMid: '#F4B248',
    panelBg: '#16111C',
    panelOpacity: '0.82',
    panelBorder: '#322333',
    termAccent: '#FF6B5B',
    termText: '#E9E2E8',
    cursorColor: '#F4B248',
    pillBg: '#1A1421',
    pillBorder: '#312333',
    pillLabelColor: '#A99CA7',
    pillPrimaryBg: '#2B151B',
    pillPrimaryText: '#FF7A70',
    pillSecondaryBg: '#2A2014',
    pillSecondaryText: '#F6C05B',
    taglineColor: '#B8ACB6',
    chipBg: '#18121F',
    chipBorder: '#2F2232',
    chipText: '#ECE6EB',
    emberPrimary: '#FF5B4D',
    emberSecondary: '#F7C259',
    characterOpacity: '0.94',
    fadeColor: '#130F18',
  },
  light: {
    bgStart: '#FBF7F2',
    bgMid: '#F5ECE4',
    bgEnd: '#EFE1D6',
    cardBorder: '#E2D2C5',
    gridStroke: '#3A2328',
    gridOpacity: '0.04',
    glowPrimary: '#E04646',
    glowSecondary: '#F4A933',
    glowPrimaryOpacity: '0.16',
    glowSecondaryOpacity: '0.14',
    titleColor: '#1A1216',
    titleDot: '#C93030',
    subtitleColor: '#5B4B52',
    dividerStart: '#C93030',
    dividerMid: '#D48A1E',
    panelBg: '#FFFFFF',
    panelOpacity: '0.84',
    panelBorder: '#E3D4C8',
    termAccent: '#C42E2E',
    termText: '#2A2025',
    cursorColor: '#D48A1E',
    pillBg: '#FFFFFF',
    pillBorder: '#E3D4C8',
    pillLabelColor: '#6B5A61',
    pillPrimaryBg: '#FBEAEA',
    pillPrimaryText: '#B52626',
    pillSecondaryBg: '#FDF3DF',
    pillSecondaryText: '#A8670C',
    taglineColor: '#5C4D54',
    chipBg: '#FFFFFF',
    chipBorder: '#E2D2C6',
    chipText: '#241B20',
    emberPrimary: '#D93B3B',
    emberSecondary: '#E09222',
    characterOpacity: '0.96',
    fadeColor: '#F5ECE4',
  },
};

function escapeXml(str) {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

function measureMonoWidth(text, charWidth = 9.6) {
  return Math.round(text.length * charWidth);
}

function measureSansWidth(text, charWidth = 8.4) {
  return Math.round(text.length * charWidth);
}

function buildTerminalSection(lines, theme) {
  const startY = 228;
  const lineHeight = 32;
  const textX = 98;
  const charWidth = 9.55;

  const clipDefs = [];
  const lineElements = [];
  const cursorElements = [];
  const keyframes = [];

  lines.forEach((line, idx) => {
    const y = startY + idx * lineHeight;
    const delay = (0.5 + idx * 0.95).toFixed(2);
    const duration = '0.85';
    const chars = line.text.length;
    const widthPx = Math.ceil(chars * charWidth);
    const endX = textX + widthPx + 4;
    const isLast = idx === lines.length - 1;
    const color = line.accent ? theme.termAccent : theme.termText;

    clipDefs.push(`
      <clipPath id="termClip${idx}">
        <rect class="term-clip-${idx}" x="${textX}" y="${y - 20}" width="${widthPx + 10}" height="28" />
      </clipPath>`);

    lineElements.push(`
      <g clip-path="url(#termClip${idx})">
        <text x="${textX}" y="${y}" fill="${color}" font-family="'JetBrains Mono', 'Cascadia Code', 'Fira Code', Consolas, monospace" font-size="15.8" font-weight="${line.accent ? '600' : '500'}">${escapeXml(line.text)}</text>
      </g>`);

    keyframes.push(`
      .term-clip-${idx} {
        transform-origin: ${textX}px 0px;
        transform: scaleX(0);
        animation: typeScaleX ${duration}s steps(${chars}, end) ${delay}s both;
      }`);

    if (!isLast) {
      keyframes.push(`
        .cursor-${idx} {
          opacity: 0;
          animation:
            cursorMove${idx} ${duration}s steps(${chars}, end) ${delay}s both,
            cursorShowHide ${duration}s linear ${delay}s both;
        }
        @keyframes cursorMove${idx} {
          from { transform: translateX(0px); }
          to   { transform: translateX(${widthPx + 4}px); }
        }`);
      cursorElements.push(
        `<rect class="cursor-${idx}" x="${textX}" y="${y - 14}" width="8" height="17" rx="1.5" fill="${theme.cursorColor}" />`
      );
    } else {
      const blinkStart = (parseFloat(delay) + parseFloat(duration)).toFixed(2);
      keyframes.push(`
        .cursor-last-typing {
          opacity: 0;
          animation:
            cursorMove${idx} ${duration}s steps(${chars}, end) ${delay}s both,
            cursorShowHide ${duration}s linear ${delay}s both;
        }
        @keyframes cursorMove${idx} {
          from { transform: translateX(0px); }
          to   { transform: translateX(${widthPx + 4}px); }
        }
        .cursor-last-blink {
          opacity: 0;
          animation: cursorBlink 0.9s steps(1, end) ${blinkStart}s infinite;
        }`);
      cursorElements.push(
        `<rect class="cursor-last-typing" x="${textX}" y="${y - 14}" width="8" height="17" rx="1.5" fill="${theme.cursorColor}" />`
      );
      cursorElements.push(
        `<rect class="cursor-last-blink" x="${endX}" y="${y - 14}" width="8" height="17" rx="1.5" fill="${theme.cursorColor}" />`
      );
    }
  });

  return {
    defs: clipDefs.join('\n'),
    svg: `
    <g class="fade-in delay-3">
      <rect x="76" y="188" width="468" height="172" rx="12" fill="${theme.panelBg}" fill-opacity="${theme.panelOpacity}" stroke="${theme.panelBorder}" stroke-width="1.2" />
      <circle cx="516" cy="206" r="3.5" fill="${theme.dividerStart}" fill-opacity="0.85" />
      <circle cx="502" cy="206" r="3.5" fill="${theme.dividerMid}" fill-opacity="0.85" />
      <circle cx="488" cy="206" r="3.5" fill="${theme.subtitleColor}" fill-opacity="0.35" />
      ${lineElements.join('\n')}
      ${cursorElements.join('\n')}
    </g>`,
    css: keyframes.join('\n'),
  };
}

function buildPillsSection(pills, theme) {
  let cursorX = 76;
  const y = 388;
  const height = 36;
  const parts = [];

  pills.forEach((pill, idx) => {
    const labelW = measureSansWidth(pill.label, 8.2) + 26;
    const valueW = measureSansWidth(pill.value, 8.4) + 28;
    const totalW = labelW + valueW;
    const isPrimary = pill.variant === 'primary';
    const valBg = isPrimary ? theme.pillPrimaryBg : theme.pillSecondaryBg;
    const valText = isPrimary ? theme.pillPrimaryText : theme.pillSecondaryText;

    parts.push(`
    <g class="fade-in delay-${idx === 0 ? '4' : '5'}">
      <clipPath id="pillClip${idx}">
        <rect x="${cursorX}" y="${y}" width="${totalW}" height="${height}" rx="9" />
      </clipPath>
      <g clip-path="url(#pillClip${idx})">
        <rect x="${cursorX}" y="${y}" width="${labelW}" height="${height}" fill="${theme.pillBg}" />
        <rect x="${cursorX + labelW}" y="${y}" width="${valueW}" height="${height}" fill="${valBg}" />
      </g>
      <rect x="${cursorX}" y="${y}" width="${totalW}" height="${height}" rx="9" fill="none" stroke="${theme.pillBorder}" stroke-width="1.1" />
      <line x1="${cursorX + labelW}" y1="${y}" x2="${cursorX + labelW}" y2="${y + height}" stroke="${theme.pillBorder}" stroke-width="1" />
      <text x="${cursorX + labelW / 2}" y="${y + 23}" text-anchor="middle" fill="${theme.pillLabelColor}" font-family="Inter, 'Segoe UI', -apple-system, sans-serif" font-size="13.5" font-weight="600">${escapeXml(pill.label)}</text>
      <text x="${cursorX + labelW + valueW / 2}" y="${y + 23}" text-anchor="middle" fill="${valText}" font-family="Inter, 'Segoe UI', -apple-system, sans-serif" font-size="13.5" font-weight="700">${escapeXml(pill.value)}</text>
    </g>`);

    cursorX += totalW + 14;
  });

  return parts.join('\n');
}

function buildChipsSection(chips, theme) {
  let cursorX = 76;
  let row = 0;
  const startY = 496;
  const height = 34;
  const gap = 10;
  const maxRight = 500;
  const parts = [];

  chips.forEach((chip) => {
    const width = measureSansWidth(chip.label, 8.1) + 34;
    if (cursorX + width > maxRight && cursorX > 76) {
      row += 1;
      cursorX = 76;
    }
    const chipY = startY + row * 44;

    parts.push(`
    <g>
      <rect x="${cursorX}" y="${chipY}" width="${width}" height="${height}" rx="9" fill="${theme.chipBg}" stroke="${theme.chipBorder}" stroke-width="1.1" />
      <circle cx="${cursorX + 14}" cy="${chipY + height / 2}" r="3.6" fill="${chip.dot}" />
      <text x="${cursorX + 25}" y="${chipY + 21.5}" fill="${theme.chipText}" font-family="Inter, 'Segoe UI', -apple-system, sans-serif" font-size="13.2" font-weight="600">${escapeXml(chip.label)}</text>
    </g>`);

    cursorX += width + gap;
  });

  return `<g class="fade-in delay-7">${parts.join('\n')}</g>`;
}

function buildEmbers(theme) {
  const embers = [
    { cx: 615, cy: 560, r: 2.6, color: theme.emberPrimary, dur: '7.5s', delay: '0s' },
    { cx: 685, cy: 590, r: 1.9, color: theme.emberSecondary, dur: '6.4s', delay: '-2.1s' },
    { cx: 745, cy: 520, r: 2.2, color: theme.emberPrimary, dur: '8.2s', delay: '-4.0s' },
    { cx: 830, cy: 610, r: 3.0, color: theme.emberSecondary, dur: '9.1s', delay: '-1.3s' },
    { cx: 920, cy: 540, r: 1.8, color: theme.emberPrimary, dur: '6.8s', delay: '-3.5s' },
    { cx: 1030, cy: 580, r: 2.5, color: theme.emberSecondary, dur: '8.6s', delay: '-5.2s' },
    { cx: 1110, cy: 490, r: 2.0, color: theme.emberPrimary, dur: '7.2s', delay: '-0.8s' },
    { cx: 1155, cy: 550, r: 2.4, color: theme.emberSecondary, dur: '9.5s', delay: '-6.0s' },
  ];

  return embers
    .map(
      (e, i) => `
      <circle class="ember ember-${i}" cx="${e.cx}" cy="${e.cy}" r="${e.r}" fill="${e.color}" filter="url(#emberGlow)" style="animation-duration:${e.dur};animation-delay:${e.delay};" />`
    )
    .join('');
}

function generateSvg(themeName, imageBase64) {
  const t = THEMES[themeName];
  const terminal = buildTerminalSection(CONFIG.terminalLines, t);
  const pillsSvg = buildPillsSection(CONFIG.pills, t);
  const chipsSvg = buildChipsSection(CONFIG.chips, t);
  const embersSvg = buildEmbers(t);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 640" width="1200" height="640" role="img" aria-label="Shyrokow animated Megumin GitHub profile banner (${themeName} theme)">
  <defs>
    <clipPath id="cardClip">
      <rect x="0" y="0" width="1200" height="640" rx="14" />
    </clipPath>
    ${terminal.defs}

    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${t.bgStart}" />
      <stop offset="52%" stop-color="${t.bgMid}" />
      <stop offset="100%" stop-color="${t.bgEnd}" />
    </linearGradient>

    <radialGradient id="crimsonAura" cx="76%" cy="56%" r="44%">
      <stop offset="0%" stop-color="${t.glowPrimary}" stop-opacity="${t.glowPrimaryOpacity}" />
      <stop offset="52%" stop-color="${t.glowSecondary}" stop-opacity="${t.glowSecondaryOpacity}" />
      <stop offset="100%" stop-color="${t.bgEnd}" stop-opacity="0" />
    </radialGradient>

    <linearGradient id="dividerGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${t.dividerStart}" stop-opacity="0.95" />
      <stop offset="45%" stop-color="${t.dividerMid}" stop-opacity="0.7" />
      <stop offset="100%" stop-color="${t.dividerMid}" stop-opacity="0" />
    </linearGradient>

    <linearGradient id="sceneScrim" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${t.bgStart}" stop-opacity="0.93" />
      <stop offset="36%" stop-color="${t.bgMid}" stop-opacity="0.82" />
      <stop offset="56%" stop-color="${t.bgMid}" stop-opacity="0.42" />
      <stop offset="75%" stop-color="${t.bgEnd}" stop-opacity="0.08" />
      <stop offset="100%" stop-color="${t.bgEnd}" stop-opacity="0" />
    </linearGradient>

    <radialGradient id="leftVignette" cx="18%" cy="55%" r="55%">
      <stop offset="0%" stop-color="${t.bgStart}" stop-opacity="0.45" />
      <stop offset="100%" stop-color="${t.bgStart}" stop-opacity="0" />
    </radialGradient>

    <pattern id="subtleGrid" width="44" height="44" patternUnits="userSpaceOnUse">
      <path d="M 44 0 L 0 0 0 44" fill="none" stroke="${t.gridStroke}" stroke-opacity="${t.gridOpacity}" stroke-width="1" />
    </pattern>

    <filter id="emberGlow" x="-80%" y="-80%" width="260%" height="260%">
      <feGaussianBlur stdDeviation="2.2" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>

    <style>
      .scene-bg {
        transform-box: fill-box;
        transform-origin: center;
        animation: bgDrift 15s ease-in-out infinite;
      }

      .aura-pulse {
        transform-box: fill-box;
        transform-origin: center;
        animation: auraPulse 8s ease-in-out infinite;
      }

      .ember {
        animation-name: emberFloat;
        animation-timing-function: ease-in-out;
        animation-iteration-count: infinite;
      }

      .fade-in {
        opacity: 0;
        animation: fadeInUp 0.75s cubic-bezier(0.22, 1, 0.36, 1) both;
      }
      .delay-1 { animation-delay: 0.08s; }
      .delay-2 { animation-delay: 0.22s; }
      .delay-3 { animation-delay: 0.36s; }
      .delay-4 { animation-delay: 1.15s; }
      .delay-5 { animation-delay: 1.28s; }
      .delay-6 { animation-delay: 1.40s; }
      .delay-7 { animation-delay: 1.52s; }

      @keyframes bgDrift {
        0%, 100% {
          transform: translate(0px, 0px) scale(1);
        }
        50% {
          transform: translate(-8px, -4px) scale(1.015);
        }
      }

      @keyframes auraPulse {
        0%, 100% {
          opacity: 0.85;
          transform: scale(1);
        }
        50% {
          opacity: 1;
          transform: scale(1.06);
        }
      }

      @keyframes emberFloat {
        0% {
          opacity: 0;
          transform: translate(0px, 18px) scale(0.7);
        }
        20% {
          opacity: 0.85;
        }
        80% {
          opacity: 0.55;
        }
        100% {
          opacity: 0;
          transform: translate(-22px, -165px) scale(0.3);
        }
      }

      @keyframes fadeInUp {
        from {
          opacity: 0;
          transform: translateY(10px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      @keyframes typeScaleX {
        from {
          transform: scaleX(0);
        }
        to {
          transform: scaleX(1);
        }
      }

      @keyframes cursorShowHide {
        0%   { opacity: 1; }
        98%  { opacity: 1; }
        100% { opacity: 0; }
      }

      @keyframes cursorBlink {
        0%, 49%  { opacity: 1; }
        50%, 100% { opacity: 0; }
      }

      ${terminal.css}
    </style>
  </defs>

  <g clip-path="url(#cardClip)">
    <!-- Base Background -->
    <rect x="0" y="0" width="1200" height="640" fill="url(#bgGrad)" />

    <!-- Crimson / Gold Explosion Aura -->
    <ellipse class="aura-pulse" cx="900" cy="360" rx="410" ry="310" fill="url(#crimsonAura)" />

    <!-- Full-Bleed Megumin Illustration -->
    <g class="scene-bg">
      <image
        href="data:image/png;base64,${imageBase64}"
        x="-18"
        y="-20"
        width="1236"
        height="696"
        opacity="${t.characterOpacity}"
        preserveAspectRatio="xMidYMid slice"
      />
    </g>

    <!-- Smooth Left-to-Right Scrim for Text Legibility -->
    <rect x="0" y="0" width="1200" height="640" fill="url(#sceneScrim)" />
    <rect x="0" y="0" width="1200" height="640" fill="url(#leftVignette)" />
    <rect x="0" y="0" width="660" height="640" fill="url(#subtleGrid)" />

    <!-- Floating Embers (subtle foreground depth) -->
    <g opacity="0.75">
      ${embersSvg}
    </g>

    <!-- Left Content Column -->
    <!-- Header -->
    <g class="fade-in delay-1">
      <text x="76" y="102" fill="${t.titleColor}" font-family="Inter, 'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif" font-size="62" font-weight="800" letter-spacing="-1.6">${escapeXml(CONFIG.title)}<tspan fill="${t.titleDot}">.</tspan></text>
      <text x="78" y="138" fill="${t.subtitleColor}" font-family="Inter, 'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif" font-size="19.5" font-weight="500">${escapeXml(CONFIG.subtitle)}</text>
    </g>

    <!-- Accent Divider -->
    <g class="fade-in delay-2">
      <rect x="76" y="160" width="468" height="2" rx="1" fill="url(#dividerGrad)" />
    </g>

    <!-- Animated Terminal -->
    ${terminal.svg}

    <!-- Two-Tone Pills -->
    ${pillsSvg}

    <!-- Tagline -->
    <g class="fade-in delay-6">
      <text x="78" y="466" fill="${t.taglineColor}" font-family="Inter, 'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif" font-size="17.5" font-weight="500">${escapeXml(CONFIG.tagline)}</text>
    </g>

    <!-- Stack Chips -->
    ${chipsSvg}

    <!-- Outer Card Border -->
    <rect x="0.75" y="0.75" width="1198.5" height="638.5" rx="13.5" fill="none" stroke="${t.cardBorder}" stroke-width="1.5" />
  </g>
</svg>
`;
}

function main() {
  const imagePath = path.join(rootDir, CONFIG.imageFile);
  if (!fs.existsSync(imagePath)) {
    throw new Error(`Image not found: ${imagePath}`);
  }

  const imageBase64 = fs.readFileSync(imagePath).toString('base64');
  const assetsDir = path.join(rootDir, 'assets');
  fs.mkdirSync(assetsDir, { recursive: true });

  for (const themeName of ['dark', 'light']) {
    const svg = generateSvg(themeName, imageBase64);
    const outPath = path.join(assetsDir, `scene-${themeName}.svg`);
    fs.writeFileSync(outPath, svg, 'utf8');
    const sizeKb = (Buffer.byteLength(svg, 'utf8') / 1024).toFixed(1);
    console.log(`Generated ${path.relative(rootDir, outPath)} (${sizeKb} KB)`);
  }
}

main();
