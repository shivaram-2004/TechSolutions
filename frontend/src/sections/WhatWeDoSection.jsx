import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaLaptopCode,
  FaCloud,
  FaRobot,
  FaChartLine
} from "react-icons/fa";

function WhatWeDoSection() {

  const services = [
    {
      title: "Custom Software",
      icon: <FaLaptopCode />,
      description:
        "We build scalable enterprise-grade applications using modern frameworks.",
      details:
        "Our team develops tailored digital products designed to meet unique business needs. We focus on performance, scalability, and seamless user experience.",
      features: [
        "Enterprise web applications",
        "API and backend systems",
        "Modern frontend frameworks",
        "Scalable architecture"
      ]
    },
    {
      title: "Cloud Infrastructure",
      icon: <FaCloud />,
      description:
        "Secure and scalable cloud infrastructure across AWS, Azure and GCP.",
      details:
        "We help businesses migrate, optimize, and scale their infrastructure in the cloud with modern DevOps practices and automation.",
      features: [
        "Cloud migration services",
        "Infrastructure automation",
        "Containerized deployments",
        "High availability architecture"
      ]
    },
    {
      title: "AI & Automation",
      icon: <FaRobot />,
      description:
        "AI-powered automation solutions to streamline workflows.",
      details:
        "Our AI solutions help companies automate complex processes, analyze data faster, and create intelligent products.",
      features: [
        "Machine learning models",
        "AI-powered automation",
        "Chatbots and NLP solutions",
        "Predictive analytics"
      ]
    },
    {
      title: "Data & Analytics",
      icon: <FaChartLine />,
      description:
        "Transform raw data into actionable insights with modern analytics.",
      details:
        "We build powerful data pipelines and analytics platforms to help organizations make data-driven decisions.",
      features: [
        "Data engineering pipelines",
        "Business intelligence dashboards",
        "Real-time analytics",
        "Data warehouse solutions"
      ]
    }
  ];

  const [active, setActive] = useState(0);

  return (

    <section className="py-24 bg-white">

      <div className="max-w-6xl mx-auto px-6">

        {/* TAB NAVIGATION */}

        <div className="flex flex-wrap justify-center gap-4 bg-gray-100 p-3 rounded-full">

          {services.map((service, index) => (

            <button
              key={index}
              onMouseEnter={() => setActive(index)}
              className={`px-6 py-2 rounded-full font-medium transition
                ${
                  active === index
                    ? "bg-indigo-600 text-white shadow"
                    : "text-gray-600 hover:bg-gray-200"
                }`}
            >
              {service.title}
            </button>

          ))}

        </div>


        {/* SERVICE CONTENT */}

        <div className="mt-16 text-center">

          <AnimatePresence mode="wait">

            <motion.div
              key={active}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.4 }}
              className="max-w-3xl mx-auto"
            >

              <div className="text-indigo-600 text-5xl flex justify-center mb-6">
                {services[active].icon}
              </div>

              <h3 className="text-3xl font-bold mb-4">
                {services[active].title}
              </h3>

              <p className="text-gray-500 text-lg mb-6">
                {services[active].description}
              </p>

              {/* LARGE CONTEXT */}
              <p className="text-gray-600 mb-6">
                {services[active].details}
              </p>

              {/* FEATURE LIST */}
              <ul className="text-left max-w-md mx-auto space-y-2 mb-6">

                {services[active].features.map((item, index) => (

                  <li
                    key={index}
                    className="flex items-center gap-2 text-gray-600"
                  >
                    ✓ {item}
                  </li>

                ))}

              </ul>

              {/* CTA */}
              <a
                href="#"
                className="inline-block mt-2 text-indigo-600 font-semibold hover:underline"
              >
                Learn More →
              </a>

            </motion.div>

          </AnimatePresence>

        </div>

      </div>

    </section>

  );

}

export default WhatWeDoSection;