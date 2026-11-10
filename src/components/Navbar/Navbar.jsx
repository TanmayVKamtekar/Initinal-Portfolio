
import { useEffect, useState } from "react";
import { Link } from "react-scroll";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlineMenuAlt3, HiX } from "react-icons/hi";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";

const links = [
  { label: "About", target: "about" },
  { label: "Skills", target: "skills" },
  { label: "Experience", target: "experience" },
  { label: "Projects", target: "projects" },
  { label: "Education", target: "education" },
  { label: "Contact", target: "contact" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  // Shared smooth-scroll configuration
  const scrollSettings = {
    smooth: "easeInOutQuart",
    duration: 1000,
    offset: -85,
  };

  const navLinkClass = `
    cursor-pointer
    rounded-lg
    px-3
    py-2
    text-sm
    font-medium
    text-[#59645D]
    transition-all
    duration-200
    hover:bg-[#EAECE5]
    hover:text-[#244B3D]
  `;

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed left-0 top-0 z-50 w-full px-4 pt-4 sm:px-6"
    >
      <div
        className={`
          mx-auto flex max-w-6xl items-center justify-between
          rounded-2xl border px-4 py-3
          transition-all duration-300 sm:px-5
          ${
            scrolled
              ? "border-[#26332D]/10 bg-white/95 shadow-[0_12px_40px_rgba(38,51,45,0.10)] backdrop-blur-xl"
              : "border-[#26332D]/[0.07] bg-white/80 shadow-sm backdrop-blur-md"
          }
        `}
      >
        {/* LOGO / HOME */}
        <Link
          to="home"
          {...scrollSettings}
          onClick={closeMenu}
          className="cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <motion.div
              whileHover={{ scale: 1.05, rotate: 4 }}
              transition={{ duration: 0.2 }}
              className="
                flex h-9 w-9 items-center justify-center
                rounded-xl
                bg-gradient-to-br from-[#244B3D] to-[#78947B]
                text-xs font-black text-white
                shadow-[0_4px_15px_rgba(36,75,61,0.20)]
              "
            >
              TK
            </motion.div>

            <div className="hidden sm:block">
              <p className="text-sm font-bold tracking-tight text-[#26332D]">
                Tanmay Kamtekar
              </p>
              <p className="text-[10px] uppercase tracking-[0.18em] text-[#818980]">
                Full Stack Web Developer
              </p>
            </div>
          </div>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden items-center gap-1 md:flex">
          {links.map((item) => (
            <Link
              key={item.target}
              to={item.target}
              {...scrollSettings}
              spy
              activeClass="!bg-[#EAECE5] !text-[#244B3D] !font-semibold"
              className={navLinkClass}
            >
              {item.label}
            </Link>
          ))}

          {/* Resume */}
          <a
            href="/TanmayKamtekarresume.pdf"
            download="Tanmay_Kamtekar_Resume.pdf"
            className="
              ml-2 inline-flex items-center gap-1.5
              rounded-lg bg-[#244B3D]
              px-4 py-2
              text-sm font-semibold text-white
              shadow-sm
              transition-all duration-200
              hover:-translate-y-0.5
              hover:bg-[#193B30]
              hover:shadow-[0_8px_20px_rgba(36,75,61,0.18)]
              active:scale-95
            "
          >
            Resume
            <FaArrowUpRightFromSquare className="text-[10px]" />
          </a>
        </div>

        {/* MOBILE BUTTON */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          className="
            flex h-10 w-10 items-center justify-center
            rounded-xl border border-[#26332D]/10
            bg-[#F7F6F2]
            text-xl text-[#244B3D]
            transition-all
            hover:bg-[#EAECE5]
            md:hidden
          "
        >
          {menuOpen ? <HiX /> : <HiOutlineMenuAlt3 />}
        </button>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="
              mx-auto mt-2 max-w-6xl overflow-hidden
              rounded-2xl
              border border-[#26332D]/10
              bg-white/95
              shadow-[0_20px_50px_rgba(38,51,45,0.12)]
              backdrop-blur-xl
              md:hidden
            "
          >
            <div className="p-2">
              {/* Home */}
              <Link
                to="home"
                {...scrollSettings}
                onClick={closeMenu}
                className="
                  block cursor-pointer rounded-xl
                  px-4 py-3
                  text-sm font-medium text-[#59645D]
                  transition
                  hover:bg-[#EAECE5]
                  hover:text-[#244B3D]
                "
              >
                Home
              </Link>

              {/* Navigation Links */}
              {links.map((item) => (
                <Link
                  key={item.target}
                  to={item.target}
                  {...scrollSettings}
                  spy
                  activeClass="!bg-[#EAECE5] !text-[#244B3D] !font-semibold"
                  onClick={closeMenu}
                  className="
                    block cursor-pointer rounded-xl
                    px-4 py-3
                    text-sm font-medium text-[#59645D]
                    transition
                    hover:bg-[#EAECE5]
                    hover:text-[#244B3D]
                  "
                >
                  {item.label}
                </Link>
              ))}

              {/* Mobile Resume */}
              <a
                href="/TanmayKamtekarresume.pdf"
                download="Tanmay_Kamtekar_Resume.pdf"
                onClick={closeMenu}
                className="
                  mt-2 flex items-center justify-center gap-2
                  rounded-xl bg-[#244B3D]
                  px-4 py-3
                  text-sm font-semibold text-white
                  transition-all
                  hover:bg-[#193B30]
                  active:scale-[0.98]
                "
              >
                Download Resume
                <FaArrowUpRightFromSquare className="text-[10px]" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
