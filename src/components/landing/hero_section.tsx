import { Button } from "../button";
import { motion } from "framer-motion";
import { MicAnimation } from "../mic_animate";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const HeroSection = () => {
  const [panding, setPanding] = useState(false)
  const route = useNavigate();
  const handleButtonClick = ()=>{
    setPanding(true)
    route("/mic-test");
    setPanding(false)
  }
  
  const title = "Mic Test App";
  return (
    <div className="h-full flex items-center justify-center">
      <motion.div
        className="text-center flex flex-col items-center gap-4 z-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Typing Animation Title */}
        <h1 className="text-4xl md:text-5xl font-bold">
          {title.split("").map((char, index) => (
            <motion.span
              key={index}
              className="text-yellow-400 inline-block"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: index * 0.08 }}
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
        </h1>

        {/* Subtitle */}
        <motion.h2
          className="text-2xl md:text-3xl font-semibold text-white"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          Welcome to the Hero Section
        </motion.h2>

        {/* Description */}
        <motion.p
          className="text-lg text-gray-400 max-w-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          This is the hero section of the application.
        </motion.p>

        {/* Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2 }}
        >
          <Button
            label="Start Mic Test"
            disabled={panding}
            type="button"
            onClick={handleButtonClick}
             className="bg-linear-to-bl hover:bg-linear-to-br  from-zinc-400 to-yellow-500 text-white font-semibold px-8 py-4 rounded-xl"
          />
        </motion.div>
      </motion.div>
      <MicAnimation />
    </div>
  );
};

export default HeroSection;
