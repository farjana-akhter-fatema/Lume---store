// সোশ্যাল মিডিয়ার ছোট আইকন (Footer-এ ব্যবহার হয়)
const base = {
  width: 16,
  height: 16,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export const InstagramIcon = () => (
  <svg {...base}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
  </svg>
);

export const TiktokIcon = () => (
  <svg {...base}>
    <path d="M14 4v10.5a3.5 3.5 0 1 1-3.5-3.5" />
    <path d="M14 4c.4 2.6 2 4 5 4.2" />
  </svg>
);

export const PinterestIcon = () => (
  <svg {...base}>
    <circle cx="12" cy="12" r="9" />
    <path d="M10.5 20.5 12.5 11.5" />
    <path d="M9 10.5c0-2 1.5-3 3.2-3 1.9 0 3 1.2 3 2.8 0 2-1.2 3.6-2.8 3.6-1 0-1.6-.6-1.6-1.4" />
  </svg>
);

export const YoutubeIcon = () => (
  <svg {...base}>
    <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
    <path d="m10.5 9.5 4 2.5-4 2.5z" fill="currentColor" />
  </svg>
);
