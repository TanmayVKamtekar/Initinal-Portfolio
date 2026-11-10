
import { motion } from "framer-motion";
import {
  FaGithub,
  FaExternalLinkAlt,
  FaCheckCircle,
} from "react-icons/fa";

const FeaturedProject = ({ project }) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.7 }}
      className="
        group overflow-hidden rounded-3xl
        border border-[#26332D]/10
        bg-white
        shadow-[0_15px_45px_rgba(38,51,45,0.05)]
        transition-shadow duration-300
        hover:shadow-[0_20px_55px_rgba(38,51,45,0.09)]
      "
    >
      {/* Top label */}
      <div className="flex items-center justify-between border-b border-[#26332D]/10 px-6 py-4 sm:px-8">
        <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#244B3D]">
          01 / Featured Project
        </span>

        <span className="hidden text-xs font-medium text-[#818980] sm:block">
          Full-Stack Application
        </span>
      </div>

      {/* Project image */}
      <div className="overflow-hidden bg-[#F0EFE9] p-4 sm:p-6 lg:p-8">
        <div className="overflow-hidden rounded-2xl border border-[#26332D]/10 bg-white">
          <motion.img
            src={project.image}
            alt={`${project.title} project screenshot`}
            className="
              block w-full object-cover
              transition-transform duration-700
              group-hover:scale-[1.015]
            "
          />
        </div>
      </div>

      {/* Content */}
      <div className="p-6 sm:p-8 lg:p-10">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Left — project details */}
          <div>
            <p className="text-sm font-semibold text-[#527765]">
              {project.subtitle}
            </p>

            <h3 className="mt-2 text-3xl font-bold tracking-tight text-[#26332D] sm:text-4xl">
              {project.title}
            </h3>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-[#59645D] sm:text-base">
              {project.description}
            </p>

            {/* Tech stack */}
            <div className="mt-7 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="
                    rounded-lg border border-[#244B3D]/10
                    bg-[#EAECE5] px-3 py-2
                    text-xs font-medium text-[#244B3D]
                    transition-colors duration-200
                    hover:border-[#244B3D]/25
                    hover:bg-[#DDE4DA]
                  "
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Actions */}
            <div className="mt-8 flex flex-wrap gap-3">
              {project.live && project.live !== "#" && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    inline-flex items-center gap-2
                    rounded-xl bg-[#244B3D] px-5 py-3
                    text-sm font-semibold text-white
                    transition-all duration-300
                    hover:-translate-y-1 hover:bg-[#193B30]
                    hover:shadow-[0_10px_25px_rgba(36,75,61,0.2)]
                  "
                >
                  <FaExternalLinkAlt className="text-xs" />
                  Live Demo
                </a>
              )}

              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    inline-flex items-center gap-2
                    rounded-xl border border-[#26332D]/15
                    bg-white px-5 py-3
                    text-sm font-semibold text-[#244B3D]
                    transition-all duration-300
                    hover:-translate-y-1
                    hover:border-[#244B3D]/30
                    hover:bg-[#EAECE5]
                  "
                >
                  <FaGithub className="text-sm" />
                  GitHub
                </a>
              )}
            </div>
          </div>

          {/* Right — key features */}
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#818980]">
                Key Features
              </span>

              <span className="h-px flex-1 bg-[#26332D]/10" />
            </div>

            <div className="space-y-3">
              {project.features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-start gap-3 text-sm leading-6 text-[#59645D]"
                >
                  <FaCheckCircle className="mt-1 shrink-0 text-[#527765]" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            {/* Decorative accent */}
            <div className="mt-8 h-1 w-16 rounded-full bg-gradient-to-r from-[#244B3D] to-[#C18A62]" />
          </div>
        </div>
      </div>
    </motion.article>
  );
};

export default FeaturedProject;
