import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";
import { Link } from "react-router-dom";

function CTASection() {

  const reviews = [
    {
      name: "Sarah Johnson",
      role: "CTO, TechNova",
      review:
        "Their engineering team helped us scale our platform globally. The architecture and cloud setup were exceptional."
    },
    {
      name: "Michael Chen",
      role: "Founder, AIWorks",
      review:
        "We partnered with them for AI solutions and the results exceeded our expectations."
    },
    {
      name: "David Martinez",
      role: "Product Lead, FinEdge",
      review:
        "Reliable, skilled, and incredibly fast delivery. Their developers truly understand modern technologies."
    },
    {
      name: "Anna Rodriguez",
      role: "CEO, DataSphere",
      review:
        "Amazing experience working with their team. Our platform performance improved significantly."
    },
    {
      name: "James Carter",
      role: "VP Engineering, CloudBridge",
      review:
        "Professional engineers, excellent communication, and top-tier delivery."
    }
  ];

  return (
    <section className="py-24 bg-white overflow-hidden">

      <div className="max-w-7xl mx-auto px-6">

        {/* TITLE */}
        <h2 className="text-4xl font-bold text-center">
          What Our Clients Say
        </h2>

        <p className="text-gray-500 text-center mt-4">
          Trusted by startups and enterprises worldwide.
        </p>

        {/* AUTO SCROLL TESTIMONIALS */}
        <div className="relative mt-16 overflow-hidden">

          <motion.div
            className="flex gap-8"
            animate={{ x: ["0%", "-100%"] }}
            transition={{
              ease: "linear",
              duration: 25,
              repeat: Infinity
            }}
          >

            {[...reviews, ...reviews].map((review, index) => (

              <motion.div
                key={index}
                whileHover={{ y: -6 }}
                className="min-w-[320px] bg-gray-50 p-6 rounded-xl shadow-md"
              >

                {/* STARS */}
                <div className="flex text-yellow-400 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} />
                  ))}
                </div>

                {/* REVIEW */}
                <p className="text-gray-600 text-sm leading-relaxed">
                  "{review.review}"
                </p>

                {/* CLIENT */}
                <div className="mt-4">
                  <p className="font-semibold text-gray-900">
                    {review.name}
                  </p>

                  <p className="text-sm text-gray-500">
                    {review.role}
                  </p>
                </div>

              </motion.div>

            ))}

          </motion.div>

        </div>

        {/* CTA */}
        <div className="text-center mt-20">

          <h3 className="text-3xl font-bold">
            Ready to Transform Your Business?
          </h3>

          <p className="text-gray-500 mt-4">
            Join hundreds of organizations already using our solutions.
          </p>

          <Link
            to="/register"
            className="inline-block mt-8 bg-indigo-600 text-white px-10 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
          >
            Get Started Today
          </Link>

        </div>

      </div>

    </section>
  );
}

export default CTASection;