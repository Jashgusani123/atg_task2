import { motion } from "framer-motion";
import micImage from "../assets/pngwing.com (1).png";

export const MicAnimation = () => {
  return (
    <motion.img
      src={micImage}
      alt="Microphone background"
      className="
        h-82
        opacity-15
        absolute
        bottom-0
        left-1/2
        -translate-x-1/2
        pointer-events-none
        select-none
        z-50
      "
      initial={{ opacity: 0 }}
      animate={{ opacity: 0.15, y: [0, -5, 0] }}
      transition={{
        opacity: { delay: 0.8, duration: 0.6 },
        y: {
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        },
      }}
    />
  );
};
