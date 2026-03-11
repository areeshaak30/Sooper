import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import sooperLogo from "../assets/pngs/sooperLogo.png";
import { FaTwitter, FaInstagram, FaFacebook } from "react-icons/fa";

const Footer = () => {
  const footerRef = useRef(null);
  const isFooterInView = useInView(footerRef, { once: false, amount: 0.3 });

  const companyLinks = ["About us", "E-mail", "Contact", "Address"];
  const servicesLinks = ["Packages", "Discount", "Team", "Features"];
  const contactNumbers = ["+92 42 35778284", "+92 327 4876476"];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const headingVariants = {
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

  const linkVariants = {
    hidden: { y: 30, opacity: 0 },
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

  const contactVariants = {
    hidden: { x: 50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10,
      },
    },
  };

  return (
    <footer
      id="contact"
      ref={footerRef}
      className="bg-chocalate w-full py-12 px-4 md:px-8 lg:px-16 xl:px-24"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={
              isFooterInView
                ? { opacity: 1, scale: 1 }
                : { opacity: 0, scale: 0.8 }
            }
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-3 flex justify-center lg:justify-start"
          >
            <img
              src={sooperLogo}
              alt="Sooper Logo"
              className="h-20 md:h-24 lg:h-28 xl:h-32 w-auto object-contain"
            />
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isFooterInView ? "visible" : "hidden"}
            className="lg:col-span-3 text-center lg:text-left"
          >
            <motion.h3
              variants={headingVariants}
              className="font-baloo2 font-semibold text-mainPink text-lg md:text-xl mb-4"
            >
              Company
            </motion.h3>
            <motion.div variants={containerVariants} className="space-y-2">
              {companyLinks.map((link, index) => (
                <motion.p
                  key={index}
                  variants={linkVariants}
                  whileHover={{ scale: 1.05, x: 5 }}
                  className="font-baloo2 font-semibold text-mainPink text-sm md:text-base cursor-pointer hover:opacity-80 transition-opacity"
                >
                  {link}
                </motion.p>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isFooterInView ? "visible" : "hidden"}
            className="lg:col-span-3 text-center lg:text-left lg:border-l lg:border-mainPink lg:pl-8"
          >
            <motion.h3
              variants={headingVariants}
              className="font-baloo2 font-semibold text-mainPink text-lg md:text-xl mb-4"
            >
              services
            </motion.h3>
            <motion.div variants={containerVariants} className="space-y-2">
              {servicesLinks.map((link, index) => (
                <motion.p
                  key={index}
                  variants={linkVariants}
                  whileHover={{ scale: 1.05, x: 5 }}
                  className="font-baloo2 font-semibold text-mainPink text-sm md:text-base cursor-pointer hover:opacity-80 transition-opacity"
                >
                  {link}
                </motion.p>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            variants={contactVariants}
            initial="hidden"
            animate={isFooterInView ? "visible" : "hidden"}
            className="lg:col-span-3 text-center lg:text-left lg:border-l lg:border-mainPink lg:pl-8"
          >
            <motion.h3
              variants={contactVariants}
              className="font-baloo2 font-bold text-mainPink text-lg md:text-xl mb-4"
            >
              Contact us
            </motion.h3>
            <motion.div variants={containerVariants} className="space-y-2">
              {contactNumbers.map((number, index) => (
                <motion.p
                  key={index}
                  variants={linkVariants}
                  className="font-baloo2 font-normal text-mainPink text-sm md:text-base"
                >
                  {number}
                </motion.p>
              ))}
              <motion.p
                variants={linkVariants}
                className="font-baloo2 font-normal text-mainPink text-sm md:text-base cursor-pointer hover:opacity-80 transition-opacity"
              >
                www.sooperbiscuit.com
              </motion.p>
              <motion.div
                variants={containerVariants}
                className="flex justify-center lg:justify-start space-x-4 mt-4"
              >
                <motion.div
                  variants={linkVariants}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="cursor-pointer"
                  onClick={() =>
                    window.open("https://x.com/SooperPakistan", "_blank")
                  }
                >
                  <FaTwitter className="text-mainPink text-xl md:text-2xl" />
                </motion.div>
                <motion.div
                  variants={linkVariants}
                  whileHover={{ scale: 1.2, rotate: -5 }}
                  whileTap={{ scale: 0.9 }}
                  className="cursor-pointer"
                  onClick={() =>
                    window.open(
                      "https://www.instagram.com/sooperpakistan/",
                      "_blank",
                    )
                  }
                >
                  <FaInstagram className="text-mainPink text-xl md:text-2xl" />
                </motion.div>
                <motion.div
                  variants={linkVariants}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="cursor-pointer"
                  onClick={() =>
                    window.open(
                      "https://www.facebook.com/PeekFreansSooper/",
                      "_blank",
                    )
                  }
                >
                  <FaFacebook className="text-mainPink text-xl md:text-2xl" />
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
