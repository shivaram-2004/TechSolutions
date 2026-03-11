import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { motion } from "framer-motion";

function AboutPage() {

  const stats = [
    { number: "120+", label: "Enterprise Clients" },
    { number: "8+", label: "Years Experience" },
    { number: "45+", label: "Tech Experts" },
    { number: "300+", label: "Projects Delivered" }
  ];

  const timeline = [
    { year: "2017", text: "TechSolutions founded with focus on cloud engineering." },
    { year: "2019", text: "Expanded services into AI and automation platforms." },
    { year: "2021", text: "Reached 100+ global enterprise clients." },
    { year: "2023", text: "Launched advanced data analytics platform." },
    { year: "2025", text: "Serving organizations across 15+ countries." }
  ];

  const clients = [
    "Google",
    "Amazon",
    "Microsoft",
    "Netflix",
    "IBM",
    "Tesla"
  ];

  return (
    <div>

      <Navbar />

      {/* HERO */}

      <section className="relative py-32 bg-white text-center overflow-hidden">

            {/* Floating background shapes */}

            <motion.div
                animate={{ y: [0, -40, 0] }}
                transition={{ duration: 6, repeat: Infinity }}
                className="absolute w-72 h-72 bg-blue-200/30 rounded-full blur-3xl top-10 left-20"
            />

            <motion.div
                animate={{ y: [0, 50, 0] }}
                transition={{ duration: 7, repeat: Infinity }}
                className="absolute w-96 h-96 bg-sky-300/30 rounded-full blur-3xl bottom-0 right-20"
            />

            {/* Heading */}

            <motion.h1
                initial={{ opacity:0, y:30 }}
                animate={{ opacity:1, y:0 }}
                transition={{ duration:0.6 }}
                className="text-5xl font-bold text-blue-600 relative z-10"
            >
                About TechSolutions
            </motion.h1>

            {/* Description */}

            <motion.p
                initial={{ opacity:0 }}
                animate={{ opacity:1 }}
                transition={{ delay:0.3 }}
                className="mt-6 max-w-2xl mx-auto text-gray-600 relative z-10"
            >
                We help companies innovate faster by delivering cutting-edge
                technology solutions in cloud, AI, data engineering and
                enterprise software development.
            </motion.p>

            </section>


      {/* MISSION */}

      <section className="py-24 bg-gray-50">

        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

          <img
            src="/dream.jpg"
            alt="team"
          />

          <div>

            <h2 className="text-3xl font-bold mb-4">
              Our Mission
            </h2>

            <p className="text-gray-600">
              Our mission is to empower organizations with scalable
              digital platforms that accelerate innovation and
              business growth.
            </p>

            <p className="text-gray-600 mt-4">
              With expertise across cloud infrastructure,
              AI automation, and modern software architecture,
              we deliver solutions trusted by global enterprises.
            </p>

          </div>

        </div>

      </section>


      {/* JOURNEY */}

      <section className="py-28" style={{ background: "#f8fbff", fontFamily: "'Georgia', serif" }}>
        <div className="max-w-5xl mx-auto px-6">

            <h2 className="text-center mb-20 text-3xl font-bold" style={{ color: "#0c4a6e", letterSpacing: "-1px" }}>
            Our Journey
            </h2>

            <div className="relative">
            {/* Center spine */}
            <div
                className="absolute left-1/2 top-0 bottom-0 w-px hidden md:block"
                style={{
                background: "linear-gradient(to bottom, #bae6fd, #38bdf8, #bae6fd)",
                transform: "translateX(-50%)",
                }}
            />

            {timeline.map((item, index) => {
                const isLeft = index % 2 === 0;
                return (
                <motion.div
                    key={index}
                    initial={{ opacity: 0, x: isLeft ? -80 : 80 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                    className={`flex items-center mb-12 ${isLeft ? "flex-row" : "flex-row-reverse"} flex-col md:flex-row`}
                >
                    {/* Card */}
                    <div className="w-full md:w-5/12">
                    <div
                        className={`p-6 rounded-2xl ${isLeft ? "md:mr-8" : "md:ml-8"}`}
                        style={{
                        background: "#ffffff",
                        border: "1px solid #bae6fd",
                        boxShadow: "0 4px 24px #0ea5e90a",
                        }}
                    >
                        <h4
                        className="font-bold text-xs tracking-widest uppercase mb-2"
                        style={{ color: "#0ea5e9" }}
                        >
                        {item.year}
                        </h4>
                        <p style={{ color: "#1e3a5f", lineHeight: 1.8, fontSize: "0.95rem" }}>
                        {item.text}
                        </p>
                    </div>
                    </div>

                    {/* Center dot */}
                    <div className="hidden md:flex w-2/12 justify-center z-10">
                    <div
                        className="w-5 h-5 rounded-full border-4"
                        style={{
                        background: "#f8fbff",
                        borderColor: "#38bdf8",
                        boxShadow: "0 0 0 4px #38bdf820",
                        }}
                    />
                    </div>

                    <div className="hidden md:block md:w-5/12" />
                </motion.div>
                );
            })}
            </div>

        </div>
        </section>


      {/* STATS */}

      <section className="py-24 bg-gray-50">

        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-4 gap-10 text-center">

          {stats.map((item, index) => (

            <motion.div
              key={index}
              initial={{ opacity:0, scale:0.8 }}
              whileInView={{ opacity:1, scale:1 }}
              transition={{ delay:index * 0.2 }}
              className="bg-white shadow-md rounded-xl p-8"
            >

              <h3 className="text-4xl font-bold text-indigo-600">
                {item.number}
              </h3>

              <p className="text-gray-600 mt-2">
                {item.label}
              </p>

            </motion.div>

          ))}

        </div>

      </section>


      {/* CLIENTS */}

      <section className="py-24 bg-white">

        <div className="max-w-6xl mx-auto px-6 text-center">

          <h2 className="text-3xl font-bold mb-12">
            Trusted by Global Companies
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-6 gap-8">

            {clients.map((client, index) => (

              <motion.div
                key={index}
                whileHover={{ scale:1.1 }}
                className="bg-gray-50 shadow-sm rounded-lg py-6 font-semibold text-gray-600"
              >
                {client}
              </motion.div>

            ))}

          </div>

        </div>

      </section>


      {/* CULTURE */}

      <section className="py-28 bg-gray-50">

        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

          <div>

            <h2 className="text-3xl font-bold mb-6">
              Culture at TechSolutions
            </h2>

            <p className="text-gray-600">
              Our culture is built around innovation, collaboration,
              and continuous learning. We empower our engineers and
              designers to experiment, create, and push boundaries.
            </p>

            <p className="text-gray-600 mt-4">
              With a remote-first culture and global teams, we bring
              diverse perspectives together to solve complex
              technology challenges for modern enterprises.
            </p>

          </div>

          <img
            src="/img_9969_1.jpg"
            alt="culture"
            />

        </div>

      </section>


      {/* STAFF ENGAGEMENT */}

      <section className="py-24 bg-white">

        <div className="max-w-6xl mx-auto px-6 text-center">

          <h2 className="text-3xl font-bold mb-10">
            Staff Engagement
          </h2>

          <p className="text-gray-600 max-w-3xl mx-auto">
            We believe that great companies are built by empowered
            teams. At TechSolutions we invest in continuous learning,
            innovation workshops, team retreats and collaborative
            culture to ensure every employee grows with the company.
          </p>

          <motion.div
            initial={{ opacity:0, y:40 }}
            whileInView={{ opacity:1, y:0 }}
            className="grid md:grid-cols-3 gap-8 mt-16"
          >

            <div className="bg-gray-50 p-8 rounded-xl shadow-sm">
              Innovation Labs
            </div>

            <div className="bg-gray-50 p-8 rounded-xl shadow-sm">
              Global Team Retreats
            </div>

            <div className="bg-gray-50 p-8 rounded-xl shadow-sm">
              Continuous Learning
            </div>

          </motion.div>

        </div>

      </section>


      {/* FOOTER
      <Footer /> */}

    </div>
  );
}

export default AboutPage;