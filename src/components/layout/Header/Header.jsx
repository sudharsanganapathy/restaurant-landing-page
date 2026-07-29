import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import Container from "../../common/Container";

import Logo from "./Logo";
import NavLinks from "./NavLinks";
import ReserveButton from "./ReserveButton";
import ScrollProgress from "./ScrollProgress";
import MobileMenu from "./MobileMenu";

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
    <>
      <ScrollProgress />

      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          duration: 0.8,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="
          fixed
          top-5
          inset-x-0
          z-50
        "
      >
        <Container>
          <motion.div
            animate={{
              height: scrolled ? 72 : 86,
            }}
            transition={{
              duration: 0.5,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={`
              relative
              flex
              items-center
              justify-between
              rounded-[28px]
              border
              border-[#D4AF37]/15
              backdrop-blur-3xl
              transition-all
              duration-500

              ${
                scrolled
                  ? "bg-[#0D0D0D]/90 shadow-[0_30px_80px_rgba(0,0,0,.55)]"
                  : "bg-[#0D0D0D]/80 shadow-[0_20px_60px_rgba(0,0,0,.45)]"
              }
            `}
          >
            {/* Left */}
            <div className="flex w-[280px] items-center pl-8">
              <Logo />
            </div>

            {/* Center */}
            <div className="absolute left-1/2 hidden -translate-x-1/2 lg:block">
              <NavLinks />
            </div>

            {/* Right */}
            <div className="hidden w-[280px] justify-end pr-8 lg:flex">
              <ReserveButton />
            </div>

            {/* Mobile */}
            <div className="flex items-center pr-6 lg:hidden">
              <MobileMenu />
            </div>
          </motion.div>
        </Container>
      </motion.header>
    </>
  );
};

export default Header;