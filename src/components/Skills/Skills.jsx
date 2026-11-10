
import { motion } from "framer-motion";
import { skillCategories } from "../../data/skills";
import SkillCard from "./SkillCard";

const Skills = () => {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#F7F6F2] py-24 sm:py-28"
    >
      {/* Background accents */}
      <div className="pointer-events-none absolute left-[-160px] top-1/4 h-96 w-96 rounded-full bg-[#78947B]/10 blur-[130px]" />

      <div className="pointer-events-none absolute bottom-0 right-[-180px] h-96 w-96 rounded-full bg-[#C18A62]/10 blur-[130px]" />

      <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-10 bg-gradient-to-r from-[#244B3D] to-[#C18A62]" />

            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#527765]">
              Capabilities
            </span>
          </div>

          <h2 className="text-4xl font-bold tracking-[-0.03em] text-[#26332D] sm:text-5xl">
            What I build with my{" "}
            <span className="text-[#244B3D]">skills.</span>
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-7 text-[#59645D] sm:text-lg">
            I work across the stack to turn ideas into responsive interfaces,
            reliable APIs, data-driven applications, and practical digital
            experiences.
          </p>
        </motion.div>

        {/* Skills */}
        <div className="mt-14 space-y-14">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.5,
                delay: categoryIndex * 0.05,
              }}
            >
              {/* Category heading */}
              <div className="mb-6 flex items-end justify-between gap-6">
                <div>
                  <h3 className="text-xl font-semibold text-[#26332D]">
                    {category.title}
                  </h3>

                  {category.description && (
                    <p className="mt-2 text-sm text-[#818980]">
                      {category.description}
                    </p>
                  )}
                </div>

                <span className="hidden text-xs font-semibold uppercase tracking-[0.18em] text-[#818980] sm:block">
                  {String(category.skills.length).padStart(2, "0")} Skills
                </span>
              </div>

              {/* Divider */}
              <div className="mb-6 h-px bg-[#26332D]/10" />

              {/* Cards */}
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {category.skills.map((skill, index) => (
                  <SkillCard
                    key={skill.name}
                    skill={skill}
                    index={index}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Closing line */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mt-14 flex items-center gap-3 text-sm text-[#818980]"
        >
          <span className="h-2 w-2 rounded-full bg-[#527765]" />

          <p>
            Focused on{" "}
            <span className="font-medium text-[#244B3D]">clean code</span>,
            practical solutions, and continuous learning.
          </p>

          <span className="text-[#C18A62]">✦</span>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
