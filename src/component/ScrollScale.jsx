import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion
} from "motion/react";

const ScrollScale = ({ children }) => {
  const ref = useRef(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start start"]
  });

  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    [0.85, 1]
  );

  const opacity = useTransform(
    scrollYProgress,
    [0, 1],
    [0.2, 1]
  );

  return (
    <div ref={ref}>
      <motion.div
        style={{
          scale: reducedMotion ? 1 : scale,
          opacity: reducedMotion ? 1 : opacity,
          transformOrigin: "center top"
        }}
      >
        {children}
      </motion.div>
    </div>
  );
};

export default ScrollScale;