import { motion } from "framer-motion";

const HeroImage = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 80 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{
        duration: 1,
        delay: 0.6,
      }}
      className="
        relative

        w-full
        max-w-[560px]

        h-[320px]
        sm:h-[420px]
        md:h-[520px]
        lg:h-[620px]

        rounded-[28px]
        sm:rounded-[36px]
        lg:rounded-[42px]

        overflow-hidden

        border
        border-[#D4AF37]/20

        bg-[#181818]

        mx-auto
      "
    >
      {/* Placeholder */}
      <div
        className="
          absolute
          inset-0

          bg-gradient-to-br
          from-[#2b2b2b]
          via-[#1b1b1b]
          to-[#111]
        "
      />

      {/* Golden Glow */}
      <div
        className="
          absolute
          -top-24
          -right-20

          h-64
          w-64

          rounded-full
          bg-[#D4AF37]/20
          blur-[120px]
        "
      />

      {/* Bottom Glow */}
      <div
        className="
          absolute
          -bottom-20
          -left-20

          h-72
          w-72

          rounded-full
          bg-[#8B1E1E]/20
          blur-[120px]
        "
      />

      {/* Temporary Text */}
      <div
        className="
          absolute
          inset-0

          flex
          items-center
          justify-center
        "
      >
        <p
          className="
            text-gray-500
            tracking-[0.4em]
            uppercase
          "
        >
          Hero Image
        </p>
      </div>
    </motion.div>
  );
};

export default HeroImage;