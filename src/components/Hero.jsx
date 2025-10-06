import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="relative h-screen bg-cover bg-center bg-fixed"
      style={{
        backgroundImage:
          "url('https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1')",
      }}
    >
      <div className="absolute inset-0 bg-black/50"></div>
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-5xl md:text-7xl font-bold mb-6 text-blue-800"
        >
          <span className="text-white">Innovative </span>
          <span className="text-blue-600">Computing </span>
          <span className="text-white">Services</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-xl md:text-2xl mb-12 text-gray-100"
        >
          Your partner in digital transformation.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="flex gap-4"
        >
          <a
            href="#contact"
            className="bg-blue-700 text-white font-bold py-4 px-8 rounded-full hover:bg-gray-100 hover:text-black transition duration-300"
          >
            Get in Touch
          </a>
          <a
            href="#services"
            className="bg-transparent border-2 border-blue-700 text-white font-bold py-4 px-8 rounded-full hover:bg-white/10 transition duration-300"
          >
            Our Services
          </a>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Hero;
