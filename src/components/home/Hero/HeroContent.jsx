import { motion } from "framer-motion";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const item = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const HeroContent = () => {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="
         w-full
    max-w-[560px]

    mx-auto
    lg:mx-0

    px-4
    sm:px-6
    lg:px-0
      "
    >
      {/* Premium Badge */}

      <motion.div variants={item}>
        <div
          className="
            inline-flex
            items-center
            rounded-full
            border
            border-[#D4AF37]/20
            bg-[#D4AF37]/10
            backdrop-blur-xl

            px-5
            py-2.5
          "
        >
          <span
            className="
              text-[10px]
              sm:text-xs

              uppercase
              tracking-[0.35em]

              font-semibold
              text-[#D4AF37]
            "
          >
            ★ Authentic South Indian Cuisine
          </span>
        </div>
      </motion.div>

      {/* Heading */}

      <div className="mt-8 max-w-[560px]">

        <motion.h1
          variants={item}
          className="
            font-black
            leading-[0.95]
            tracking-[-0.04em]

            text-[40px]
            sm:text-[50px]
            md:text-[58px]
            lg:text-[68px]
            xl:text-[76px]

            text-white
          "
        >
          Taste the
        </motion.h1>

        <motion.h1
          variants={item}
          className="
            font-black
            leading-[0.95]
            tracking-[-0.04em]

            text-[48px]
            sm:text-[58px]
            md:text-[68px]
            lg:text-[74px]
            xl:text-[82px]

            text-white
          "
        >
          Legacy of
        </motion.h1>

        <motion.h1
          variants={item}
          className="
            font-black
            leading-[0.95]
            tracking-[-0.04em]

            text-[48px]
            sm:text-[58px]
            md:text-[68px]
            lg:text-[74px]
            xl:text-[82px]

            text-[#D4AF37]
          "
        >
          Pushpavalli
        </motion.h1>

        <motion.h1
          variants={item}
          className="
            font-black
            leading-[0.95]
            tracking-[-0.04em]

            text-[48px]
            sm:text-[58px]
            md:text-[68px]
            lg:text-[74px]
            xl:text-[82px]

            text-white
          "
        >
          Kitchen
        </motion.h1>

      </div>
<br />
<hr />
<hr />
<hr />
<br />
      {/* Description */}

<motion.p
  variants={item}
  className="
    mt-8
max-w-[520px]

text-[15px]
sm:text-base
md:text-lg

leading-7
sm:leading-8

text-gray-300
  "
>
  Every meal at{" "}
  <span className="text-[#D4AF37] font-semibold">
    Pushpavalli Kitchen
  </span>{" "}
  is crafted from{" "}
  <span className="text-[#D4AF37] font-semibold">
    treasured family recipes
  </span>
  , celebrating the{" "}
  <span className="text-[#D4AF37] font-semibold">
    authentic flavors of South India
  </span>{" "}
  with warm hospitality and an{" "}
  <span className="text-[#D4AF37] font-semibold">
    unforgettable dining experience
  </span>
  .
</motion.p>
    </motion.div>
  );
};

export default HeroContent;