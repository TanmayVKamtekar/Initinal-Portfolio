
import { motion } from "framer-motion";
import {
  FaGraduationCap,
  FaCalendarAlt,
} from "react-icons/fa";

import { education } from "../../data/education";

const Education = () => {
  return (
    <section
      id="education"
      className="relative overflow-hidden bg-[#F7F6F2] py-24 sm:py-28"
    >
      {/* Background Accents */}

      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#78947B]/[0.10] blur-[130px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#C18A62]/[0.08] blur-[130px]" />

      <div className="relative mx-auto max-w-6xl px-6 lg:px-8">

        {/* ================= HEADER ================= */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-10 bg-gradient-to-r from-[#244B3D] to-[#C18A62]" />

            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#527765]">
              Education
            </span>
          </div>

          <h2 className="text-4xl font-bold tracking-[-0.03em] text-[#26332D] sm:text-5xl">
            Academic background.
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-7 text-[#59645D] sm:text-lg">
            My academic journey has given me a foundation in computer science,
            software development, problem solving, and technology.
          </p>
        </motion.div>

        {/* ================= EDUCATION ================= */}

        <div className="mt-14">

          {/* Primary Education */}

          {education.slice(0, 2).map((item, index) => (
            <motion.article
              key={`${item.degree}-${index}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-70px" }}
              transition={{
                duration: 0.6,
                delay: index * 0.08,
              }}
              className="
                mb-5
                rounded-3xl
                border border-[#26332D]/[0.08]
                bg-white
                p-6
                shadow-sm
                transition-all
                duration-300
                hover:-translate-y-1
                hover:border-[#244B3D]/20
                hover:shadow-[0_15px_40px_rgba(38,51,45,0.08)]
                sm:p-8
              "
            >
              <div className="grid gap-7 lg:grid-cols-[100px_1fr_auto] lg:items-start">

                {/* Icon */}

                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#244B3D]/10 bg-[#EAECE5] text-[#244B3D]">
                    <FaGraduationCap className="text-lg" />
                  </div>
                </div>

                {/* Main Content */}

                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#527765]">
                      {item.status === "Currently Pursuing"
                        ? "Current"
                        : "Completed"}
                    </span>

                    <span className="h-1 w-1 rounded-full bg-[#C18A62]" />

                    <span className="text-xs font-medium text-[#818980]">
                      {item.duration}
                    </span>
                  </div>

                  <h3 className="mt-3 text-2xl font-bold tracking-tight text-[#26332D] sm:text-3xl">
                    {item.degree}
                  </h3>

                  <p className="mt-1 text-base font-semibold text-[#527765]">
                    {item.specialization}
                  </p>

                  <p className="mt-3 text-sm text-[#818980]">
                    {item.institute || "Institution details to be updated"}
                  </p>

                  {/* CGPA */}

                  {item.cgpa !== "-" && item.cgpa && (
                    <div className="mt-6">
                      <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#818980]">
                        Academic Score
                      </span>

                      <p className="mt-1 text-lg font-bold text-[#244B3D]">
                        {item.cgpa}
                      </p>
                    </div>
                  )}

                  {/* Coursework */}

                  {item.subjects?.filter(Boolean).length > 0 && (
                    <div className="mt-6 flex flex-wrap gap-2">
                      {item.subjects
                        .filter(Boolean)
                        .slice(0, 4)
                        .map((subject) => (
                          <span
                            key={subject}
                            className="
                              rounded-lg
                              border border-[#244B3D]/10
                              bg-[#EAECE5]
                              px-3 py-1.5
                              text-xs font-medium
                              text-[#527765]
                              transition-colors
                              hover:bg-[#244B3D]
                              hover:text-white
                            "
                          >
                            {subject}
                          </span>
                        ))}
                    </div>
                  )}
                </div>

                {/* Date */}

                <div className="hidden lg:block">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#818980]">
                    <FaCalendarAlt className="text-[#C18A62]" />
                    {item.duration}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}

          {/* ================= EARLIER EDUCATION ================= */}

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-10"
          >
            <div className="mb-6 flex items-center gap-3">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#818980]">
                Earlier Education
              </span>

              <span className="h-px flex-1 bg-[#26332D]/10" />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {education.slice(2).map((item, index) => (
                <motion.div
                  key={`${item.degree}-${index}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.08,
                  }}
                  className="
                    rounded-2xl
                    border border-[#26332D]/[0.08]
                    bg-white
                    p-5
                    shadow-sm
                    transition-all
                    duration-300
                    hover:-translate-y-1
                    hover:border-[#244B3D]/20
                    hover:shadow-[0_12px_30px_rgba(38,51,45,0.07)]
                  "
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-medium text-[#818980]">
                        {item.duration}
                      </p>

                      <h3 className="mt-2 text-base font-bold text-[#26332D]">
                        {item.degree}
                      </h3>

                      <p className="mt-1 text-sm font-medium text-[#527765]">
                        {item.specialization}
                      </p>

                      <p className="mt-2 text-xs text-[#818980]">
                        {item.institute}
                      </p>
                    </div>

                    {item.cgpa !== "-" && item.cgpa && (
                      <span className="shrink-0 rounded-lg border border-[#244B3D]/10 bg-[#EAECE5] px-2.5 py-1.5 text-xs font-semibold text-[#244B3D]">
                        {item.cgpa}
                      </span>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Education;
