
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import {
  FaGithub,
  FaLinkedin,
  FaDownload,
} from "react-icons/fa";
import { HiArrowUpRight } from "react-icons/hi2";
import { Link } from "react-scroll";

import profile from "../../assets/images/profile.png";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-[88vh] overflow-hidden bg-[#F7F6F2] pt-24 lg:pt-20"
    >
      {/* Background */}
      <div className="pointer-events-none absolute left-[10%] top-10 h-[320px] w-[320px] rounded-full bg-[#78947B]/[0.12] blur-[120px]" />

      <div className="pointer-events-none absolute right-[8%] top-[28%] h-[280px] w-[280px] rounded-full bg-[#C18A62]/[0.10] blur-[110px]" />

      <div className="pointer-events-none absolute bottom-[-120px] left-1/2 h-[300px] w-[500px] -translate-x-1/2 rounded-full bg-[#244B3D]/[0.06] blur-[120px]" />

      <div className="pointer-events-none absolute left-1/2 top-0 hidden h-full w-px bg-[#26332D]/[0.04] lg:block" />

      {/* Main Content */}
      <div className="relative mx-auto flex min-h-[88vh] max-w-6xl items-center px-6 lg:px-8">
        <div className="grid w-full items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, ease: "easeOut" }}
            className="max-w-2xl"
          >
            {/* Small Label */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.45 }}
              className="mb-6 flex items-center gap-3"
            >
              <span className="h-px w-10 bg-gradient-to-r from-[#244B3D] to-[#C18A62]" />

              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#527765]">
                Full Stack Web Developer
              </span>
            </motion.div>

            {/* Availability */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.18, duration: 0.45 }}
              className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-[#244B3D]/10 bg-white/75 px-4 py-2 shadow-sm backdrop-blur-md"
            >
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-600" />

              <span className="text-xs font-medium text-[#59645D] sm:text-sm">
                Open to Full Stack Opportunities
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.55 }}
              className="text-5xl font-black leading-[0.96] tracking-[-0.04em] text-[#26332D] sm:text-6xl lg:text-7xl"
            >
              Building digital

              <span className="block bg-gradient-to-r from-[#26332D] via-[#527765] to-[#78947B] bg-clip-text text-transparent">
                experiences.
              </span>
            </motion.h1>

            {/* Name */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.45 }}
              className="mt-6 text-lg font-medium text-[#59645D] sm:text-xl"
            >
              I'm{" "}
              <span className="bg-gradient-to-r from-[#244B3D] via-[#527765] to-[#C18A62] bg-clip-text font-bold text-transparent">
                Tanmay Kamtekar
              </span>.
            </motion.p>

            {/* Typing Role */}
            <div className="mt-4 min-h-[34px] text-xl font-semibold text-[#35483D] sm:text-2xl">
              <TypeAnimation
                sequence={[
                  "Full Stack Developer",
                  1800,
                  "MERN Stack Developer",
                  1800,
                  "React Developer",
                  1800,
                ]}
                speed={45}
                repeat={Infinity}
              />
            </div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.5 }}
              className="mt-6 max-w-xl text-base leading-7 text-[#59645D] sm:text-[17px]"
            >
              I build modern web applications with React, Node.js, Express,
              and MongoDB, focusing on clean interfaces, practical
              functionality, and scalable solutions.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.5 }}
              className="mt-8 flex flex-col gap-3 sm:flex-row"
            >
              <Link
                to="projects"
                smooth
                duration={600}
                offset={-80}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#244B3D] px-6 py-3.5 font-semibold text-white shadow-lg shadow-[#244B3D]/15 transition-all duration-300 hover:-translate-y-1 hover:bg-[#193B30] hover:shadow-[0_12px_35px_rgba(36,75,61,0.22)] active:scale-95 sm:w-[185px]"
              >
                View My Work
                <HiArrowUpRight className="text-lg" />
              </Link>

              <a
                href="/TanmayKamtekarresume.pdf"
                download="Tanmay_Kamtekar_Resume.pdf"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#244B3D]/15 bg-white px-6 py-3.5 font-semibold text-[#26332D] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#244B3D]/30 hover:bg-[#EAECE5] hover:shadow-lg active:scale-95 sm:w-[185px]"
              >
                <FaDownload />
                Download Resume
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="mt-7 flex flex-wrap items-center gap-4"
            >
              <a
                href="https://github.com/TanmayVKamtekar"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-[#26332D]/15 bg-white text-xl text-black shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#244B3D]/30 hover:bg-[#EAECE5] hover:text-[#244B3D]"
              >
                <FaGithub />
              </a>

              <a
                href="https://www.linkedin.com/in/tanmay-kamtekar-644996371/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-[#26332D]/15 bg-white text-xl text-black shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#244B3D]/30 hover:bg-[#EAECE5] hover:text-[#244B3D]"
              >
                <FaLinkedin />
              </a>

              <span className="ml-2 text-sm font-semibold text-black">
                Based in Mumbai, India
              </span>
            </motion.div>
          </motion.div>

          {/* Right Content — Profile */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.85, ease: "easeOut" }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative flex h-[340px] w-[340px] items-center justify-center sm:h-[390px] sm:w-[390px]">

              {/* Ambient Glow */}
              <div className="absolute h-[240px] w-[240px] rounded-full bg-gradient-to-br from-[#78947B]/25 via-transparent to-[#C18A62]/20 blur-[80px]" />

              {/* Primary Orbit */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 26,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute h-[300px] w-[300px] rounded-full border border-[#244B3D]/10 sm:h-[350px] sm:w-[350px]"
              >
                <span className="absolute -right-1 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-[#527765] shadow-[0_0_14px_rgba(82,119,101,0.5)]" />
              </motion.div>

              {/* Secondary Orbit */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{
                  duration: 34,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute h-[275px] w-[275px] rounded-full border border-[#C18A62]/20 sm:h-[320px] sm:w-[320px]"
              >
                <span className="absolute -left-1 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-[#C18A62] shadow-[0_0_12px_rgba(193,138,98,0.5)]" />
              </motion.div>

              {/* Profile Card */}
              <div className="relative z-10 rounded-[2rem] border border-[#26332D]/10 bg-white/80 p-3 shadow-[0_25px_80px_rgba(38,51,45,0.15)] backdrop-blur-xl sm:p-4">
                <motion.img
                  src={profile}
                  alt="Tanmay Kamtekar"
                  animate={{ y: [0, -5, 0] }}
                  transition={{
                    duration: 4.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="h-[235px] w-[235px] rounded-[1.5rem] border border-[#26332D]/10 object-cover sm:h-[275px] sm:w-[275px]"
                />

                {/* Image Overlay */}
                <div className="pointer-events-none absolute inset-3 rounded-[1.5rem] bg-gradient-to-t from-black/15 via-transparent to-white/[0.08] sm:inset-4" />
              </div>

              {/* Floating Info */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{
                  opacity: 1,
                  y: [0, -5, 0],
                }}
                transition={{
                  opacity: {
                    delay: 0.8,
                    duration: 0.5,
                  },
                  y: {
                    delay: 1,
                    duration: 3.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                }}
                className="absolute bottom-1 left-0 z-20 rounded-xl border border-[#26332D]/10 bg-white/95 px-3.5 py-2.5 shadow-[0_12px_35px_rgba(38,51,45,0.12)] backdrop-blur-xl sm:bottom-4 sm:left-2"
              >
                <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#818980]">
                  Currently
                </p>

                <p className="mt-1 text-xs font-bold text-[#26332D] sm:text-sm">
                  Building MERN Applications
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Transition */}
      <div className="pointer-events-none absolute bottom-0 left-0 h-20 w-full bg-gradient-to-t from-[#F7F6F2] to-transparent" />
    </section>
  );
};

export default Hero;
