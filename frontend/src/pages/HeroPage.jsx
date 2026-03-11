import { useState, useEffect } from "react";
import { FaArrowUp, FaRobot } from "react-icons/fa";
import { motion } from "framer-motion";

import HeroSection from "../components/HeroSection";
import Footer from "../components/Footer";

import WhyChooseUs from "../sections/WhyChooseUs";
import HowItWorks from "../sections/HowItWorks";
import StatsSection from "../sections/StatsSection";
import ServicesSection from "../sections/ServicesSection";
import CTASection from "../sections/CTASection";
import WhatWeDoSection from "../sections/WhatWeDoSection";

import ChatBot from "../components/ChatBot";

function HeroPage() {

  const [showTop, setShowTop] = useState(false);
  const [openChat, setOpenChat] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowTop(true);
      } else {
        setShowTop(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <div className="bg-gray-50 relative">

      <HeroSection />
      <WhatWeDoSection />
      <WhyChooseUs />
      <HowItWorks />
      <StatsSection />
      <ServicesSection />
      <CTASection />

      {/* CHATBOT COMPONENT */}
      {openChat && <ChatBot closeChat={() => setOpenChat(false)} />}

      {/* FLOATING BUTTONS */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-4 z-50">

              {/* CHATBOT BUTTON */}
              <div className="fixed bottom-6 right-6 flex flex-col items-end gap-2 z-50">

        {/* AI INDICATOR */}
        {!openChat && (
          <div className="bg-white shadow-md border rounded-lg px-3 py-2 text-sm text-gray-700 animate-bounce">
            🤖 Ask our AI assistant
          </div>
        )}

        {/* CHATBOT BUTTON */}
        {!openChat && (
          <motion.button
            whileHover={{ scale:1.1 }}
            whileTap={{ scale:0.9 }}
            onClick={() => setOpenChat(true)}
            className="bg-blue-600 text-white w-14 h-14 rounded-full shadow-lg flex items-center justify-center hover:bg-blue-700"
          >
            <FaRobot size={22}/>
          </motion.button>
        )}

        {/* SCROLL TO TOP */}
        {showTop && (
          <motion.button
            initial={{ opacity:0, y:20 }}
            animate={{ opacity:1, y:0 }}
            whileHover={{ scale:1.1 }}
            whileTap={{ scale:0.9 }}
            onClick={scrollToTop}
            className="bg-white text-blue-600 border w-12 h-12 rounded-full shadow-lg flex items-center justify-center"
          >
            <FaArrowUp />
          </motion.button>
        )}

      </div>

        {/* SCROLL TO TOP */}
        {showTop && (
          <motion.button
            initial={{ opacity:0, y:20 }}
            animate={{ opacity:1, y:0 }}
            whileHover={{ scale:1.1 }}
            whileTap={{ scale:0.9 }}
            onClick={scrollToTop}
            className="bg-white text-blue-600 border w-12 h-12 rounded-full shadow-lg flex items-center justify-center"
          >
            <FaArrowUp />
          </motion.button>
        )}

      </div>

    </div>
  );
}

export default HeroPage;