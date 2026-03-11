import { motion } from "framer-motion";
import { FaUser, FaSearch, FaChartLine, FaRocket } from "react-icons/fa";

function HowItWorks() {

  const steps = [
    {
      icon: <FaUser />,
      title: "Client Visits",
      description: "A customer visits the platform looking for solutions."
    },
    {
      icon: <FaSearch />,
      title: "Understand Needs",
      description: "We analyze their requirements and understand business goals."
    },
    {
      icon: <FaChartLine />,
      title: "Analyze Resources",
      description: "Our system evaluates data, infrastructure, and resources."
    },
    {
      icon: <FaRocket />,
      title: "Deliver Solution",
      description: "We implement optimized technology solutions for success."
    }
  ];

  return (
    <section className="py-24 bg-gray-50">

      <div className="max-w-7xl mx-auto px-6 text-center">

        {/* TITLE */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold"
        >
          How It Works
        </motion.h2>

        <p className="text-gray-500 mt-4">
          Our process ensures every client receives the best solution.
        </p>

        {/* PROCESS FLOW */}
        <div className="mt-16 grid md:grid-cols-4 gap-10 relative">

          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="flex flex-col items-center text-center"
            >

              {/* ICON */}
              <div className="bg-indigo-600 text-white w-16 h-16 flex items-center justify-center rounded-full text-2xl shadow-lg">
                {step.icon}
              </div>

              {/* LINE CONNECTOR */}
              {index !== steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-[calc(25%*(index+1))] w-24 h-[2px] bg-indigo-200"></div>
              )}

              {/* TEXT */}
              <h3 className="mt-6 text-lg font-semibold">
                {step.title}
              </h3>

              <p className="text-gray-500 mt-2 text-sm max-w-xs">
                {step.description}
              </p>

            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default HowItWorks;