import { useRef } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import aboutUsImage from "../assets/pngs/aboutUsImage.png";

const AboutUs = () => {
  const aboutRef = useRef(null);
  const isAboutInView = useInView(aboutRef, { once: false, amount: 0.3 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  };

  const headingVariants = {
    hidden: {
      opacity: 0,
      x: -100,
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
        type: "spring",
        stiffness: 100,
        damping: 15,
      },
    },
  };

  const textVariants = {
    hidden: {
      opacity: 0,
      x: -80,
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
        delay: 0.3,
        type: "spring",
        stiffness: 80,
        damping: 20,
      },
    },
  };

  const imageVariants = {
    hidden: {
      opacity: 0,
      x: 100,
      scale: 0.8,
    },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        duration: 1,
        ease: "easeOut",
        delay: 0.5,
        type: "spring",
        stiffness: 60,
        damping: 25,
      },
    },
  };

  return (
    <div
      id="about-us"
      className="bg-mainPink min-h-screen md:py-20 lg:py-24 xl:py-8 overflow-x-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        <motion.div
          ref={aboutRef}
          variants={containerVariants}
          initial="hidden"
          animate={isAboutInView ? "visible" : "hidden"}
          viewport={{ once: false, amount: 0.3 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 xl:gap-20 items-center"
        >
          <motion.div
            variants={containerVariants}
            className="space-y-6 md:space-y-8 lg:space-y-10 xl:space-y-12"
          >
            <motion.h1
              variants={headingVariants}
              className="font-baloo2 font-semibold text-chocalate text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight text-center"
            >
              ABOUT US
            </motion.h1>

            <motion.p
              variants={textVariants}
              className="font-baloo2 font-normal text-chocalate text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl text-center px-2 md:px-4"
            >
              Sooper Biscuit is more than just a biscuit – it is a symbol of
              togetherness, taste, and tradition. Loved by families across
              Pakistan, Sooper brings people together in moments of joy, tea
              time, and everyday celebrations. Made with quality ingredients and
              a rich, satisfying flavor, Sooper has become a trusted favorite
              for generations.
            </motion.p>
          </motion.div>

          <motion.div
            variants={imageVariants}
            className="relative w-full h-full flex items-center justify-center"
          >
            <div className="relative w-full h-auto max-w-full">
              <img
                src={aboutUsImage}
                alt="About Us - Sooper Biscuit"
                className="w-full h-auto md:w-[1037px] md:h-[703px] md:object-cover object-contain rounded-lg md:rounded-xl lg:rounded-2xl shadow-2xl"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default AboutUs;
