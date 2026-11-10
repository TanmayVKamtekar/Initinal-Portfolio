
import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowUp,
} from "react-icons/fa";

const Footer = () => {
  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative overflow-hidden border-t border-[#26332D]/10 bg-[#F7F6F2]">
      {/* Subtle background accents */}
      <div className="pointer-events-none absolute left-1/4 top-0 h-64 w-64 rounded-full bg-[#78947B]/10 blur-[110px]" />

      <div className="pointer-events-none absolute bottom-0 right-1/4 h-64 w-64 rounded-full bg-[#C18A62]/10 blur-[110px]" />

      <div className="relative mx-auto max-w-6xl px-6 py-12 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {/* Top row */}
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            {/* Brand */}
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={scrollTop}
                aria-label="Back to top"
                className="
                  flex h-10 w-10 shrink-0 items-center justify-center
                  rounded-xl bg-gradient-to-br from-[#244B3D] to-[#527765]
                  text-xs font-black text-white
                  shadow-sm transition-all duration-300
                  hover:-translate-y-1
                  hover:shadow-[0_8px_20px_rgba(36,75,61,0.2)]
                "
              >
                TK
              </button>

              <div>
                <p className="text-sm font-semibold text-[#26332D]">
                  Tanmay Kamtekar
                </p>

                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-[#818980]">
                  Full Stack Developer
                </p>
              </div>
            </div>

            {/* Social links */}
            <div className="flex items-center gap-2">
              <a
                href="https://github.com/TanmayVKamtekar"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="
                  flex h-10 w-10 items-center justify-center rounded-xl
                  border border-[#26332D]/10 bg-white
                  text-[#59645D] transition-all duration-300
                  hover:-translate-y-1 hover:border-[#244B3D]/30
                  hover:bg-[#EAECE5] hover:text-[#244B3D]
                "
              >
                <FaGithub />
              </a>

              <a
                href="https://www.linkedin.com/in/tanmay-kamtekar-644996371/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="
                  flex h-10 w-10 items-center justify-center rounded-xl
                  border border-[#26332D]/10 bg-white
                  text-[#59645D] transition-all duration-300
                  hover:-translate-y-1 hover:border-[#244B3D]/30
                  hover:bg-[#EAECE5] hover:text-[#244B3D]
                "
              >
                <FaLinkedin />
              </a>

              <a
                href="mailto:tkworkspace12@gmail.com"
                aria-label="Email"
                className="
                  flex h-10 w-10 items-center justify-center rounded-xl
                  border border-[#26332D]/10 bg-white
                  text-[#59645D] transition-all duration-300
                  hover:-translate-y-1 hover:border-[#C18A62]/40
                  hover:bg-[#C18A62]/10 hover:text-[#A66E49]
                "
              >
                <FaEnvelope />
              </a>
            </div>
          </div>

          {/* Bottom row */}
          <div className="mt-10 flex flex-col gap-3 border-t border-[#26332D]/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-[#818980]">
              © {new Date().getFullYear()} Tanmay Kamtekar. All rights
              reserved.
            </p>

            <p className="text-xs text-[#818980]">
              Built with{" "}
              <span className="font-medium text-[#244B3D]">React</span>
              {" · "}
              <span className="font-medium text-[#244B3D]">Tailwind CSS</span>
              {" · "}
              <span className="font-medium text-[#244B3D]">Framer Motion</span>
            </p>
          </div>
        </motion.div>
      </div>

      {/* Back to top */}
      <button
        type="button"
        onClick={scrollTop}
        aria-label="Back to top"
        className="
          fixed bottom-6 right-6 z-40
          flex h-11 w-11 items-center justify-center
          rounded-xl border border-[#26332D]/10
          bg-white/90 text-[#244B3D]
          shadow-lg backdrop-blur-xl
          transition-all duration-300
          hover:-translate-y-1
          hover:border-[#244B3D]/30
          hover:bg-[#244B3D]
          hover:text-white
          hover:shadow-[0_8px_20px_rgba(36,75,61,0.2)]
        "
      >
        <FaArrowUp className="text-sm" />
      </button>
    </footer>
  );
};

export default Footer;
