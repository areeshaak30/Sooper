import { useRef } from "react";
import { useState } from "react";
import { useInView } from "framer-motion";
import logo from "../assets/pngs/logo.png";
import { motion, AnimatePresence } from "framer-motion";
import { Menu as MenuIcon, X as XIcon } from "lucide-react";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navRef = useRef(null);
  const isNavInView = useInView(navRef, { once: false, amount: 0.1 });
  const navLinks = ["Home", "Menu", "About Us", "Contact"];

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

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

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10,
      },
    },
  };

  const mobileMenuVariants = {
    hidden: {
      opacity: 0,
      x: "100%",
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 30,
      },
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 30,
      },
    },
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      <nav
        ref={navRef}
        className="bg-mainPink w-full py-4 px-4 md:px-12 lg:px-20 relative z-50"
      >
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={
              isNavInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }
            }
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex items-center"
          >
            <img
              src={logo}
              alt="Sooper Logo"
              className="h-16 md:h-20 lg:h-24 xl:h-28 w-auto object-contain object-center"
            />
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isNavInView ? "visible" : "hidden"}
            className="hidden md:flex items-center space-x-6 md:space-x-8 lg:space-x-12"
          >
            {navLinks.map((link, index) => (
              <motion.button
                key={index}
                onClick={() =>
                  scrollToSection(link.toLowerCase().replace(/\s+/g, "-"))
                }
                variants={itemVariants}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="font-baloo2 font-bold text-chocalate text-base md:text-lg lg:text-xl hover:opacity-80 transition-opacity duration-200"
              >
                {link}
              </motion.button>
            ))}
          </motion.div>

          <motion.button
            initial={{ opacity: 0, x: 50 }}
            animate={isNavInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            onClick={toggleMobileMenu}
            className="md:hidden flex items-center justify-center w-10 h-10 rounded-lg hover:bg-white/20 transition-colors duration-200"
            whileTap={{ scale: 0.9 }}
          >
            <AnimatePresence mode="wait">
              {isMobileMenuOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -180, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 180, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <XIcon className="w-6 h-6 text-chocalate" />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 180, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -180, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <MenuIcon className="w-6 h-6 text-chocalate" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden"
              onClick={toggleMobileMenu}
            />

            <motion.div
              variants={mobileMenuVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="fixed top-0 right-0 h-full w-80 bg-mainPink shadow-2xl z-50 md:hidden overflow-hidden"
            >
              <div className="flex items-center justify-between p-4 border-b border-chocalate/20">
                <div className="flex items-center">
                  <img
                    src={logo}
                    alt="Sooper Logo"
                    className="h-12 w-auto object-contain"
                  />
                </div>
                <motion.button
                  onClick={toggleMobileMenu}
                  className="w-8 h-8 rounded-full hover:bg-white/20 transition-colors duration-200 flex items-center justify-center"
                  whileTap={{ scale: 0.9 }}
                >
                  <XIcon className="w-5 h-5 text-chocalate" />
                </motion.button>
              </div>

              <div className="flex flex-col p-4 space-y-4">
                {navLinks.map((link, index) => (
                  <motion.button
                    key={index}
                    onClick={() =>
                      scrollToSection(link.toLowerCase().replace(/\s+/g, "-"))
                    }
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.3 }}
                    whileHover={{ scale: 1.05, x: 10 }}
                    whileTap={{ scale: 0.95 }}
                    className="font-baloo2 font-bold text-chocalate text-lg md:text-xl hover:bg-white/20 px-4 py-3 rounded-lg transition-all duration-200"
                  >
                    {link}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
