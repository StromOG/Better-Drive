export interface PresetAvatar {
  id: string
  name: string
  category: 'mascot' | 'cyber' | 'retro' | 'abstract'
  description: string
  accentColor: string
  dataUri: string
}

function svgToDataUri(svg: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg.trim())}`
}

export const PRESET_AVATARS: PresetAvatar[] = [
  // 1. Rose Cotton
  {
    id: 'byte-pink',
    name: 'Rose Cotton',
    category: 'mascot',
    description: 'Soft blush silhouette with warm pink tones',
    accentColor: '#ec4899',
    dataUri: svgToDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
        <defs>
          <linearGradient id="bg-bp" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#fdf2f8" />
            <stop offset="100%" stop-color="#fbcfe8" />
          </linearGradient>
          <linearGradient id="body-bp" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#fb7185" />
            <stop offset="100%" stop-color="#e11d48" />
          </linearGradient>
        </defs>
        <rect width="100" height="100" rx="28" fill="url(#bg-bp)" />
        <!-- Antenna -->
        <line x1="50" y1="18" x2="50" y2="28" stroke="#f43f5e" stroke-width="3" stroke-linecap="round" />
        <circle cx="50" cy="16" r="4.5" fill="#facc15" stroke="#e11d48" stroke-width="1.5" />
        <!-- Left & Right Ears -->
        <rect x="18" y="44" width="7" height="12" rx="3" fill="#fda4af" />
        <rect x="75" y="44" width="7" height="12" rx="3" fill="#fda4af" />
        <!-- Main Head -->
        <rect x="23" y="27" width="54" height="48" rx="16" fill="url(#body-bp)" />
        <!-- Visor Screen -->
        <rect x="30" y="38" width="40" height="24" rx="8" fill="#1e1b4b" />
        <!-- Cyan Eyes -->
        <rect x="36" y="44" width="7" height="11" rx="2.5" fill="#2dd4bf" />
        <rect x="57" y="44" width="7" height="11" rx="2.5" fill="#2dd4bf" />
        <!-- Smile -->
        <path d="M 46 68 Q 50 71 54 68" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" fill="none" />
      </svg>
    `)
  },

  // 2. Midnight Cyan
  {
    id: 'byte-cyber',
    name: 'Midnight Cyan',
    category: 'mascot',
    description: 'Charcoal matte finish with electric teal details',
    accentColor: '#06b6d4',
    dataUri: svgToDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
        <defs>
          <linearGradient id="bg-bc" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#0f172a" />
            <stop offset="100%" stop-color="#1e293b" />
          </linearGradient>
          <linearGradient id="body-bc" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#334155" />
            <stop offset="100%" stop-color="#0f172a" />
          </linearGradient>
        </defs>
        <rect width="100" height="100" rx="28" fill="url(#bg-bc)" stroke="#38bdf8" stroke-width="2" />
        <!-- Antenna -->
        <line x1="50" y1="18" x2="50" y2="28" stroke="#38bdf8" stroke-width="3" stroke-linecap="round" />
        <circle cx="50" cy="16" r="4.5" fill="#22d3ee" />
        <!-- Ears -->
        <rect x="18" y="44" width="7" height="12" rx="3" fill="#0284c7" />
        <rect x="75" y="44" width="7" height="12" rx="3" fill="#0284c7" />
        <!-- Main Head -->
        <rect x="23" y="27" width="54" height="48" rx="16" fill="url(#body-bc)" stroke="#0ea5e9" stroke-width="1.5" />
        <!-- Visor -->
        <rect x="30" y="38" width="40" height="24" rx="8" fill="#030712" stroke="#06b6d4" stroke-width="1" />
        <!-- HUD Eyes -->
        <rect x="36" y="44" width="8" height="11" rx="2" fill="#00f5ff" />
        <rect x="56" y="44" width="8" height="11" rx="2" fill="#00f5ff" />
        <!-- Tech Accent Lines -->
        <line x1="33" y1="67" x2="45" y2="67" stroke="#38bdf8" stroke-width="2" stroke-linecap="round" />
        <circle cx="64" cy="67" r="1.5" fill="#38bdf8" />
      </svg>
    `)
  },

  // 3. Royal Purple
  {
    id: 'byte-aurora',
    name: 'Royal Purple',
    category: 'mascot',
    description: 'Deep plum base with soft amethyst accents',
    accentColor: '#a855f7',
    dataUri: svgToDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
        <defs>
          <linearGradient id="bg-ba" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#2e1065" />
            <stop offset="100%" stop-color="#4c1d95" />
          </linearGradient>
          <linearGradient id="body-ba" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#9333ea" />
            <stop offset="100%" stop-color="#6b21a8" />
          </linearGradient>
        </defs>
        <rect width="100" height="100" rx="28" fill="url(#bg-ba)" stroke="#c084fc" stroke-width="1.5" />
        <!-- Antenna -->
        <line x1="50" y1="18" x2="50" y2="28" stroke="#d8b4fe" stroke-width="3" stroke-linecap="round" />
        <circle cx="50" cy="16" r="4.5" fill="#f43f5e" />
        <!-- Ears -->
        <rect x="18" y="44" width="7" height="12" rx="3" fill="#7e22ce" />
        <rect x="75" y="44" width="7" height="12" rx="3" fill="#7e22ce" />
        <!-- Main Head -->
        <rect x="23" y="27" width="54" height="48" rx="16" fill="url(#body-ba)" />
        <!-- Visor -->
        <rect x="30" y="38" width="40" height="24" rx="8" fill="#1e1035" />
        <!-- Glowing Eyes -->
        <rect x="36" y="44" width="7" height="11" rx="2.5" fill="#f472b6" />
        <rect x="57" y="44" width="7" height="11" rx="2.5" fill="#f472b6" />
        <!-- Expression -->
        <path d="M 45 68 Q 50 71 55 68" stroke="#f5d0fe" stroke-width="2.5" stroke-linecap="round" fill="none" />
      </svg>
    `)
  },

  // 4. Sunbeam Gold
  {
    id: 'byte-solar',
    name: 'Sunbeam Gold',
    category: 'mascot',
    description: 'Warm marigold yellow with amber contours',
    accentColor: '#f59e0b',
    dataUri: svgToDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
        <defs>
          <linearGradient id="bg-bs" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#fffbeb" />
            <stop offset="100%" stop-color="#fef3c7" />
          </linearGradient>
          <linearGradient id="body-bs" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#fbbf24" />
            <stop offset="100%" stop-color="#d97706" />
          </linearGradient>
        </defs>
        <rect width="100" height="100" rx="28" fill="url(#bg-bs)" stroke="#fde68a" stroke-width="1.5" />
        <!-- Antenna -->
        <line x1="50" y1="18" x2="50" y2="28" stroke="#f59e0b" stroke-width="3" stroke-linecap="round" />
        <circle cx="50" cy="16" r="4.5" fill="#ef4444" />
        <!-- Ears -->
        <rect x="18" y="44" width="7" height="12" rx="3" fill="#f59e0b" />
        <rect x="75" y="44" width="7" height="12" rx="3" fill="#f59e0b" />
        <!-- Main Head -->
        <rect x="23" y="27" width="54" height="48" rx="16" fill="url(#body-bs)" />
        <!-- Visor -->
        <rect x="30" y="38" width="40" height="24" rx="8" fill="#451a03" />
        <!-- Amber Eyes -->
        <rect x="36" y="44" width="7" height="11" rx="2.5" fill="#fef08a" />
        <rect x="57" y="44" width="7" height="11" rx="2.5" fill="#fef08a" />
        <!-- Smile -->
        <path d="M 45 68 Q 50 72 55 68" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" fill="none" />
      </svg>
    `)
  },

  // 5. Fresh Mint
  {
    id: 'byte-mint',
    name: 'Fresh Mint',
    category: 'mascot',
    description: 'Clean jade green with pale mint tones',
    accentColor: '#10b981',
    dataUri: svgToDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
        <defs>
          <linearGradient id="bg-bm" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#ecfdf5" />
            <stop offset="100%" stop-color="#d1fae5" />
          </linearGradient>
          <linearGradient id="body-bm" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#34d399" />
            <stop offset="100%" stop-color="#059669" />
          </linearGradient>
        </defs>
        <rect width="100" height="100" rx="28" fill="url(#bg-bm)" stroke="#a7f3d0" stroke-width="1.5" />
        <!-- Antenna -->
        <line x1="50" y1="18" x2="50" y2="28" stroke="#10b981" stroke-width="3" stroke-linecap="round" />
        <circle cx="50" cy="16" r="4.5" fill="#fbbf24" />
        <!-- Ears -->
        <rect x="18" y="44" width="7" height="12" rx="3" fill="#6ee7b7" />
        <rect x="75" y="44" width="7" height="12" rx="3" fill="#6ee7b7" />
        <!-- Main Head -->
        <rect x="23" y="27" width="54" height="48" rx="16" fill="url(#body-bm)" />
        <!-- Visor -->
        <rect x="30" y="38" width="40" height="24" rx="8" fill="#064e3b" />
        <!-- Bright Eyes -->
        <rect x="36" y="44" width="7" height="11" rx="2.5" fill="#a7f3d0" />
        <rect x="57" y="44" width="7" height="11" rx="2.5" fill="#a7f3d0" />
        <!-- Smile -->
        <path d="M 45 68 Q 50 71 55 68" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" fill="none" />
      </svg>
    `)
  },

  // 6. Cosmonaut
  {
    id: 'astro-explorer',
    name: 'Cosmonaut',
    category: 'cyber',
    description: 'Classic white helmet with tinted golden visor',
    accentColor: '#3b82f6',
    dataUri: svgToDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
        <defs>
          <linearGradient id="bg-astro" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#0b0f19" />
            <stop offset="100%" stop-color="#1e1b4b" />
          </linearGradient>
          <linearGradient id="visor-astro" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#fbbf24" />
            <stop offset="40%" stop-color="#f59e0b" />
            <stop offset="100%" stop-color="#d97706" />
          </linearGradient>
        </defs>
        <rect width="100" height="100" rx="28" fill="url(#bg-astro)" stroke="#6366f1" stroke-width="1.5" />
        <!-- Star particles -->
        <circle cx="20" cy="25" r="1" fill="#ffffff" opacity="0.8" />
        <circle cx="80" cy="20" r="1.5" fill="#ffffff" opacity="0.6" />
        <circle cx="75" cy="80" r="1" fill="#38bdf8" opacity="0.7" />
        <!-- Helmet Silhouette -->
        <circle cx="50" cy="52" r="28" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2" />
        <!-- Helmet Neck Collar -->
        <rect x="36" y="74" width="28" height="8" rx="4" fill="#64748b" />
        <!-- Visor Bubble -->
        <ellipse cx="50" cy="51" rx="20" ry="16" fill="url(#visor-astro)" />
        <!-- Reflection Sheen -->
        <ellipse cx="44" cy="45" rx="12" ry="6" fill="#ffffff" opacity="0.4" transform="rotate(-15 44 45)" />
      </svg>
    `)
  },

  // 7. Graphite Knight
  {
    id: 'cyber-mecha',
    name: 'Graphite Knight',
    category: 'cyber',
    description: 'Matte charcoal visor with crisp ruby red accent',
    accentColor: '#ef4444',
    dataUri: svgToDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
        <defs>
          <linearGradient id="bg-cm" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#18181b" />
            <stop offset="100%" stop-color="#09090b" />
          </linearGradient>
        </defs>
        <rect width="100" height="100" rx="28" fill="url(#bg-cm)" stroke="#ef4444" stroke-width="1.5" />
        <!-- Mecha Helm Geometry -->
        <polygon points="50,18 78,34 72,75 50,86 28,75 22,34" fill="#27272a" stroke="#52525b" stroke-width="2" />
        <polygon points="50,22 73,36 68,71 50,81 32,71 27,36" fill="#3f3f46" />
        <!-- Crimson Visor Aperture -->
        <polygon points="32,46 68,46 64,56 36,56" fill="#ef4444" />
        <line x1="33" y1="51" x2="67" y2="51" stroke="#ffffff" stroke-width="1.5" opacity="0.9" />
        <!-- Jaw Plates -->
        <polygon points="42,70 58,70 55,79 45,79" fill="#18181b" stroke="#71717a" stroke-width="1" />
      </svg>
    `)
  },

  // 8. Prism Cube
  {
    id: 'quantum-core',
    name: 'Prism Cube',
    category: 'abstract',
    description: 'Clean isometric geometry in violet and cyan',
    accentColor: '#8b5cf6',
    dataUri: svgToDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
        <defs>
          <linearGradient id="bg-qc" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#020617" />
            <stop offset="100%" stop-color="#1e1b4b" />
          </linearGradient>
        </defs>
        <rect width="100" height="100" rx="28" fill="url(#bg-qc)" stroke="#8b5cf6" stroke-width="1.5" />
        <!-- Isometric Cube Top -->
        <polygon points="50,22 76,36 50,50 24,36" fill="#a855f7" stroke="#c084fc" stroke-width="1.5" />
        <!-- Isometric Cube Left -->
        <polygon points="24,36 50,50 50,78 24,64" fill="#7e22ce" stroke="#9333ea" stroke-width="1.5" />
        <!-- Isometric Cube Right -->
        <polygon points="50,50 76,36 76,64 50,78" fill="#6b21a8" stroke="#7c3aed" stroke-width="1.5" />
        <!-- Inner Glow Node -->
        <circle cx="50" cy="50" r="5" fill="#38bdf8" />
        <line x1="50" y1="22" x2="50" y2="78" stroke="#38bdf8" stroke-width="1" stroke-dasharray="2,2" />
      </svg>
    `)
  },

  // 9. Retro Sprite
  {
    id: 'pixel-companion',
    name: 'Retro Sprite',
    category: 'retro',
    description: 'Handheld 90s emerald pixel art character',
    accentColor: '#10b981',
    dataUri: svgToDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
        <defs>
          <linearGradient id="bg-px" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#064e3b" />
            <stop offset="100%" stop-color="#022c22" />
          </linearGradient>
        </defs>
        <rect width="100" height="100" rx="28" fill="url(#bg-px)" stroke="#34d399" stroke-width="1.5" />
        <!-- 8-Bit Pixel Blocks (scaled) -->
        <g fill="#10b981">
          <!-- Horns -->
          <rect x="25" y="24" width="8" height="8" />
          <rect x="67" y="24" width="8" height="8" />
          <!-- Head Top -->
          <rect x="33" y="32" width="34" height="8" />
          <!-- Head Mid -->
          <rect x="25" y="40" width="50" height="20" />
          <!-- Snout -->
          <rect x="33" y="60" width="34" height="12" />
        </g>
        <!-- Pixel Eyes -->
        <rect x="33" y="46" width="8" height="8" fill="#ffffff" />
        <rect x="37" y="48" width="4" height="4" fill="#0f172a" />
        <rect x="59" y="46" width="8" height="8" fill="#ffffff" />
        <rect x="59" y="48" width="4" height="4" fill="#0f172a" />
        <!-- Cheeks -->
        <rect x="27" y="52" width="6" height="4" fill="#f43f5e" />
        <rect x="67" y="52" width="6" height="4" fill="#f43f5e" />
        <!-- Nostrils -->
        <rect x="42" y="66" width="4" height="4" fill="#047857" />
        <rect x="54" y="66" width="4" height="4" fill="#047857" />
      </svg>
    `)
  },

  // 10. Neon Sunset
  {
    id: 'synth-horizon',
    name: 'Neon Sunset',
    category: 'retro',
    description: 'Gradient retro horizon in violet and amber',
    accentColor: '#f43f5e',
    dataUri: svgToDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
        <defs>
          <linearGradient id="bg-sw" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#18002e" />
            <stop offset="60%" stop-color="#3b0764" />
            <stop offset="100%" stop-color="#090014" />
          </linearGradient>
          <linearGradient id="sun-sw" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#fde047" />
            <stop offset="60%" stop-color="#f43f5e" />
            <stop offset="100%" stop-color="#c026d3" />
          </linearGradient>
        </defs>
        <rect width="100" height="100" rx="28" fill="url(#bg-sw)" stroke="#e879f9" stroke-width="1.5" />
        <!-- Neon Sun -->
        <circle cx="50" cy="46" r="24" fill="url(#sun-sw)" />
        <!-- Sun Slits -->
        <rect x="25" y="46" width="50" height="2" fill="#24003d" />
        <rect x="27" y="51" width="46" height="3" fill="#24003d" />
        <rect x="30" y="57" width="40" height="4" fill="#24003d" />
        <!-- Horizon Grid -->
        <line x1="12" y1="65" x2="88" y2="65" stroke="#06b6d4" stroke-width="1.5" />
        <line x1="15" y1="74" x2="85" y2="74" stroke="#06b6d4" stroke-width="1.2" opacity="0.7" />
        <line x1="20" y1="84" x2="80" y2="84" stroke="#06b6d4" stroke-width="1" opacity="0.5" />
        <!-- Perspective Lines -->
        <line x1="50" y1="65" x2="22" y2="88" stroke="#06b6d4" stroke-width="1" opacity="0.6" />
        <line x1="50" y1="65" x2="50" y2="88" stroke="#06b6d4" stroke-width="1" opacity="0.6" />
        <line x1="50" y1="65" x2="78" y2="88" stroke="#06b6d4" stroke-width="1" opacity="0.6" />
      </svg>
    `)
  },

  // 11. Cherry Blossom
  {
    id: 'sakura-bloom',
    name: 'Cherry Blossom',
    category: 'abstract',
    description: 'Minimalist five-petal floral crest in soft blush',
    accentColor: '#fb7185',
    dataUri: svgToDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
        <defs>
          <linearGradient id="bg-sk" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#fff1f2" />
            <stop offset="100%" stop-color="#ffe4e6" />
          </linearGradient>
        </defs>
        <rect width="100" height="100" rx="28" fill="url(#bg-sk)" stroke="#f43f5e" stroke-width="1.5" />
        <!-- Five Petals -->
        <g transform="translate(50, 50)" fill="#fda4af" stroke="#f43f5e" stroke-width="1.5">
          <ellipse cx="0" cy="-20" rx="10" ry="16" transform="rotate(0)" />
          <ellipse cx="0" cy="-20" rx="10" ry="16" transform="rotate(72)" />
          <ellipse cx="0" cy="-20" rx="10" ry="16" transform="rotate(144)" />
          <ellipse cx="0" cy="-20" rx="10" ry="16" transform="rotate(216)" />
          <ellipse cx="0" cy="-20" rx="10" ry="16" transform="rotate(288)" />
        </g>
        <!-- Center Core -->
        <circle cx="50" cy="50" r="9" fill="#e11d48" />
        <circle cx="50" cy="50" r="4" fill="#fef08a" />
      </svg>
    `)
  },

  // 12. Origami Ember
  {
    id: 'phoenix-fire',
    name: 'Origami Ember',
    category: 'abstract',
    description: 'Folded geometric phoenix in warm sunset orange',
    accentColor: '#f97316',
    dataUri: svgToDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
        <defs>
          <linearGradient id="bg-ph" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#431407" />
            <stop offset="100%" stop-color="#1c1917" />
          </linearGradient>
          <linearGradient id="fire-ph" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#fbbf24" />
            <stop offset="50%" stop-color="#f97316" />
            <stop offset="100%" stop-color="#dc2626" />
          </linearGradient>
        </defs>
        <rect width="100" height="100" rx="28" fill="url(#bg-ph)" stroke="#fb923c" stroke-width="1.5" />
        <!-- Origami Phoenix Polygons -->
        <!-- Center Head & Beak -->
        <polygon points="50,22 56,36 50,44 44,36" fill="#fef08a" />
        <polygon points="50,18 53,24 47,24" fill="#ea580c" />
        <!-- Left Wing Layers -->
        <polygon points="44,36 20,28 32,54 46,46" fill="url(#fire-ph)" opacity="0.9" />
        <polygon points="32,54 18,48 28,68 44,56" fill="#ea580c" />
        <!-- Right Wing Layers -->
        <polygon points="56,36 80,28 68,54 54,46" fill="url(#fire-ph)" opacity="0.9" />
        <polygon points="68,54 82,48 72,68 56,56" fill="#ea580c" />
        <!-- Tail Feathers -->
        <polygon points="50,56 42,82 50,76 58,82" fill="#fbbf24" />
      </svg>
    `)
  }
]
