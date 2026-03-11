import { Link } from "react-router-dom";
import { motion } from "framer-motion";

function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 text-white">

      {/* BACKGROUND BLUR SHAPE */}
      <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-pink-400 opacity-30 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-6 py-28 grid md:grid-cols-2 gap-12 items-center relative z-10">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >

          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Empower Your Business With
            <span className="block text-yellow-300">
              Modern Technology
            </span>
          </h1>

          <p className="mt-6 text-lg text-indigo-100 max-w-lg">
            We deliver cutting-edge solutions in web development,
            AI systems, and cloud platforms to help businesses
            innovate and scale faster.
          </p>

          {/* CTA BUTTONS */}
          <div className="mt-8 flex gap-4">

            <Link
              to="/register"
              className="bg-white text-indigo-600 px-7 py-3 rounded-lg font-semibold shadow-lg hover:scale-105 hover:bg-gray-100 transition"
            >
              Get Started
            </Link>

            <Link
              to="/login"
              className="border border-white px-7 py-3 rounded-lg hover:bg-white hover:text-indigo-600 transition"
            >
              Login
            </Link>

          </div>

        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
          className="flex justify-center"
        >

          <img
            src="https://illustrations.popsy.co/gray/web-design.svg"
            alt="technology illustration"
            className="w-full max-w-sm md:max-w-md"
          />

        </motion.div>

      </div>

    </section>
  );
}

export default HeroSection;