import { useState } from "react";

// ছবির জায়গা। src দিলে আসল ছবি দেখাবে (public/images ফোল্ডার থেকে)।
// ছবি না থাকলে সুন্দর গ্রেডিয়েন্ট দেখাবে, তাই সাইট কখনো ভাঙা দেখাবে না।
const tones = {
  warm: "linear-gradient(160deg,#eadfce 0%,#cdb698 100%)",
  sage: "linear-gradient(160deg,#c3cfb4 0%,#8fa47d 100%)",
  sand: "linear-gradient(160deg,#e9dcc4 0%,#c9a97a 100%)",
  stone: "linear-gradient(160deg,#d9d3c8 0%,#a59d8f 100%)",
  dusk: "linear-gradient(160deg,#c9b8a6 0%,#7a6757 100%)",
  dark: "linear-gradient(160deg,#3a342d 0%,#1a1714 100%)",
  leather: "linear-gradient(150deg,#c98a4b 0%,#7a3f12 100%)",
};

export default function Photo({ src, alt = "", tone = "warm", className = "", imgClassName = "object-cover", children }) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ background: tones[tone] || tones.warm }}
    >
      {src && !failed && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className={`absolute inset-0 h-full w-full ${imgClassName}`}
        />
      )}
      {/* ছবি না থাকলে হালকা আলোর ইফেক্ট */}
      {(!src || failed) && (
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,.35),transparent_55%)]" />
      )}
      {children}
    </div>
  );
}
