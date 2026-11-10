
import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
  FaDownload,
} from "react-icons/fa";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";

import { contactInfo } from "../../data/contact";

const icons = {
  Email: FaEnvelope,
  LinkedIn: FaLinkedin,
  GitHub: FaGithub,
  Location: FaMapMarkerAlt,
};

const Contact = () => {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#F7F6F2] py-24 sm:py-28"
    >
      {/* Background Accents */}

      <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#78947B]/[0.12] via-[#C18A62]/[0.07] to-[#78947B]/[0.12] blur-[150px]" />

      <div className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-[#244B3D]/[0.06] blur-[130px]" />

      <div className="relative mx-auto max-w-6xl px-6 lg:px-8">

        {/* ================= MAIN CTA ================= */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65 }}
          className="border-y border-[#26332D]/10 py-16 sm:py-20"
        >
          {/* Label */}

          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-10 bg-gradient-to-r from-[#244B3D] to-[#C18A62]" />

            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#527765]">
              Contact
            </span>
          </div>

          {/* Heading */}

          <h2 className="max-w-4xl text-5xl font-bold leading-[1.02] tracking-[-0.04em] text-[#26332D] sm:text-6xl lg:text-7xl">
            Let&apos;s build something

            <span className="block bg-gradient-to-r from-[#26332D] via-[#527765] to-[#78947B] bg-clip-text text-transparent">
              worth shipping.
            </span>
          </h2>

          {/* Description */}

          <p className="mt-7 max-w-2xl text-base leading-8 text-[#59645D] sm:text-lg">
            I&apos;m open to Full Stack, React, and Web Development
            opportunities. Whether it&apos;s an internship, collaboration, or a
            project idea, I&apos;d be happy to connect.
          </p>

          {/* CTA Buttons */}

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="mailto:tkworkspace12@gmail.com"
              className="
                inline-flex w-full items-center justify-center gap-2
                rounded-xl bg-[#244B3D]
                px-6 py-3.5
                font-semibold text-white
                shadow-lg shadow-[#244B3D]/15
                transition-all duration-300
                hover:-translate-y-1
                hover:bg-[#193B30]
                hover:shadow-[0_14px_35px_rgba(36,75,61,0.22)]
                active:scale-95
                sm:w-auto
              "
            >
              <FaEnvelope />
              Email Me
            </a>

            <a
              href="/TanmayKamtekarresume.pdf"
              download="Tanmay_Kamtekar_Resume.pdf"
              className="
                inline-flex w-full items-center justify-center gap-2
                rounded-xl border border-[#244B3D]/15
                bg-white px-6 py-3.5
                font-semibold text-[#26332D]
                shadow-sm
                transition-all duration-300
                hover:-translate-y-1
                hover:border-[#244B3D]/30
                hover:bg-[#EAECE5]
                active:scale-95
                sm:w-auto
              "
            >
              <FaDownload />
              Download Resume
            </a>
          </div>
        </motion.div>

        {/* ================= CONTACT LINKS ================= */}

        <div className="grid gap-4 py-10 sm:grid-cols-2 lg:grid-cols-4">
          {contactInfo.map((item, index) => {
            const Icon = icons[item.title];

            if (!Icon) {
              return null;
            }

            const content = (
              <>
                <div
                  className="
                    flex h-10 w-10 shrink-0 items-center justify-center
                    rounded-xl border border-[#244B3D]/10
                    bg-[#EAECE5]
                    text-[#527765]
                    transition duration-300
                    group-hover:border-[#244B3D]/20
                    group-hover:bg-[#244B3D]
                    group-hover:text-white
                  "
                >
                  <Icon className="text-sm" />
                </div>

                <div className="min-w-0">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#818980]">
                    {item.title}
                  </p>

                  <p className="mt-2 break-words text-sm font-medium text-[#35483D] transition group-hover:text-[#244B3D]">
                    {item.value}
                  </p>
                </div>

                {item.link && item.title !== "Email" && (
                  <FaArrowUpRightFromSquare className="ml-auto shrink-0 text-xs text-[#A5AEA3] transition group-hover:text-[#244B3D]" />
                )}
              </>
            );

            if (!item.link) {
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.06,
                  }}
                  className="
                    group flex items-center gap-4
                    rounded-2xl border border-[#26332D]/[0.08]
                    bg-white p-4
                    shadow-sm
                    transition-all duration-300
                    hover:-translate-y-1
                    hover:border-[#244B3D]/20
                    hover:shadow-[0_12px_30px_rgba(38,51,45,0.07)]
                  "
                >
                  {content}
                </motion.div>
              );
            }

            return (
              <motion.a
                key={item.title}
                href={item.link}
                target={
                  item.link.startsWith("http") ? "_blank" : undefined
                }
                rel={
                  item.link.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.06,
                }}
                whileHover={{ y: -3 }}
                className="
                  group flex items-center gap-4
                  rounded-2xl border border-[#26332D]/[0.08]
                  bg-white p-4
                  shadow-sm
                  transition-all duration-300
                  hover:border-[#244B3D]/20
                  hover:bg-white
                  hover:shadow-[0_12px_30px_rgba(38,51,45,0.08)]
                "
              >
                {content}
              </motion.a>
            );
          })}
        </div>

        {/* ================= AVAILABILITY ================= */}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="flex items-center gap-3 border-t border-[#26332D]/10 pt-8"
        >
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-600" />

          <p className="text-sm font-medium text-[#818980]">
            Currently open to internship and entry-level opportunities.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
