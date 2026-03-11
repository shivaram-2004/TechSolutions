import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaGoogle, FaGithub, FaEye, FaEyeSlash } from "react-icons/fa";
import { motion } from "framer-motion";
import { loginWithGoogle, loginWithGithub } from "../services/authService";

function RegisterPage() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: ""
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [strength, setStrength] = useState("");

  const handleChange = (e) => {

    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value
    });

    if (name === "password") {
      checkStrength(value);
    }
  };

  const checkStrength = (password) => {

    if (password.length < 6) {
      setStrength("Weak");
    } else if (password.length < 10) {
      setStrength("Medium");
    } else {
      setStrength("Strong");
    }

  };

  const validate = () => {

    let newErrors = {};

    const nameRegex = /^[A-Za-z\s]+$/;
    const emailRegex = /^[a-zA-Z][^\s@]+@[^\s@]+\.[^\s@]+$/;
    const mobileRegex = /^[0-9]{10}$/;

    if (!nameRegex.test(form.name)) {
      newErrors.name = "Name should not contain numbers";
    }

    if (!emailRegex.test(form.email)) {
      newErrors.email = "Email must not start with a number";
    }

    if (!mobileRegex.test(form.mobile)) {
      newErrors.mobile = "Mobile must be exactly 10 digits";
    }

    if (form.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (form.password !== form.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    return newErrors;

  };

  const handleSubmit = (e) => {

    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});

    const userData = {
      name: form.name,
      email: form.email,
      mobile: form.mobile,
      password: form.password
    };

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const userExists = users.find(user => user.email === userData.email);

    if (userExists) {
      setErrors({ email: "User with this email already exists" });
      return;
    }

    users.push(userData);

    localStorage.setItem("users", JSON.stringify(users));

    setTimeout(() => {
      navigate("/welcome");
    }, 800);

  };

  const handleGoogle = async () => {

    const user = await loginWithGoogle();

    localStorage.setItem("user", JSON.stringify(user));

    navigate("/dashboard");

  };

  const handleGithub = async () => {

    const user = await loginWithGithub();

    localStorage.setItem("user", JSON.stringify(user));

    navigate("/dashboard");

  };

  return (

    <div className="min-h-screen grid md:grid-cols-2">

      {/* LEFT SIDE */}

      <div className="hidden md:flex flex-col justify-center px-20 bg-gradient-to-br from-indigo-600 to-purple-600 text-white">

        <motion.h1
          initial={{ opacity:0, y:20 }}
          animate={{ opacity:1, y:0 }}
          className="text-5xl font-bold"
        >
          Build Faster With Our Platform
        </motion.h1>

        <p className="mt-6 text-lg text-indigo-100">
          Join thousands of developers and businesses using our
          modern SaaS infrastructure to scale their products.
        </p>

      </div>

      {/* RIGHT SIDE FORM */}

      <div className="flex items-center justify-center bg-gray-50">

        <motion.div
          initial={{ opacity:0, y:30 }}
          animate={{ opacity:1, y:0 }}
          className="bg-white shadow-xl rounded-2xl p-10 w-full max-w-md"
        >

          <h2 className="text-3xl font-bold text-center mb-6">
            Create your account
          </h2>

          {/* SOCIAL LOGIN */}

          <button
            onClick={handleGoogle}
            className="w-full border py-2 rounded-lg flex items-center justify-center gap-3 hover:bg-gray-50"
          >
            <FaGoogle className="text-red-500"/>
            Continue with Google
          </button>

          <button
            onClick={handleGithub}
            className="w-full border py-2 rounded-lg flex items-center justify-center gap-3 mt-3 hover:bg-gray-50"
          >
            <FaGithub/>
            Continue with Github
          </button>

          <div className="flex items-center gap-3 my-6">
            <hr className="flex-1"/>
            <span className="text-gray-400 text-sm">OR</span>
            <hr className="flex-1"/>
          </div>

          {/* FORM */}

          <form onSubmit={handleSubmit}>

            <input
              name="name"
              placeholder="Full Name"
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded-lg mb-1 text-sm"
            />

            {errors.name && <p className="text-red-500 text-sm mb-2">{errors.name}</p>}

            <input
              name="email"
              placeholder="Email"
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded-lg mb-1 text-sm"
            />

            {errors.email && <p className="text-red-500 text-sm mb-2">{errors.email}</p>}

            <input
              name="mobile"
              placeholder="Mobile Number"
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded-lg mb-1 text-sm"
            />

            {errors.mobile && <p className="text-red-500 text-sm mb-2">{errors.mobile}</p>}

            {/* PASSWORD */}

            <div className="relative">

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Password"
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded-lg mb-1 text-sm"
              />

              <button
                type="button"
                className="absolute right-3 top-2.5"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash/> : <FaEye/>}
              </button>

            </div>

            <p className={`text-sm mb-2 ${
              strength === "Weak" ? "text-red-500"
              : strength === "Medium" ? "text-yellow-500"
              : "text-green-500"
            }`}>
              {strength && `Password Strength: ${strength}`}
            </p>

            {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}

            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded-lg mt-2 text-sm"
            />

            {errors.confirmPassword && <p className="text-red-500 text-sm">{errors.confirmPassword}</p>}

            <button
              className="w-full bg-indigo-600 text-white py-2 rounded-lg mt-5 hover:bg-indigo-700"
            >
              Create Account
            </button>

          </form>

          <p className="text-center text-sm mt-5">

            Already have an account?

            <Link
              to="/login"
              className="text-indigo-600 ml-1"
            >
              Login
            </Link>

          </p>

        </motion.div>

      </div>

    </div>

  );

}

export default RegisterPage;