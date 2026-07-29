import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";
import HeroButtons from "./HeroButtons";

const heading = [
  "Taste the Legacy",
  "of Pushpavalli",
  "Kitchen",
];

const stats = [
  {
    value: "25+",
    label: "Years of Legacy",
  },
  {
    value: "120+",
    label: "Signature Dishes",
  },
  {
    value: "10K+",
    label: "Happy Guests",
  },
];

const ease = [0.22, 1, 0.36, 1];

const HeroContent = () => {
  return (
    <div
    className="
        relative
        left-10
        lg:left-10
        z-20
        w-full
        max-w-[560px]
    "
    >
      {/* Premium Badge */}

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.7,
          ease,
        }}
        className="
          inline-flex
          items-center
          gap-3
          rounded-full
          border
          border-[#D4AF37]/20
          bg-[#D4AF37]/10
          px-5
          py-2.5
          backdrop-blur-xl
        "
      >
        <FaStar
          className="text-[#D4AF37]"
          size={14}
        />

        <span
          className="
            text-[11px]
            font-semibold
            uppercase
            tracking-[0.28em]
            text-[#D4AF37]
          "
        >
          Authentic South Indian Cuisine
        </span>
      </motion.div>

      {/* Heading */}

      <div className="mt-8 space-y-2">

        {heading.map((line, index) => (

          <motion.h1
            key={line}
            initial={{
              opacity: 0,
              y: 45,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.45 + index * 0.25,
              duration: 0.8,
              ease,
            }}
            className={`
              font-black
              leading-none
              tracking-tight

              text-5xl
              md:text-6xl
              lg:text-7xl

              ${
                index === 1
                  ? "text-[#D4AF37]"
                  : "text-white"
              }
            `}
          >
            {line}
          </motion.h1>

        ))}

      </div>

      {/* Description */}

      <motion.p
        initial={{
          opacity: 0,
          y: 30,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          delay: 1.3,
          duration: 0.8,
          ease,
        }}
        className="
          mt-8
          max-w-[520px]
          text-lg
          leading-9
          text-gray-300
        "
      >
        Every meal is crafted from treasured family recipes,
        handpicked ingredients, and authentic South Indian
        flavors that have delighted generations with warmth,
        tradition, and unforgettable taste.
      </motion.p>

      {/* Rating */}

      <motion.div
        initial={{
          opacity: 0,
          y: 25,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          delay: 1.6,
          duration: 0.7,
          ease,
        }}
        className="
          mt-8
          flex
          items-center
          gap-3
        "
      >
        <div className="flex gap-1">
          {[...Array(5)].map((_, index) => (
            <FaStar
              key={index}
              size={14}
              className="text-[#D4AF37]"
            />
          ))}
        </div>

        <p className="text-sm text-gray-400">
          Rated <span className="font-semibold text-white">4.9/5</span> by
          thousands of happy guests
        </p>
      </motion.div>

      {/* Buttons */}

      <motion.div
        initial={{
          opacity: 0,
          y: 30,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          delay: 1.9,
          duration: 0.8,
          ease,
        }}
        className="mt-10"
      >
        <HeroButtons />
      </motion.div>

      {/* Stats */}

      <motion.div
        initial={{
          opacity: 0,
          y: 30,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          delay: 2.2,
          duration: 0.8,
          ease,
        }}
        className="
          mt-14
          flex
          flex-wrap
          gap-10
        "
      >
        {stats.map((stat) => (
          <div key={stat.label}>
            <h3
              className="
                text-3xl
                font-bold
                text-[#D4AF37]
              "
            >
              {stat.value}
            </h3>

            <p
              className="
                mt-2
                text-xs
                uppercase
                tracking-[0.25em]
                text-gray-500
              "
            >
              {stat.label}
            </p>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default HeroContent;