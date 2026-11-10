
import { motion, useScroll } from "framer-motion";

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="
        fixed left-0 right-0 top-0
        z-[9999] h-1
        origin-left
        bg-gradient-to-r
        from-[#244B3D]
        via-[#527765]
        to-[#C18A62]
        shadow-[0_1px_8px_rgba(36,75,61,0.18)]
      "
      style={{ scaleX: scrollYProgress }}
    />
  );
};

export default ScrollProgress;
