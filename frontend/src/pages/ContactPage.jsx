import { useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaRobot
} from "react-icons/fa";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ChatBot from "../components/ChatBot";

const CONTACTS = [
  {
    icon: FaEnvelope,
    title: "Email Us",
    value: "support@techsolutions.com",
    link: "mailto:support@techsolutions.com"
  },
  {
    icon: FaPhoneAlt,
    title: "Call Us",
    value: "+1 (800) 000-0000",
    link: "tel:+18000000000"
  },
  {
    icon: FaMapMarkerAlt,
    title: "Visit Us",
    value: "123 Innovation Ave",
    link: "#"
  }
];

function ContactPage() {
  const [openChat, setOpenChat] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form);
    alert("Message sent!");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Scroll Progress */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-1 bg-blue-600 origin-left z-50"
      />

      <Navbar />

      {/* HERO */}
      <section className="text-center py-20 px-6">
        <h1 className="text-5xl font-bold text-slate-900 mb-4">
          Contact <span className="text-blue-600">Us</span>
        </h1>
        <p className="text-slate-600 max-w-xl mx-auto">
          Have questions or a project idea? We'd love to hear from you.
        </p>
      </section>

      {/* CONTACT CARDS */}
      <section className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6 px-6 pb-16">
        {CONTACTS.map((item, i) => {
          const Icon = item.icon;
          return (
            <motion.a
              key={i}
              href={item.link}
              whileHover={{ y: -5 }}
              className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition text-center"
            >
              <Icon className="text-blue-600 mx-auto mb-3" size={24} />
              <h3 className="font-semibold text-lg">{item.title}</h3>
              <p className="text-slate-500">{item.value}</p>
            </motion.a>
          );
        })}
      </section>

      {/* CONTACT FORM */}
      <section className="max-w-4xl mx-auto bg-white rounded-xl shadow p-8 mb-20">
        <h2 className="text-2xl font-bold mb-6 text-slate-900">
          Send a Message
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            required
            placeholder="Your Name"
            className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <input
            required
            type="email"
            placeholder="Email Address"
            className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <textarea
            required
            rows="5"
            placeholder="Your Message"
            className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
          />

          <button className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
            <FaPaperPlane />
            Send Message
          </button>

        </form>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-6 pb-24">
        <h2 className="text-3xl font-bold mb-6 text-center">
          Frequently Asked Questions
        </h2>

        <div className="space-y-4">
          {[
            {
              q: "How fast do you respond?",
              a: "Usually within 24 hours."
            },
            {
              q: "Do you build custom solutions?",
              a: "Yes, we tailor solutions to your needs."
            },
            {
              q: "Do you offer support?",
              a: "We provide 24/7 enterprise support."
            }
          ].map((faq, i) => (
            <details
              key={i}
              className="bg-white p-4 rounded-lg border cursor-pointer"
            >
              <summary className="font-semibold">{faq.q}</summary>
              <p className="text-slate-600 mt-2">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CHATBOT */}
      {openChat && <ChatBot closeChat={() => setOpenChat(false)} />}

      {/* FLOATING AI BUTTON */}
      {!openChat && (
        <div className="fixed bottom-6 right-6 flex flex-col items-end gap-2">
          <div className="bg-white shadow px-3 py-1 text-sm rounded">
            Ask AI
          </div>

          <button
            onClick={() => setOpenChat(true)}
            className="relative w-14 h-14 bg-blue-600 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-blue-700"
          >
            <FaRobot size={22} />

            <span className="absolute -top-1 -right-1 bg-cyan-500 text-white text-xs px-2 rounded-full">
              AI
            </span>
          </button>
        </div>
      )}

      <Footer />
    </div>
  );
}

export default ContactPage;