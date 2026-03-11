import { motion } from "framer-motion";
import { useState } from "react";

function ServiceCard({ icon, title, description, tech, experience }) {

  const [expanded, setExpanded] = useState(false);
  const [hovered, setHovered] = useState(false);

  const handleClick = () => {
    setExpanded(true);
  };

  const handleLeave = () => {
    setHovered(false);
    setExpanded(false);
  };

  return (
    <motion.div
      animate={{ y: [0, -8, 0] }}
      transition={{ repeat: Infinity, duration: 6 }}

      whileHover={!expanded ? { scale: 1.05 } : {}}

      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleLeave}
      onClick={handleClick}

      className="relative bg-gray-50 p-8 rounded-xl shadow-md hover:shadow-xl transition overflow-hidden cursor-pointer"
    >

      {/* GLOW EFFECT */}
      <div
        className={`absolute inset-0 bg-indigo-500 blur-xl transition
        ${hovered && !expanded ? "opacity-10" : "opacity-0"}`}
      ></div>

      {/* DEFAULT VIEW */}
      {!hovered && !expanded && (
        <div className="relative z-10">

          <div className="text-indigo-600 text-4xl mb-4">
            {icon}
          </div>

          <h3 className="text-xl font-semibold mb-2">
            {title}
          </h3>

          <p className="text-gray-500 text-sm">
            {description}
          </p>

        </div>
      )}

      {/* HOVER VIEW */}
      {hovered && !expanded && (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">

          <h3 className="text-lg font-semibold mb-4">
            Tech Stack
          </h3>

          <div className="flex gap-4 text-2xl text-indigo-600 mb-4">

            {tech.map((item, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.2 }}
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
              >
                {item}
              </motion.div>
            ))}

          </div>

          <p className="text-sm text-gray-500">
            {experience}
          </p>

        </div>
      )}

      {/* EXPANDED VIEW */}
      {expanded && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="relative z-10 text-center"
        >

          <div className="text-indigo-600 text-4xl mb-4">
            {icon}
          </div>

          <h3 className="text-xl font-semibold mb-3">
            {title}
          </h3>

          <p className="text-gray-600 text-sm mb-4">
            Our team builds scalable, secure and high-performance solutions
            designed for modern digital businesses and startups.
          </p>

          <a
            href="#"
            className="text-indigo-600 font-semibold hover:underline"
          >
            Learn More →
          </a>

        </motion.div>
      )}

    </motion.div>
  );
}

export default ServiceCard;