import { HiArrowRight } from "react-icons/hi";

const ReserveButton = () => {
  return (
    <button
      className="
        group
        flex
        items-center
        gap-2

        rounded-full

        bg-[#D4AF37]

        px-7
        py-3

        text-sm
        font-semibold
        text-black

        transition-all
        duration-300

        hover:-translate-y-1
        hover:shadow-[0_15px_40px_rgba(212,175,55,.45)]
      "
    >
      Reserve Table

      <HiArrowRight
        className="
          transition-all
          duration-300
          group-hover:translate-x-1
        "
      />
    </button>
  );
};

export default ReserveButton;