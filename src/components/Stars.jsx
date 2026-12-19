import { Star } from "lucide-react";

// ৫টা তারা দেখানোর ছোট কম্পোনেন্ট
export default function Stars({ size = 12, className = "" }) {
  return (
    <span className={`inline-flex gap-0.5 ${className}`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} size={size} className="fill-ink text-ink" />
      ))}
    </span>
  );
}
