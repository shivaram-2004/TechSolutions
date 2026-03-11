import { motion } from "framer-motion";
import ServiceCard from "../components/ServiceCard";

import {
  FaCode,
  FaCloud,
  FaRobot,
  FaMobileAlt,
  FaDatabase,
  FaShieldAlt
} from "react-icons/fa";

import {
  SiReact,
  SiNodedotjs,
  SiNextdotjs,
  SiTailwindcss,
  SiDocker,
  SiPython,
  SiTensorflow
} from "react-icons/si";

function ServicesSection() {
  return (
    <section className="py-24 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-center"
        >
          Our Services
        </motion.h2>

        <p className="text-gray-500 text-center mt-4">
          We help companies innovate and scale using cutting-edge technology.
        </p>

        <div className="grid md:grid-cols-3 gap-12 mt-16">

          <ServiceCard
            icon={<FaCode />}
            title="Web Development"
            description="Modern scalable applications using React ecosystem."
            tech={[
              <SiReact />,
              <SiNodedotjs />,
              <SiNextdotjs />,
              <SiTailwindcss />
            ]}
            experience="10+ Years Experience"
          />

          <ServiceCard
            icon={<FaCloud />}
            title="Cloud Solutions"
            description="Secure cloud infrastructure and DevOps automation."
            tech={[
              <SiDocker />,
              <SiTailwindcss />,
              <SiNextdotjs />
            ]}
            experience="8+ Years Experience"
          />

          <ServiceCard
            icon={<FaRobot />}
            title="AI Solutions"
            description="Machine learning and intelligent automation."
            tech={[
              <SiPython />,
              <SiTensorflow />,
              <SiReact />,
              <SiNodedotjs />
            ]}
            experience="6+ Years Experience"
          />

          <ServiceCard
            icon={<FaMobileAlt />}
            title="Mobile Apps"
            description="Cross-platform mobile applications."
            tech={[
              <SiReact />,
              <SiTailwindcss />
            ]}
            experience="7+ Years Experience"
          />

          <ServiceCard
            icon={<FaDatabase />}
            title="Data Engineering"
            description="Design modern data pipelines and analytics platforms."
            tech={[

              <SiPython />,
              <SiReact />
            ]}
            experience="9+ Years Experience"
          />

          <ServiceCard
            icon={<FaShieldAlt />}
            title="Cyber Security"
            description="Enterprise-grade infrastructure security."
            tech={[
                <SiDocker />,
                <SiTailwindcss />,
                <SiNextdotjs />
                ]}
            experience="12+ Years Experience"
          />

        </div>

      </div>

    </section>
  );
}

export default ServicesSection;