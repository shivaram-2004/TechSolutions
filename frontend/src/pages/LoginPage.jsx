import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FaGoogle, FaGithub, FaEye, FaEyeSlash } from "react-icons/fa";
import { loginWithGoogle, loginWithGithub } from "../services/authService";

function LoginPage() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [showPassword, setShowPassword] = useState(false);

  const [popup, setPopup] = useState({
    show: false,
    message: "",
    type: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const showPopup = (message, type = "error") => {

    setPopup({ show: true, message, type });

    setTimeout(() => {
      setPopup({ show: false, message: "", type: "" });
    }, 2500);

  };

  const handleSubmit = (e) => {

    e.preventDefault();

    if (!form.email || !form.password) {
      return showPopup("Please fill all fields");
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(
      (u) => u.email === form.email && u.password === form.password
    );

    if (!user) {
      return showPopup("Invalid email or password");
    }

    showPopup("Login successful!", "success");

    setTimeout(() => {
      navigate("/welcome");
    }, 1200);

  };

  const handleGoogle = async () => {
    try {
      const user = await loginWithGoogle();
      localStorage.setItem("user", JSON.stringify(user));
      navigate("/welcome");
    } catch (error) {
      showPopup(error.message);
    }
  };

  const handleGithub = async () => {
    try {
      const user = await loginWithGithub();
      localStorage.setItem("user", JSON.stringify(user));
      navigate("/welcome");
    } catch (error) {
      showPopup(error.message);
    }
  };

  return (

    <div className="min-h-screen grid md:grid-cols-2">

      {/* POPUP */}

      <AnimatePresence>
        {popup.show && (
          <motion.div
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 20, opacity: 1 }}
            exit={{ y: -80, opacity: 0 }}
            className={`fixed top-0 left-1/2 -translate-x-1/2 px-5 py-2 rounded-md shadow-md text-sm text-white z-50 ${
              popup.type === "success" ? "bg-green-500" : "bg-red-500"
            }`}
          >
            {popup.message}
          </motion.div>
        )}
      </AnimatePresence>


      {/* LEFT SIDE (ORIGINAL ILLUSTRATION DESIGN) */}

      <div className="hidden md:flex items-center justify-center bg-gradient-to-br from-indigo-600 to-purple-600 relative overflow-hidden">

        {/* floating shapes */}

        <motion.div
          animate={{ y: [0, -30, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute w-64 h-64 bg-white/10 rounded-full top-20 left-20 blur-2xl"
        />

        <motion.div
          animate={{ y: [0, 40, 0] }}
          transition={{ duration: 7, repeat: Infinity }}
          className="absolute w-72 h-72 bg-pink-400/20 rounded-full bottom-10 right-10 blur-2xl"
        />

        {/* illustration */}

        <motion.img
          initial={{ scale:0.9, opacity:0 }}
          animate={{ scale:1, opacity:1 }}
          transition={{ duration:0.8 }}
          src="https://illustrations.popsy.co/gray/work-from-home.svg"
          alt="login illustration"
          className="w-3/4 z-10"
        />

      </div>


      {/* RIGHT SIDE FORM */}

      <div className="flex items-center justify-center bg-gray-50 px-6">

        <motion.div
          initial={{ opacity:0, y:20 }}
          animate={{ opacity:1, y:0 }}
          className="bg-white shadow-lg rounded-xl p-8 w-full max-w-sm"
        >

          <h2 className="text-2xl font-semibold text-center mb-2">
            Welcome Back
          </h2>

          <p className="text-center text-gray-500 text-sm mb-6">
            Login to continue
          </p>

          {/* FORM */}

          <form onSubmit={handleSubmit} className="space-y-4">

            <input
              type="email"
              name="email"
              placeholder="Email"
              onChange={handleChange}
              className="w-full border border-gray-300 px-3 py-2 rounded-md text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
            />

            <div className="relative">

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Password"
                onChange={handleChange}
                className="w-full border border-gray-300 px-3 py-2 rounded-md text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
              />

              <button
                type="button"
                className="absolute right-3 top-2.5 text-gray-400"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash/> : <FaEye/>}
              </button>

            </div>

            <button
              className="w-full bg-indigo-600 text-white py-2 rounded-md text-sm hover:bg-indigo-700 transition"
            >
              Login
            </button>

          </form>


          {/* REGISTER LINK */}

          <p className="text-center text-sm mt-5 text-gray-500">

            Don't have an account?

            <Link
              to="/register"
              className="text-indigo-600 ml-1 font-medium"
            >
              Register
            </Link>

          </p>


          {/* SOCIAL LOGIN */}

          <div className="flex gap-3 mt-6">

            <button
              onClick={handleGoogle}
              className="flex-1 border rounded-md py-2 flex items-center justify-center gap-2 text-sm hover:bg-gray-100"
            >
              <FaGoogle className="text-red-500"/>
              Google
            </button>

            <button
              onClick={handleGithub}
              className="flex-1 border rounded-md py-2 flex items-center justify-center gap-2 text-sm hover:bg-gray-100"
            >
              <FaGithub/>
              Github
            </button>

          </div>

        </motion.div>

      </div>

    </div>

  );

}

export default LoginPage;