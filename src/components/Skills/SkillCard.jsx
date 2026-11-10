
import { motion } from "framer-motion";
import { HiArrowUpRight } from "react-icons/hi2";

const SkillCard = ({ skill, index = 0 }) => {
  const Icon = skill.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
      }}
      whileHover={{ y: -5 }}
      className="
        group relative overflow-hidden rounded-2xl
        border border-[#26332D]/10
        bg-white p-6
        shadow-[0_10px_30px_rgba(38,51,45,0.04)]
        transition-all duration-300
        hover:border-[#244B3D]/25
        hover:shadow-[0_18px_40px_rgba(38,51,45,0.09)]
      "
    >
      {/* Hover glow */}
      <div
        className="
          pointer-events-none absolute -right-16 -top-16
          h-32 w-32 rounded-full
          bg-[#78947B]/15 blur-[55px]
          opacity-0 transition duration-500
          group-hover:opacity-100
        "
      />

      <div className="relative z-10">
        {/* Top row */}
        <div className="flex items-start justify-between">
          <div
            className="
              flex h-11 w-11 items-center justify-center
              rounded-xl border border-[#244B3D]/10
              bg-[#EAECE5] text-[#244B3D]
              transition-all duration-300
              group-hover:border-[#244B3D]/25
              group-hover:bg-[#244B3D]
              group-hover:text-white
            "
          >
            {Icon && <Icon className="text-xl" />}
          </div>

          <HiArrowUpRight
            className="
              text-lg text-[#A1A99F]
              transition-all duration-300
              group-hover:-translate-y-1
              group-hover:translate-x-1
              group-hover:text-[#244B3D]
            "
          />
        </div>

        {/* Title */}
        <h3 className="mt-6 text-xl font-semibold tracking-tight text-[#26332D]">
          {skill.name}
        </h3>

        {/* Description */}
        <p className="mt-3 text-sm leading-6 text-[#59645D]">
          {skill.description}
        </p>

        {/* Tags */}
        {skill.tags?.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-2">
            {skill.tags.map((tag) => (
              <span
                key={tag}
                className="
                  rounded-md border border-[#244B3D]/10
                  bg-[#EAECE5] px-2.5 py-1.5
                  text-xs font-medium text-[#527765]
                  transition-all duration-300
                  group-hover:border-[#244B3D]/20
                "
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Bottom accent */}
        <div className="
          mt-6 h-0.5 w-10 rounded-full
          bg-gradient-to-r from-[#244B3D] to-[#C18A62]
          transition-all duration-300
          group-hover:w-16
        " />
      </div>
    </motion.div>
  );
};

export default SkillCard;
