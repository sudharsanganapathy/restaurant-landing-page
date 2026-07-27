import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import Container from "../../common/Container";
import Logo from "./Logo";
import NavLinks from "./NavLinks";
import ReserveButton from "./ReserveButton";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    // <motion.header
    //   initial={{ y: -80, opacity: 0 }}
    //   animate={{ y: 0, opacity: 1 }}
    //   transition={{ duration: 0.8 }}
    //   className="fixed top-5 left-0 z-50 w-full"
    // >
    //   <Container>
    //     <motion.div
    //       animate={{
    //         height: scrolled ? 72 : 88,
    //       }}
    //       transition={{ duration: 0.4 }}
    //       className={`
    //         relative
    //         flex
    //         items-center
    //         justify-between

    //         rounded-[26px]
    //         border
    //         border-white/10

    //         px-8
    //         lg:px-10
    //         xl:px-12

    //         backdrop-blur-3xl
    //         transition-all
    //         duration-500

    //         ${
    //           scrolled
    //             ? "bg-black/70 shadow-[0_20px_70px_rgba(0,0,0,.45)]"
    //             : "bg-black/35"
    //         }
    //       `}
    //     >
    //       {/* Left */}
    //       <Logo />

    //       {/* Perfect Center */}
    //       <div className="absolute left-1/2 -translate-x-1/2 hidden lg:block">
    //         <NavLinks />
    //       </div>

    //       {/* Right */}
    //       <ReserveButton />
    //     </motion.div>
    //   </Container>
    // </motion.header>
    <motion.header
  className="fixed top-6 left-1/2 -translate-x-1/2 z-50"
>
  <motion.div
    className="
      w-[1450px]
      max-w-[92vw]

      h-[88px]

      rounded-[28px]

      border border-white/10

      bg-black/45

      backdrop-blur-3xl

      shadow-[0_20px_80px_rgba(0,0,0,.45)]

      px-12

      flex

      items-center

      justify-between
    "
  >

      <Logo />

      <div
        className="
          absolute

          left-1/2

          -translate-x-1/2
        "
      >
          <NavLinks />
      </div>

      <ReserveButton />

  </motion.div>
</motion.header>
  );
};

export default Header;