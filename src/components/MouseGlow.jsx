
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const MouseGlow = () => {
  const [mouse, setMouse] = useState({
    x: -500,
    y: -500,
  });

  useEffect(() => {
    const move = (e) => {
      setMouse({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener("mousemove", move);

    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <>
      {/* Forest green cursor glow */}
      <motion.div
        animate={{
          x: mouse.x - 175,
          y: mouse.y - 175,
        }}
        transition={{
          type: "tween",
          ease: "linear",
          duration: 0.15,
        }}
        className="
          pointer-events-none
          fixed
          left-0
          top-0
          z-10
          h-[350px]
          w-[350px]
          rounded-full
          bg-[#78947B]/15
          blur-[100px]
        "
      />

      {/* Subtle bronze accent */}
      <motion.div
        animate={{
          x: mouse.x - 90,
          y: mouse.y - 90,
        }}
        transition={{
          type: "tween",
          ease: "linear",
          duration: 0.2,
        }}
        className="
          pointer-events-none
          fixed
          left-0
          top-0
          z-10
          h-[180px]
          w-[180px]
          rounded-full
          bg-[#C18A62]/[0.07]
          blur-[90px]
        "
      />
    </>
  );
};

export default MouseGlow;
