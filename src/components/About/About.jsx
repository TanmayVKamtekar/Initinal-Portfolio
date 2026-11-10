
import { motion } from "framer-motion";
import {
  FaCode,
  FaBriefcase,
  FaGraduationCap,
  FaLayerGroup,
} from "react-icons/fa";

const stats = [
  {
    value: "3+",
    label: "Featured Projects",
    icon: FaCode,
  },
  {
    value: "1",
    label: "Client Internship",
    icon: FaBriefcase,
  },
  {
    value: "MERN",
    label: "Primary Stack",
    icon: FaLayerGroup,
  },
  {
    value: "7.83",
    label: "B.Sc. CGPI",
    icon: FaGraduationCap,
  },
];

const About = () => {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#F7F6F2] py-24 sm:py-28"
    >
      {/* Background accents */}
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#78947B]/10 blur-[130px]" />

      <div className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-[#C18A62]/10 blur-[130px]" />

      <div className="relative mx-auto max-w-6xl px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-10 bg-gradient-to-r from-[#244B3D] to-[#C18A62]" />

            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#527765]">
              About Me
            </span>
          </div>

          <h2 className="max-w-3xl text-4xl font-bold tracking-[-0.03em] text-[#26332D] sm:text-5xl">
            Building with curiosity,
            <span className="block text-[#527765]">
              learning with purpose.
            </span>
          </h2>
        </motion.div>

        {/* Main Content */}
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">

          {/* Left — Story */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-lg leading-8 text-[#59645D]">
              I'm a{" "}
              <span className="font-semibold text-[#244B3D]">
                Full Stack Web Developer
              </span>{" "}
              focused on building responsive, practical and user-focused web
              applications.
            </p>

            <p className="mt-6 text-base leading-8 text-[#59645D]">
              My primary stack is MERN, and I enjoy working across the
              frontend and backend — from designing React interfaces to
              building REST APIs, authentication systems and real-time
              functionality with Socket.IO.
            </p>

            <p className="mt-6 text-base leading-8 text-[#59645D]">
              During my internship at{" "}
              <span className="font-semibold text-[#244B3D]">
                V-Arts Services Pvt. Ltd.
              </span>
              , I contributed to a live client website, working with
              WordPress, Elementor, Fancy Product Designer, custom CSS,
              debugging and frontend improvements.
            </p>

            <p className="mt-6 text-base leading-8 text-[#59645D]">
              I'm continuously expanding my knowledge through projects,
              hands-on development and learning modern software engineering
              practices.
            </p>

            {/* Personal Principle */}
            <div className="mt-8 flex items-center gap-3 border-l-2 border-[#C18A62]/60 pl-4">
              <span className="h-2 w-2 rounded-full bg-[#527765]" />

              <p className="text-sm font-semibold text-[#244B3D]">
                Build. Learn. Improve. Repeat.
              </p>
            </div>
          </motion.div>

          {/* Right — Developer Snapshot */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="
              rounded-3xl border border-[#26332D]/10
              bg-white p-6
              shadow-[0_15px_45px_rgba(38,51,45,0.05)]
              sm:p-8
            "
          >
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#818980]">
                Developer Snapshot
              </p>

              <FaLayerGroup className="text-lg text-[#527765]" />
            </div>

            <div className="mt-7 space-y-6">

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#818980]">
                  Primary Focus
                </p>

                <p className="mt-2 text-lg font-semibold text-[#26332D]">
                  Full Stack Web Development
                </p>
              </div>

              <div className="border-t border-[#26332D]/10 pt-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#818980]">
                  Core Stack
                </p>

                <p className="mt-2 text-lg font-semibold leading-7 text-[#26332D]">
                  React · Node.js · Express · MongoDB
                </p>
              </div>

              <div className="border-t border-[#26332D]/10 pt-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#818980]">
                  Real-World Experience
                </p>

                <p className="mt-2 text-lg font-semibold text-[#26332D]">
                  Live Client WordPress Project
                </p>
              </div>

              <div className="border-t border-[#26332D]/10 pt-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#818980]">
                  Current Goal
                </p>

                <p className="mt-2 text-lg font-semibold text-[#26332D]">
                  Grow as a Full Stack Developer
                </p>
              </div>
            </div>

            {/* Decorative accent */}
            <div className="mt-8 h-1 w-16 rounded-full bg-gradient-to-r from-[#244B3D] to-[#C18A62]" />
          </motion.div>
        </div>

        {/* Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="mt-16 grid grid-cols-2 border-y border-[#26332D]/10 sm:grid-cols-4"
        >
          {stats.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.08,
                }}
                className="
                  group border-r border-[#26332D]/10
                  px-5 py-8 last:border-r-0
                  sm:px-6
                "
              >
                <Icon className="text-lg text-[#527765] transition-all duration-300 group-hover:-translate-y-1 group-hover:text-[#244B3D]" />

                <p className="mt-4 text-2xl font-bold tracking-tight text-[#26332D] sm:text-3xl">
                  {item.value}
                </p>

                <p className="mt-2 text-xs leading-5 text-[#818980] sm:text-sm">
                  {item.label}
                </p>

                <div className="mt-4 h-0.5 w-8 rounded-full bg-[#C18A62]/60 transition-all duration-300 group-hover:w-12" />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default About;
