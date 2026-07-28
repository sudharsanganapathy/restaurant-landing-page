import { motion, useScroll } from "framer-motion";

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      style={{
        scaleX: scrollYProgress,
        transformOrigin: "0%",
      }}
      className="
        fixed
        top-0
        left-0
        z-[999]
        h-[3px]
        w-full
        bg-[#D4AF37]
      "
    />
  );
};

export default ScrollProgress;