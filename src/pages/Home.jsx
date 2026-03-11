import { useRef } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import biscuit1 from "../assets/pngs/biscuit01.png";
import biscuit2 from "../assets/pngs/biscuit02.png";
import biscuit3 from "../assets/pngs/biscuit03.png";

const Home = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.3 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.5,
      },
    },
  };

  const biscuitVariants = {
    hidden: {
      opacity: 0,
      scale: 0.3,
    },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 80,
        damping: 15,
        duration: 1.2,
      },
    },
  };

  const headingVariants = {
    hidden: {
      opacity: 0,
      y: 30,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        delay: 1.2,
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  return (
    <div
      id="home"
      className="min-h-screen bg-mainPink relative overflow-hidden overflow-x-hidden"
    >
      <style>{`
        @keyframes floatLeft {
          0%, 100% { transform: translate(0, -50%) rotate(-5deg); }
          50% { transform: translate(20px, -50%) rotate(5deg); }
        }
        
        @keyframes floatCenter {
          0%, 100% { transform: translate(-50%, 0) rotate(0deg); }
          25% { transform: translate(-45%, -10px) rotate(-3deg); }
          75% { transform: translate(-55%, -10px) rotate(3deg); }
        }
        
        @keyframes floatRight {
          0%, 100% { transform: translate(0, -50%) rotate(5deg); }
          50% { transform: translate(-20px, -50%) rotate(-5deg); }
        }
      `}</style>

      <div
        ref={ref}
        className="relative h-screen flex flex-col items-center justify-start px-4 md:px-8 lg:px-12 pt-8 md:pt-12 lg:pt-10"
      >
        <motion.h1
          variants={headingVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="font-baloo2 font-semibold text-chocalate text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-center z-30 relative px-4 mb-12 md:mb-16 lg:mb-20"
        >
          Taste that lifts you up
        </motion.h1>

        <motion.div
          variants={biscuitVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          custom={0}
          className="absolute left-4 md:left-8 lg:left-16 xl:left-24 top-1/2 transform -translate-y-1/2 z-10"
          style={{
            animation: "floatLeft 4s ease-in-out infinite",
          }}
        >
          <img
            src={biscuit3}
            alt="Biscuit 3"
            className="w-32 md:w-48 lg:w-64 xl:w-[529px] h-auto object-contain drop-shadow-2xl"
          />
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-1 h-16 md:h-24 lg:h-32 bg-gradient-to-b from-gray-400 to-transparent opacity-60"></div>
        </motion.div>

        <motion.div
          variants={biscuitVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          custom={1}
          className="absolute top-1/3 md:top-1/2 left-1/2 transform -translate-x-1/2 z-20"
          style={{
            animation: "floatCenter 3.5s ease-in-out infinite",
          }}
        >
          <img
            src={biscuit2}
            alt="Biscuit 2"
            className="w-20 md:w-28 lg:w-36 xl:w-[381px] h-auto object-contain drop-shadow-2xl"
          />
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-1 h-12 md:h-16 lg:h-20 bg-gradient-to-b from-gray-400 to-transparent opacity-60"></div>
        </motion.div>

        <motion.div
          variants={biscuitVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          custom={2}
          className="absolute right-4 md:right-8 lg:right-16 xl:right-24 top-1/2 transform -translate-y-1/2 z-10"
          style={{
            animation: "floatRight 4.5s ease-in-out infinite",
          }}
        >
          <img
            src={biscuit1}
            alt="Biscuit 1"
            className="w-32 md:w-48 lg:w-64 xl:w-[529px] h-auto object-contain drop-shadow-2xl"
          />
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-1 h-16 md:h-24 lg:h-32 bg-gradient-to-b from-gray-400 to-transparent opacity-60"></div>
        </motion.div>
      </div>
    </div>
  );
};

export default Home;
