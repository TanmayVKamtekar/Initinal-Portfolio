
import { motion } from "framer-motion";
import { FaGithub, FaArrowUpRightFromSquare } from "react-icons/fa6";

const Github = () => {
  return (
    <section
      id="github"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#F7F6F2] px-6 py-24"
    >
      {/* Background accents */}
      <div className="pointer-events-none absolute left-1/4 top-1/4 h-64 w-64 rounded-full bg-[#78947B]/10 blur-[110px]" />
      <div className="pointer-events-none absolute bottom-1/4 right-1/4 h-64 w-64 rounded-full bg-[#C18A62]/10 blur-[110px]" />

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative w-full max-w-3xl"
      >
        {/* Section heading */}
        <div className="mb-10 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#527765]">
            Open Source & Development
          </p>

          <h2 className="text-4xl font-bold tracking-tight text-[#26332D] sm:text-5xl">
            Explore My{" "}
            <span className="text-[#244B3D]">GitHub</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#59645D] sm:text-base">
            Take a look at my projects, experiments, and contributions as I
            continue learning and building.
          </p>
        </div>

        {/* GitHub card */}
        <motion.div
          whileHover={{ y: -5 }}
          transition={{ duration: 0.3 }}
          className="
            rounded-3xl border border-[#26332D]/10
            bg-white p-8 text-center shadow-[0_15px_45px_rgba(38,51,45,0.06)]
            sm:p-12
          "
        >
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-[#EAECE5] text-[#244B3D]">
            <FaGithub className="text-5xl" />
          </div>

          <h3 className="text-2xl font-bold text-[#26332D]">
            Tanmay V. Kamtekar
          </h3>

          <p className="mt-2 text-sm text-[#818980]">
            <span className="font-medium text-[#527765]">@TanmayVKamtekar</span>
          </p>

          <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-[#59645D]">
            Interested in full-stack development, React, MERN stack, and
            building practical web applications.
          </p>

          <a
            href="https://github.com/TanmayVKamtekar"
            target="_blank"
            rel="noopener noreferrer"
            className="
              mt-8 inline-flex items-center justify-center gap-3
              rounded-xl bg-[#244B3D] px-7 py-3.5
              text-sm font-semibold text-white
              transition-all duration-300
              hover:-translate-y-1 hover:bg-[#193B30]
              hover:shadow-[0_10px_25px_rgba(36,75,61,0.2)]
            "
          >
            <FaGithub className="text-lg" />
            Visit GitHub Profile
            <FaArrowUpRightFromSquare className="text-xs" />
          </a>
        </motion.div>

        {/* Bottom note */}
        <p className="mt-7 text-center text-xs tracking-wide text-[#818980]">
          Code. Learn. Build. Repeat.
          <span className="ml-2 text-[#C18A62]">✦</span>
        </p>
      </motion.div>
    </section>
  );
};

export default Github;
