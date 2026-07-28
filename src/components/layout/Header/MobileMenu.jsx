import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { HiOutlineMenuAlt3 } from "react-icons/hi";
import { IoClose } from "react-icons/io5";
import { FiArrowRight } from "react-icons/fi";

const links = [
  { name: "Home", path: "/" },
  { name: "Menu", path: "/menu" },
  { name: "About", path: "/about" },
  { name: "Gallery", path: "/gallery" },
  { name: "Contact", path: "/contact" },
];

const MobileMenu = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [open]);

  return (
    <>
      {/* Hamburger */}
      <button
        onClick={() => setOpen(true)}
        className="
          text-white
          transition-all
          duration-300
          hover:text-[#D4AF37]
        "
      >
        <HiOutlineMenuAlt3 size={30} />
      </button>

      <AnimatePresence>
        {open && (
          <>
            {/* Overlay */}

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="
                fixed
                inset-0
                z-40
                bg-black/70
                backdrop-blur-md
              "
            />

            {/* Drawer */}

            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{
                duration: 0.5,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="
                fixed
                right-0
                top-0
                z-50
                flex
                h-screen
                w-full
                max-w-[380px]
                flex-col
                bg-[#0D0D0D]
                border-l
                border-[#D4AF37]/20
                px-8
                py-8
                shadow-[-25px_0_80px_rgba(0,0,0,.45)]
              "
            >
              {/* Close */}

              <div className="flex justify-end">
                <button
                  onClick={() => setOpen(false)}
                  className="
                    rounded-full
                    p-2
                    text-white
                    transition-all
                    duration-300
                    hover:bg-[#D4AF37]
                    hover:text-black
                  "
                >
                  <IoClose size={28} />
                </button>
              </div>

              {/* Brand */}

              <div className="mt-12 text-center">
                <h2
                  className="
                    font-serif
                    text-4xl
                    text-white
                  "
                >
                  Pushpavalli
                </h2>

                <div className="mt-4 flex items-center justify-center gap-3">
                  <div className="h-px w-10 bg-[#D4AF37]/60" />

                  <span
                    className="
                      text-[11px]
                      uppercase
                      tracking-[0.6em]
                      text-[#D4AF37]
                    "
                  >
                    Kitchen
                  </span>

                  <div className="h-px w-10 bg-[#D4AF37]/60" />
                </div>
              </div>

              {/* Navigation */}

              <div className="mt-16 flex flex-col items-center gap-8">
                {links.map((link, index) => (
                  <motion.div
                    key={link.name}
                    initial={{
                      opacity: 0,
                      x: 30,
                    }}
                    animate={{
                      opacity: 1,
                      x: 0,
                    }}
                    transition={{
                      delay: index * 0.08,
                    }}
                  >
                    <NavLink
                      to={link.path}
                      onClick={() => setOpen(false)}
                      className={({ isActive }) =>
                        `
                        text-2xl
                        font-medium
                        tracking-wide
                        transition-all
                        duration-300

                        ${
                          isActive
                            ? "text-[#D4AF37]"
                            : "text-white hover:text-[#D4AF37]"
                        }
                      `
                      }
                    >
                      {link.name}
                    </NavLink>
                  </motion.div>
                ))}
              </div>

              <div className="flex-1" />

              {/* CTA */}

              <button
                className="
                  flex
                  items-center
                  justify-center
                  gap-2
                  rounded-full
                  bg-gradient-to-r
                  from-[#C89B2C]
                  via-[#D4AF37]
                  to-[#F2D06B]
                  py-4
                  font-semibold
                  text-black
                  shadow-[0_15px_40px_rgba(212,175,55,.30)]
                  transition-all
                  duration-300
                  hover:scale-105
                "
              >
                Reserve Table

                <FiArrowRight />
              </button>

              {/* Footer */}

              <div className="mt-8 border-t border-[#D4AF37]/15 pt-6 text-center">
                <p className="text-sm text-gray-400">
                  Authentic South Indian Cuisine
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default MobileMenu;