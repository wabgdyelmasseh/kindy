import React from "react";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="bg-blue-900 text-white flex flex-col md:flex-row items-center justify-between px-12 py-20">
      <motion.div
        className="max-w-lg space-y-6"
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl font-bold leading-snug">
          Discover your health status accurately with artificial intelligence
        </h2>
        <p className="text-gray-300">
          Analyze X-ray or lab images to learn about the likelihood of kidney disease in seconds.
        </p>
        <button className="bg-blue-600 px-5 py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
          Upload Image
        </button>
      </motion.div>

      <motion.img
        src="https://img.icons8.com/color/512/kidney.png
"
        alt="Kidney illustration"
        className="w-80 mt-10 md:mt-0"
        
      />
    </section>
  );
}
