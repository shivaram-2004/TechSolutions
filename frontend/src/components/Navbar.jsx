import { Link } from "react-router-dom";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  return (

    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-lg bg-white/80">

      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* LOGO */}

        <motion.div
          initial={{ opacity:0, x:-20 }}
          animate={{ opacity:1, x:0 }}
        >
          <Link to="/" className="flex items-center gap-2">

        <img
            src="/logo.jpg"
            alt="TechSolutions Logo"
            className="h-8 w-auto"
        />
        

        <span className="text-xl font-bold text-sky-400 hover:text-sky-500 transition">
          TechSolutions
        </span>

      </Link>
        </motion.div>



    <div className="hidden md:flex gap-8 text-gray-700 font-medium">

    <Link
        to="/"
        className="relative group"
    >
        Home
        <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-indigo-600 transition-all group-hover:w-full"/>
    </Link>

    <Link
        to="/services"
        className="relative group"
    >
        Services
        <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-indigo-600 transition-all group-hover:w-full"/>
    </Link>

    <Link
        to="/about"
        className="relative group"
    >
        About Us
        <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-indigo-600 transition-all group-hover:w-full"/>
    </Link>

    <Link
        to="/contact"
        className="relative group"
    >
        Contact
        <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-indigo-600 transition-all group-hover:w-full"/>
    </Link>

    </div>


        {/* RIGHT BUTTONS 

        <div className="hidden md:flex gap-3">

          <Link
            to="/login"
            className="px-5 py-2 rounded-lg border border-indigo-500 text-indigo-600 hover:bg-indigo-50 transition"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="px-5 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition shadow-md"
          >
            Get Started
          </Link>

        </div>*/}


        {/* MOBILE MENU BUTTON */}

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-xl text-gray-700"
        >
          {menuOpen ? <FaTimes/> : <FaBars/>}
        </button>

      </div>


      {/* MOBILE MENU */}

      <AnimatePresence>

        {menuOpen && (

          <motion.div
            initial={{ opacity:0, y:-20 }}
            animate={{ opacity:1, y:0 }}
            exit={{ opacity:0, y:-20 }}
            className="md:hidden bg-white/95 backdrop-blur-lg shadow-lg border-t"
          >

            <div className="flex flex-col items-center gap-6 py-6 text-gray-700 font-medium">

              <a href="#home" onClick={()=>setMenuOpen(false)}>Home</a>
              <a href="#services" onClick={()=>setMenuOpen(false)}>Services</a>
              <a href="#about" onClick={()=>setMenuOpen(false)}>About</a>
              <a href="#contact" onClick={()=>setMenuOpen(false)}>Contact</a>

              <Link
                to="/login"
                onClick={()=>setMenuOpen(false)}
                className="px-6 py-2 border border-indigo-500 rounded-lg text-indigo-600"
              >
                Login
              </Link>

              <Link
                to="/register"
                onClick={()=>setMenuOpen(false)}
                className="px-6 py-2 bg-indigo-600 text-white rounded-lg"
              >
                Get Started
              </Link>

            </div>

          </motion.div>

        )}

      </AnimatePresence>

    </nav>

  );

}

export default Navbar;