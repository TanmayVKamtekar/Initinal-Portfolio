import { motion } from "framer-motion";
import {
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaGithub,
  FaGitAlt,
  FaWordpress,
  FaPython,
  FaBrain,
  FaEye,
} from "react-icons/fa";

import {
  SiJavascript,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiTailwindcss,
  SiSocketdotio,
  SiJsonwebtokens,
  SiCloudinary,
  SiPostman,
  SiRender,
  SiElementor,
  SiFastapi,
  SiPytorch,
  SiHuggingface,
} from "react-icons/si";

const categories = [
  {
    number: "01",
    title: "Frontend",
    description: "Responsive interfaces and modern user experiences.",
    skills: [
      { name: "React.js", icon: FaReact },
      { name: "JavaScript", icon: SiJavascript },
      { name: "HTML5", icon: FaHtml5 },
      { name: "CSS3", icon: FaCss3Alt },
      { name: "Tailwind CSS", icon: SiTailwindcss },
    ],
  },
  {
    number: "02",
    title: "Backend & APIs",
    description: "Server-side development, APIs, authentication and real-time features.",
    skills: [
      { name: "Node.js", icon: FaNodeJs },
      { name: "Express.js", icon: SiExpress },
      { name: "Python", icon: FaPython },
      { name: "FastAPI", icon: SiFastapi },
      { name: "Socket.IO", icon: SiSocketdotio },
      { name: "JWT", icon: SiJsonwebtokens },
    ],
  },
  {
    number: "03",
    title: "AI & Computer Vision",
    description: "Pretrained models for image understanding and semantic representations.",
    skills: [
      { name: "OpenCLIP", icon: FaBrain },
      { name: "BLIP", icon: SiHuggingface },
      { name: "YOLO11n", icon: FaEye },
      { name: "PyTorch", icon: SiPytorch },
    ],
  },
  {
    number: "04",
    title: "Database & Storage",
    description: "Managing relational data, NoSQL records and cloud-based media.",
    skills: [
      { name: "MongoDB Atlas", icon: SiMongodb },
      { name: "MySQL", icon: SiMysql },
      { name: "Cloudinary", icon: SiCloudinary },
    ],
  },
  {
    number: "05",
    title: "Tools & CMS",
    description: "Development workflows, API testing, deployment and content management.",
    skills: [
      { name: "Git", icon: FaGitAlt },
      { name: "GitHub", icon: FaGithub },
      { name: "Postman", icon: SiPostman },
      { name: "WordPress", icon: FaWordpress },
      { name: "Elementor", icon: SiElementor },
      { name: "Render", icon: SiRender },
    ],
  },
];

const TechStack = () => {
  return (
    <section
      id="tech-stack"
      className="relative overflow-hidden bg-[#F7F6F2] py-24 sm:py-28"
    >
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#78947B]/10 blur-[130px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-[#C18A62]/10 blur-[130px]" />

      <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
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
              Technologies
            </span>
          </div>

          <h2 className="text-4xl font-bold tracking-[-0.03em] text-[#26332D] sm:text-5xl">
            Technologies I work with.
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-7 text-[#59645D] sm:text-lg">
            A growing toolkit for building full-stack applications, integrating
            AI-powered image processing, managing data and creating responsive
            web experiences.
          </p>
        </motion.div>

        <div className="mt-14 divide-y divide-[#26332D]/10 border-y border-[#26332D]/10">
          {categories.map((category, index) => (
            <motion.div
              key={category.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: index * 0.07 }}
              className="grid gap-7 py-9 lg:grid-cols-[110px_200px_1fr] lg:items-start"
            >
              <span className="text-xs font-semibold tracking-[0.22em] text-[#A1A99F]">
                {category.number}
              </span>

              <div>
                <h3 className="text-lg font-semibold text-[#26332D]">
                  {category.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#818980]">
                  {category.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {category.skills.map((skill) => {
                  const Icon = skill.icon;

                  return (
                    <motion.div
                      key={skill.name}
                      whileHover={{ y: -3 }}
                      transition={{ duration: 0.2 }}
                      className="
                        group inline-flex items-center gap-2.5
                        rounded-lg border border-[#26332D]/10
                        bg-white px-3.5 py-2.5
                        text-sm font-medium text-[#59645D]
                        shadow-sm transition-all duration-300
                        hover:border-[#244B3D]/25
                        hover:bg-[#EAECE5]
                        hover:text-[#244B3D]
                      "
                    >
                      <Icon className="text-base text-[#818980] transition-colors duration-300 group-hover:text-[#244B3D]" />
                      <span>{skill.name}</span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mt-8 flex items-center gap-3 text-sm text-[#818980]"
        >
          <span className="h-2 w-2 rounded-full bg-[#527765]" />
          <p>
            Continuously learning and expanding my{" "}
            <span className="font-medium text-[#244B3D]">tech stack.</span>
          </p>
          <span className="text-[#C18A62]">✦</span>
        </motion.div>
      </div>
    </section>
  );
};

export default TechStack;
