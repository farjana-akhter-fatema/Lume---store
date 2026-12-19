import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

// একদম উপরের কালো পাতলা বার
export default function TopBar() {
  return (
    <div className="bg-ink text-[11px] text-white/90">
      <div className="container-x flex h-8 items-center justify-between">
        <span className="hidden text-white/70 sm:block">EN · USD $</span>

        <p className="mx-auto flex items-center gap-3 sm:mx-0">
          <span className="h-1 w-1 rounded-full bg-lime" />
          <span>Free shipping on orders over $75</span>
          <span className="hidden h-1 w-1 rounded-full bg-lime sm:block" />
          <Link
            to="/journal"
            className="hidden items-center gap-1 transition hover:text-lime sm:flex"
          >
            The Linen Edit is here <ArrowRight size={11} />
          </Link>
        </p>

        <div className="hidden gap-5 text-white/70 sm:flex">
          <Link to="/track-order" className="transition hover:text-white">
            Track order
          </Link>
          <Link to="/help" className="transition hover:text-white">
            Help
          </Link>
        </div>
      </div>
    </div>
  );
}
