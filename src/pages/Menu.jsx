import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import { useInView } from "framer-motion";
import "slick-carousel/slick/slick-theme.css";
import TheOriginal from "../components/TheOriginal";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import crunchBiscuit from "../assets/pngs/crunchBiscuit.png";
import originalBiscuit from "../assets/pngs/originalBiscuit.png";
import BerryliciousCrunch from "../components/BerryliciousCrunch";
import classicChocolate from "../assets/pngs/classicChocolate.png";
import ClassicChocolate from "../components/ClassicChocolate";

const Menu = () => {
  const sliderRef = useRef(null);
  const [currentSlide, setCurrentSlide] = useState(1);
  const menuRef = useRef(null);
  const isMenuInView = useInView(menuRef, { once: false, amount: 0.3 });
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);
  const [showBerryliciousCrunch, setShowBerryliciousCrunch] = useState(false);
  const [showTheOriginal, setShowTheOriginal] = useState(false);
  const [showClassicChocolate, setShowClassicChocolate] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleBerryliciousClick = () => {
    setShowBerryliciousCrunch(true);
  };

  const handleTheOriginalClick = () => {
    setShowTheOriginal(true);
  };

  const handleClassicChocolateClick = () => {
    setShowClassicChocolate(true);
  };

  const handleBackToMenu = () => {
    setShowBerryliciousCrunch(false);
    setShowTheOriginal(false);
    setShowClassicChocolate(false);
  };

  const menuItems = [
    {
      name: "CLASSIC CHOCOLATE",
      image: classicChocolate,
      bgColor: "#A97C50",
      onClick: handleClassicChocolateClick,
    },
    {
      name: "THE ORIGINAL",
      image: originalBiscuit,
      bgColor: "#FCBB4F",
      onClick: handleTheOriginalClick,
    },
    {
      name: "BERRYLICIOUS CRUNCH",
      image: crunchBiscuit,
      bgColor: "#C96482",
      onClick: handleBerryliciousClick,
    },
  ];

  const mobileSettings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    centerMode: true,
    centerPadding: "0px",
    focusOnSelect: true,
    swipeToSlide: true,
    touchThreshold: 10,
    initialSlide: 1,
    arrows: false,
    beforeChange: (current, next) => setCurrentSlide(next),
  };

  const laptopSettings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    centerMode: true,
    centerPadding: "0px",
    focusOnSelect: true,
    swipeToSlide: true,
    touchThreshold: 10,
    initialSlide: 1,
    arrows: false,
    beforeChange: (current, next) => setCurrentSlide(next),
  };

  const settings = isMobile ? mobileSettings : laptopSettings;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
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
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  return (
    <>
      <AnimatePresence>
        {showBerryliciousCrunch && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50"
          >
            <BerryliciousCrunch />
            <button
              onClick={handleBackToMenu}
              className="absolute top-4 left-4 z-50 bg-white bg-opacity-20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-opacity-30 transition-all duration-300"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
          </motion.div>
        )}
        {showTheOriginal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50"
          >
            <TheOriginal />
            <button
              onClick={handleBackToMenu}
              className="absolute top-4 left-4 z-50 bg-white bg-opacity-20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-opacity-30 transition-all duration-300"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
          </motion.div>
        )}
        {showClassicChocolate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50"
          >
            <ClassicChocolate />
            <button
              onClick={handleBackToMenu}
              className="absolute top-4 left-4 z-50 bg-white bg-opacity-20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-opacity-30 transition-all duration-300"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div
        ref={menuRef}
        id="menu"
        className="min-h-screen bg-mainPink md:py-20 lg:py-10 overflow-x-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isMenuInView ? "visible" : "hidden"}
            viewport={{ once: false }}
            className="text-center mb-12 md:mb-16 lg:mb-20"
          >
            <motion.h1
              variants={headingVariants}
              className="font-baloo2 font-bold text-chocalate text-4xl md:text-5xl lg:text-6xl xl:text-7xl mb-4 md:mb-6"
            >
              MENU
            </motion.h1>
            <motion.h2
              variants={headingVariants}
              transition={{ delay: 0.2 }}
              className="font-baloo2 font-semibold text-chocalate text-2xl md:text-3xl lg:text-4xl xl:text-5xl"
            >
              FLAVORTIES
            </motion.h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={
              isMenuInView
                ? { opacity: 1, scale: 1 }
                : { opacity: 0, scale: 0.8 }
            }
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: false }}
            className="relative"
          >
            <Slider
              key={isMobile ? "mobile" : "laptop"}
              ref={sliderRef}
              {...settings}
              className="menu-slider"
            >
              {menuItems.map((item, index) => (
                <div key={index} className="px-1 md:px-4 lg:px-6">
                  <motion.div
                    animate={{
                      scale: currentSlide === index ? 1.1 : 0.9,
                      y: currentSlide === index ? -20 : 0,
                    }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="relative"
                  >
                    <div
                      className={`rounded-2xl md:rounded-3xl lg:rounded-4xl p-6 md:p-8 lg:p-10 shadow-2xl cursor-pointer transform transition-all duration-300 ${
                        currentSlide === index
                          ? "ring-4 ring-white ring-opacity-50"
                          : ""
                      }`}
                      style={{ backgroundColor: item.bgColor }}
                      onClick={item.onClick}
                    >
                      <div className="flex flex-col items-center justify-center space-y-4 md:space-y-6">
                        <h3 className="font-baloo2 font-bold text-white text-xl md:text-2xl lg:text-3xl text-center">
                          {item.name}
                        </h3>
                        <div className="w-full h-48 md:h-64 lg:h-72 flex items-center justify-center">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="max-w-full max-h-full object-contain drop-shadow-lg"
                          />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              ))}
            </Slider>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default Menu;
