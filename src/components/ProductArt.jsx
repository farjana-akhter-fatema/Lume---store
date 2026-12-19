// প্রোডাক্টের ছবির বদলে এখানে SVG দিয়ে আঁকা ছবি আছে।
// পরে আসল ছবি (jpg/png) ব্যবহার করতে চাইলে ProductCard-এ <img> বসিয়ে দিলেই হবে।

function Tote() {
  return (
    <svg viewBox="0 0 200 230" className="h-full w-full">
      <defs>
        <linearGradient id="toteG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#cf7a2c" />
          <stop offset="1" stopColor="#97500f" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="218" rx="70" ry="6" fill="#000" opacity=".12" />
      <path d="M66 82 C64 18 136 18 134 82" fill="none" stroke="#7d3f0e" strokeWidth="8" strokeLinecap="round" />
      <path d="M38 80 H162 L172 204 Q173 214 163 214 H37 Q27 214 28 204 Z" fill="url(#toteG)" />
      <path d="M38 80 H162" stroke="#6f360a" strokeWidth="3" />
      <path d="M44 88 L40 204" stroke="#fff" strokeOpacity=".18" strokeWidth="5" strokeLinecap="round" />
      <circle cx="100" cy="96" r="5" fill="#ecc57d" />
      <path d="M62 150 Q100 162 138 150" stroke="#7d3f0e" strokeOpacity=".35" strokeWidth="2" fill="none" />
    </svg>
  );
}

function Sneaker() {
  return (
    <svg viewBox="0 0 220 140" className="h-full w-full">
      <ellipse cx="112" cy="126" rx="96" ry="6" fill="#000" opacity=".12" />
      <path d="M12 98 C12 72 28 58 52 56 L78 54 C92 44 108 40 124 48 L150 62 C178 68 208 80 209 100 L209 110 H12 Z" fill="#fbfaf7" />
      <path d="M12 98 C12 82 20 72 34 68 L42 102 H12Z" fill="#e9e6de" />
      <path d="M12 102 H209 V114 Q209 122 199 122 H22 Q12 122 12 114 Z" fill="#e2dfd6" />
      <path d="M92 54 l16 14 M104 50 l16 14 M116 50 l16 14" stroke="#cfccc2" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M58 92 Q108 78 162 88" stroke="#b9cfa6" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M150 62 C170 66 196 76 206 92" stroke="#e9e6de" strokeWidth="3" fill="none" />
    </svg>
  );
}

