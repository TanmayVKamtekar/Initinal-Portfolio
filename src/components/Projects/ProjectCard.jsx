import { motion } from "framer-motion";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";

const ProjectCard = ({ project, index = 0 }) => {
  const isClientProject = project.title === "Printed Sports Balls";

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      whileHover={{ y: -5 }}
      className="
        group relative overflow-hidden rounded-3xl
        border border-[#26332D]/10
        bg-white p-6
        shadow-[0_12px_35px_rgba(38,51,45,0.04)]
        transition-all duration-300
        hover:border-[#244B3D]/25
        hover:shadow-[0_18px_45px_rgba(38,51,45,0.09)]
        sm:p-8
      "
    >
      <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[#78947B]/10 blur-3xl transition-opacity duration-300 group-hover:opacity-100" />

      {/* Project screenshot */}
      {project.image && (
        <div className="relative mb-7 overflow-hidden rounded-2xl border border-[#26332D]/10 bg-[#F0EFE9]">
          <img
            src={project.image}
            alt={project.imageAlt || `${project.title} project screenshot`}
            loading="lazy"
            className="block aspect-[16/9] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
          />
        </div>
      )}

      {/* Header */}
      <div className="relative flex items-start justify-between gap-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#818980]">
            {String(index + 2).padStart(2, "0")}
          </p>
          <p className="mt-5 text-sm font-semibold text-[#527765]">
            {project.subtitle}
          </p>
          <h3 className="mt-2 text-2xl font-bold tracking-tight text-[#26332D]">
            {project.title}
          </h3>
        </div>

        <span
          aria-hidden="true"
          className="
            flex h-11 w-11 shrink-0 items-center justify-center
            rounded-xl border border-[#244B3D]/10
            bg-[#EAECE5] text-xs font-bold text-[#244B3D]
            transition-all duration-300
            group-hover:border-[#244B3D]/25
            group-hover:bg-[#244B3D]
            group-hover:text-white
          "
        >
          {String(index + 2).padStart(2, "0")}
        </span>
      </div>

      {isClientProject && (
        <div className="mt-6 rounded-xl border border-[#C18A62]/25 bg-[#C18A62]/10 px-4 py-3">
          <p className="text-xs leading-5 text-[#956744]">
            Client project contribution completed during internship.
            Project visuals are intentionally not displayed.
          </p>
        </div>
      )}

      <p className="relative mt-6 text-sm leading-7 text-[#59645D]">
        {project.description}
      </p>

      {project.responsibilities?.length > 0 && (
        <div className="mt-7">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#818980]">
            Highlights
          </p>
          <div className="mt-4 space-y-3">
            {project.responsibilities.slice(0, 5).map((item) => (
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
      )}

      {project.technologies?.length > 0 && (
        <div className="mt-7 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="
                rounded-lg border border-[#244B3D]/10
                bg-[#EAECE5] px-2.5 py-1.5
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
      )}

      {/* Project links */}
      {(project.github || project.live) && (
        <div className="mt-8 flex flex-wrap gap-3 border-t border-[#26332D]/10 pt-6">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} source code on GitHub`}
              className="
                inline-flex items-center gap-2 rounded-lg
                border border-[#244B3D]/15 bg-white px-4 py-2.5
                text-xs font-semibold text-[#244B3D]
                transition-all duration-300 hover:-translate-y-0.5
                hover:border-[#244B3D]/30 hover:bg-[#EAECE5]
              "
            >
              <FaGithub className="text-sm" />
              GitHub
            </a>
          )}

          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${project.title} live website`}
              className="
                inline-flex items-center gap-2 rounded-lg
                bg-[#244B3D] px-4 py-2.5 text-xs font-semibold
                text-white transition-all duration-300
                hover:-translate-y-0.5 hover:bg-[#193B30]
              "
            >
              <FaExternalLinkAlt className="text-xs" />
              Live Website
            </a>
          )}
        </div>
      )}
    </motion.article>
  );
};

export default ProjectCard;
