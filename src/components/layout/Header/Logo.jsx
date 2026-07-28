import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const Logo = () => {
  return (
    <Link
      to="/"
      aria-label="Pushpavalli Kitchen"
      className="group flex items-center gap-5"
    >
      {/* Logo */}
      <motion.div
        whileHover={{
          rotate: 8,
          scale: 1.08,
        }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 18,
        }}
        className="
          relative
          flex
          h-14
          w-14
          items-center
          justify-center
          overflow-hidden
          rounded-full
          border
          border-[#D4AF37]/60
          bg-gradient-to-br
          from-[#D4AF37]/15
          to-[#8B1E1E]/10
          shadow-[0_0_25px_rgba(212,175,55,0.18)]
        "
      >
        {/* Animated Glow */}
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.25, 0.45, 0.25],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            absolute
            inset-0
            rounded-full
            bg-[#D4AF37]
            blur-xl
          "
        />

        {/* Logo Text */}
        <span
        className="
          relative
          z-10
          text-[26px]
          font-bold
          text-[#D4AF37]
          drop-shadow-[0_0_12px_rgba(212,175,55,.45)]
        "
      >
        P
      </span>
      </motion.div>

      {/* Brand Name */}
      <motion.div
        whileHover={{ x: 3 }}
        transition={{ duration: 0.3 }}
        className="flex flex-col"
      >
        <h2
          className="
            text-[31px]
            font-semibold
            leading-tight
            text-white
            transition-colors
            duration-300
            group-hover:text-white
          "
        >
          Pushpavalli
        </h2>

        <motion.div
          whileHover={{
            letterSpacing: "0.62em",
          }}
          transition={{
            duration: 0.3,
          }}
          className="mt-2.5 flex items-center gap-3"
        >
          {/* Gold Line */}
          <div className="h-px w-8 bg-[#D4AF37]/70" />

          {/* Kitchen */}
          <p
            className="
              text-[11px]
              uppercase
              tracking-[0.55em]
              text-[#D4AF37]
            "
          >
            Kitchen
          </p>
        </motion.div>
      </motion.div>
    </Link>
  );
};

export default Logo;