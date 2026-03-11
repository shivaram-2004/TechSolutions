import { motion } from "framer-motion";
import CountUp from "react-countup";
import { useEffect, useState } from "react";
import { FaEye, FaUsers, FaBuilding, FaServer } from "react-icons/fa";

function StatsSection() {

  const [visitorCount, setVisitorCount] = useState(0);

  useEffect(() => {

    let count = sessionStorage.getItem("visitorCount");

    if (!count) {
      count = 1;
    } else {
      count = parseInt(count) + 1;
    }

    sessionStorage.setItem("visitorCount", count);
    setVisitorCount(count);

  }, []);

  const stats = [
    {
      number: visitorCount,
      label: "Session Visitors",
      suffix: "+",
      icon: <FaEye />
    },
    {
      number: 10240,
      label: "Active Users",
      suffix: "+",
      icon: <FaUsers />
    },
    {
      number: 520,
      label: "Enterprise Clients",
      suffix: "+",
      icon: <FaBuilding />
    },
    {
      number: 99.9,
      label: "System Uptime",
      suffix: "%",
      icon: <FaServer />
    }
  ];

  return (
    <section className="py-24 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        {/* SECTION TITLE */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-center"
        >
          Our Platform In Numbers
        </motion.h2>

        <p className="text-gray-500 text-center mt-4">
          Trusted by businesses and professionals worldwide.
        </p>

        {/* STATS */}
        <div className="grid md:grid-cols-4 gap-12 mt-16 text-center">

          {stats.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -4 }}
              className="flex flex-col items-center"
            >

              {/* ICON */}
              <div className="text-indigo-600 text-3xl mb-4">
                {item.icon}
              </div>

              {/* NUMBER */}
              <h3 className="text-4xl font-bold text-gray-900">

                <CountUp
                  end={item.number}
                  duration={2}
                  separator=","
                />

                {item.suffix}

              </h3>

              {/* LABEL */}
              <p className="mt-2 text-gray-500">
                {item.label}
              </p>

            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default StatsSection;