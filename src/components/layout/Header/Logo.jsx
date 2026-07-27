import { Link } from "react-router-dom";

const Logo = () => {
  return (
    <Link
      to="/"
      className="group flex items-center gap-4"
    >
      <div
        className="
        flex
        h-12
        w-12
        items-center
        justify-center
        rounded-full
        border
        border-[#D4AF37]
        bg-[#D4AF37]/10
        text-xl
        font-bold
        text-[#D4AF37]
        transition-all
        duration-500
        group-hover:rotate-12
        group-hover:scale-110
        "
      >
        P
      </div>

      <div>
        <h2 className="text-[2rem] font-semibold leading-none text-white">
          Pushpavalli
        </h2>

        <p className="mt-1 text-[11px] uppercase tracking-[0.45em] text-[#D4AF37]">
          Kitchen
        </p>
      </div>
    </Link>
  );
};

export default Logo;