
import { motion } from "framer-motion";
import {
  FaBriefcase,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import { MdDateRange } from "react-icons/md";

import { experiences } from "../../data/experience";

const Experience = () => {
  return (
    <section
      id="experience"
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
              Experience
            </span>
          </div>

          <h2 className="text-4xl font-bold tracking-[-0.03em] text-[#26332D] sm:text-5xl">
            Where I gained real-world experience.
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-7 text-[#59645D] sm:text-lg">
            Hands-on development experience through live client work,
            collaboration, debugging, and practical web development.
          </p>
        </motion.div>

        {/* ================= EXPERIENCE ================= */}

        <div className="mt-14">
          {experiences.map((exp, index) => (
            <motion.article
              key={`${exp.company}-${index}`}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-70px" }}
              transition={{
                duration: 0.65,
                delay: index * 0.1,
              }}
              className="relative"
            >
              <div className="grid lg:grid-cols-[170px_1fr] lg:gap-10">

                {/* ================= LEFT META ================= */}

                <div className="relative pb-8 lg:pb-0">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#244B3D]/10 bg-[#EAECE5] text-[#244B3D]">
                      <FaBriefcase className="text-sm" />
                    </div>

                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#818980]">
                        Internship
                      </p>

                      <p className="mt-1 text-sm font-semibold text-[#35483D]">
                        {exp.duration}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex items-start gap-2 text-xs leading-5 text-[#818980] lg:pl-1">
                    <FaMapMarkerAlt className="mt-0.5 shrink-0 text-[#C18A62]" />
                    {exp.location}
                  </div>

                  {/* Timeline */}
                  <div className="absolute left-5 top-14 hidden h-[calc(100%-42px)] w-px bg-gradient-to-b from-[#527765]/40 to-transparent lg:block" />
                </div>

                {/* ================= MAIN CONTENT ================= */}

                <div className="border-t border-[#26332D]/10 pt-8 lg:border-t-0 lg:pt-0">
                  <div className="
                    rounded-3xl
                    border border-[#26332D]/[0.08]
                    bg-white
                    p-6
                    shadow-sm
                    transition-all duration-300
                    hover:-translate-y-1
                    hover:border-[#244B3D]/20
                    hover:shadow-[0_15px_40px_rgba(38,51,45,0.08)]
                    sm:p-8 lg:p-9
                  ">

                    {/* Company + Role */}

                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <p className="text-sm font-bold text-[#527765]">
                          {exp.company}
                        </p>

                        <h3 className="mt-2 text-2xl font-bold tracking-tight text-[#26332D] sm:text-3xl">
                          {exp.role}
                        </h3>
                      </div>

                      <span className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-700/15 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                        Client-facing experience
                      </span>
                    </div>

                    {/* Description */}

                    <p className="mt-6 max-w-3xl text-sm leading-7 text-[#59645D] sm:text-base">
                      {exp.description}
                    </p>

                    {/* Contributions */}

                    <div className="mt-8">
                      <div className="flex items-center gap-3">
                        <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#818980]">
                          Key Contributions
                        </h4>

                        <span className="h-px flex-1 bg-[#26332D]/10" />
                      </div>

                      <div className="mt-5 grid gap-x-10 gap-y-3 sm:grid-cols-2">
                        {exp.responsibilities.map((item) => (
                          <div
                            key={item}
                            className="flex items-start gap-3 text-sm leading-6 text-[#59645D]"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#527765]" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Technologies */}

                    <div className="mt-8 border-t border-[#26332D]/10 pt-7">
                      <div className="flex items-center gap-3">
                        <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#818980]">
                          Technologies
                        </h4>

                        <span className="h-px flex-1 bg-[#26332D]/10" />
                      </div>

                      <div className="mt-4 flex flex-wrap gap-2.5">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="
                              rounded-lg
                              border border-[#244B3D]/10
                              bg-[#EAECE5]
                              px-3 py-2
                              text-xs font-semibold
                              text-[#527765]
                              transition duration-300
                              hover:border-[#244B3D]/25
                              hover:bg-[#244B3D]
                              hover:text-white
                            "
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Client Project */}

                    <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-[#26332D]/[0.08] bg-[#F7F6F2] p-4 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="text-sm font-bold text-[#26332D]">
                          Printed Sports Balls
                        </p>

                        <p className="mt-1 text-xs leading-5 text-[#818980]">
                          Live client website contribution during the
                          internship.
                        </p>
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
