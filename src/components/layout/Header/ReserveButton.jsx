import { FiArrowRight } from "react-icons/fi";
import { motion } from "framer-motion";

const ReserveButton = () => {
  return (
    <motion.button
      whileHover={{
        y: -3,
        scale: 1.03,
      }}
      whileTap={{
        scale: 0.96,
      }}
      transition={{
        type: "spring",
        stiffness: 350,
        damping: 18,
      }}
      className="
        group
        relative
        overflow-hidden
        rounded-full

        bg-gradient-to-r
        from-[#C89B2C]
        via-[#D4AF37]
        to-[#F4D160]

        px-7
        py-3

        font-semibold
        tracking-wide
        text-black

        shadow-[0_10px_35px_rgba(212,175,55,.35)]
        hover:shadow-[0_20px_60px_rgba(212,175,55,.55)]
        transition-all
        duration-500
      "
    >
      {/* Shine */}
      <span
        className="
          absolute
          inset-0
          -translate-x-[150%]
          skew-x-12
          bg-gradient-to-r
          from-transparent
          via-white/40
          to-transparent
          transition-transform
          duration-1000
          group-hover:translate-x-[180%]
        "
      />

      {/* Content */}
      <span className="relative z-10 flex items-center gap-2">
        Reserve Table

        <motion.span
          animate={{ x: [0, 3, 0] }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <FiArrowRight size={18} />
        </motion.span>
      </span>
    </motion.button>
  );
};

export default ReserveButton;