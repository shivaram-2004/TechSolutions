import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function WelcomePage() {

  return (

    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 to-purple-600 text-white">

      <motion.div
        initial={{ scale:0.8, opacity:0 }}
        animate={{ scale:1, opacity:1 }}
        className="text-center"
      >

        <h1 className="text-5xl font-bold">
          🎉 Welcome Aboard!
        </h1>

        <p className="mt-6 text-lg">
          Your account has been successfully created.
        </p>

        <Link
          to="/"
          className="inline-block mt-8 bg-white text-indigo-600 px-8 py-3 rounded-lg font-semibold"
        >
          Go to Dashboard
        </Link>

      </motion.div>

    </div>

  );

}

export default WelcomePage;