function Shades() {
  return (
    <svg viewBox="0 0 250 110" className="h-full w-full">
      <ellipse cx="125" cy="102" rx="100" ry="5" fill="#000" opacity=".15" />
      <g id="lens-l">
        <path d="M10 28 Q10 12 34 12 H92 Q118 12 116 44 Q113 84 78 86 Q40 88 22 64 Q10 50 10 28Z" fill="#7b3f17" />
        <path d="M20 28 Q20 21 36 21 H90 Q106 21 106 44 Q104 76 78 77 Q48 79 32 60 Q20 48 20 28Z" fill="#1f1a17" />
        <path d="M34 30 Q50 26 74 30" stroke="#fff" strokeOpacity=".25" strokeWidth="3" strokeLinecap="round" fill="none" />
      </g>
      <g transform="translate(250,0) scale(-1,1)">
        <path d="M10 28 Q10 12 34 12 H92 Q118 12 116 44 Q113 84 78 86 Q40 88 22 64 Q10 50 10 28Z" fill="#7b3f17" />
        <path d="M20 28 Q20 21 36 21 H90 Q106 21 106 44 Q104 76 78 77 Q48 79 32 60 Q20 48 20 28Z" fill="#1f1a17" />
        <path d="M34 30 Q50 26 74 30" stroke="#fff" strokeOpacity=".25" strokeWidth="3" strokeLinecap="round" fill="none" />
      </g>
      <path d="M114 34 Q125 24 136 34" stroke="#7b3f17" strokeWidth="6" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function Watch() {
  const ticks = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <svg viewBox="0 0 160 250" className="h-full w-full">
      <path d="M52 0 H108 L104 80 H56Z" fill="#b0642a" />
      <path d="M56 170 H104 L108 250 H52Z" fill="#a05820" />
      <circle cx="80" cy="125" r="58" fill="#d9b56a" />
      <circle cx="80" cy="125" r="50" fill="#f7f2e7" />
      {ticks.map((a) => (
        <line key={a} x1="80" y1="80" x2="80" y2={a % 90 === 0 ? 89 : 85} stroke="#3a3a3a" strokeWidth={a % 90 === 0 ? 2.5 : 1.2} transform={`rotate(${a} 80 125)`} />
      ))}
      <line x1="80" y1="125" x2="80" y2="92" stroke="#222" strokeWidth="3" strokeLinecap="round" />
      <line x1="80" y1="125" x2="102" y2="136" stroke="#222" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="80" cy="125" r="3" fill="#222" />
    </svg>
  );
}

function Headphones() {
  return (
    <svg viewBox="0 0 220 220" className="h-full w-full">
      <ellipse cx="110" cy="206" rx="80" ry="6" fill="#000" opacity=".12" />
      <path d="M42 128 C28 30 192 30 178 128" stroke="#f1ebe0" strokeWidth="14" fill="none" strokeLinecap="round" />
      <path d="M42 128 C34 60 100 34 140 40" stroke="#fff" strokeOpacity=".5" strokeWidth="4" fill="none" strokeLinecap="round" />
      <rect x="20" y="108" width="52" height="84" rx="26" fill="#f5f0e7" />
      <rect x="30" y="120" width="34" height="60" rx="17" fill="#ddd5c5" />
      <rect x="148" y="108" width="52" height="84" rx="26" fill="#f5f0e7" />
      <rect x="156" y="120" width="34" height="60" rx="17" fill="#ddd5c5" />
    </svg>
  );
}

function Vase() {
  const dots = Array.from({ length: 28 }, (_, i) => ({
    x: 48 + ((i * 37) % 64),
    y: 70 + ((i * 53) % 130),
    r: 1 + (i % 3) * 0.6,
  }));
  return (
    <svg viewBox="0 0 160 230" className="h-full w-full">
      <ellipse cx="80" cy="222" rx="48" ry="5" fill="#000" opacity=".15" />
      <path d="M68 8 H92 Q94 38 90 52 C132 80 142 132 132 180 Q128 220 80 220 Q32 220 28 180 C18 132 28 80 70 52 Q66 38 68 8Z" fill="#f4eee4" />
      <path d="M44 100 C40 130 42 160 46 184" stroke="#fff" strokeOpacity=".7" strokeWidth="5" strokeLinecap="round" fill="none" />
      {dots.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r={d.r} fill="#a98d68" opacity=".7" />
      ))}
    </svg>
  );
}

function Sweater() {
  return (
    <svg viewBox="0 0 240 230" className="h-full w-full">
      <path d="M78 18 Q120 42 162 18 L222 64 L200 110 L178 96 V208 H62 V96 L40 110 L18 64 Z" fill="#ebe3cf" />
      <path d="M88 18 Q120 54 152 18 Q120 36 88 18Z" fill="#d5cab0" />
      <rect x="62" y="194" width="116" height="14" rx="3" fill="#d5cab0" />
      {[84, 100, 116, 132, 148].map((x) => (
        <path key={x} d={`M${x} 70 V190`} stroke="#d2c6aa" strokeWidth="3" strokeLinecap="round" />
      ))}
      <path d="M40 110 L58 64 M200 110 L182 64" stroke="#d2c6aa" strokeWidth="3" />
    </svg>
  );
}

function Shirt() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full">
      <path d="M84 20 L120 40 L156 20 L222 62 L206 130 L180 118 V222 H60 V118 L34 130 L18 62 Z" fill="#f6f1e5" />
      <path d="M84 20 L120 40 L104 66 Z M156 20 L120 40 L136 66 Z" fill="#fff" stroke="#e1d9c4" strokeWidth="2" />
      <path d="M120 40 V222" stroke="#e1d9c4" strokeWidth="2" />
      {[78, 110, 142, 174].map((y) => (
        <circle key={y} cx="120" cy={y} r="2.5" fill="#cbbf9f" />
      ))}
      <path d="M34 130 L18 62 M206 130 L222 62" stroke="#e1d9c4" strokeWidth="2" />
      <path d="M60 150 Q90 140 120 150" stroke="#e8e0cc" strokeWidth="2" fill="none" />
    </svg>
  );
}

const map = {
  tote: Tote,
  sneaker: Sneaker,
  shades: Shades,
  watch: Watch,
  headphones: Headphones,
  vase: Vase,
  sweater: Sweater,
  shirt: Shirt,
};

export default function ProductArt({ type, className = "" }) {
  const Art = map[type] || Tote;
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <Art />
    </div>
  );
}
