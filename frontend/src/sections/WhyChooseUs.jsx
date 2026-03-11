import { motion } from "framer-motion";
import { FaBolt, FaShieldAlt, FaUsers, FaChartLine } from "react-icons/fa";

function WhyChooseUs() {
  const features = [
    {
      icon: <FaBolt />,
      title: "Fast Performance",
      description: "Our systems are optimized for speed and scalability."
    },
    {
      icon: <FaShieldAlt />,
      title: "Secure Infrastructure",
      description: "Enterprise-grade security protecting your data."
    },
    {
      icon: <FaUsers />,
      title: "Customer Focused",
      description: "Solutions built around real customer needs."
    },
    {
      icon: <FaChartLine />,
      title: "Data Driven",
      description: "Make decisions using advanced analytics and insights."
    }
  ];

  return (
    <section className="py-24 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-center"
        >
          Why Choose Us
        </motion.h2>

        <p className="text-gray-500 text-center mt-4">
          We deliver reliable technology solutions that help businesses grow.
        </p>

        <div className="grid md:grid-cols-4 gap-10 mt-16">

          {features.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="bg-gray-50 p-8 rounded-xl shadow-md text-center"
            >
              <div className="text-indigo-600 text-4xl mb-4">
                {item.icon}
              </div>

              <h3 className="font-semibold text-lg mb-2">
                {item.title}
              </h3>

              <p className="text-gray-500 text-sm">
                {item.description}
              </p>
            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default WhyChooseUs;