import React from "react";
import { motion } from "framer-motion";
import { Code, Globe, Cpu, LineChart } from "lucide-react";

const heroFeatures = [
  { icon: <Code className="w-6 h-6" />, text: "Custom Software" },
  { icon: <Globe className="w-6 h-6" />, text: "Global Solutions" },
  { icon: <Cpu className="w-6 h-6" />, text: "AI & ML" },
  { icon: <LineChart className="w-6 h-6" />, text: "Digital Growth" },
];

const Hero = () => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="relative h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 overflow-hidden"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute w-96 h-96 -top-48 -left-48 bg-blue-500/20 rounded-full blur-3xl"></div>
        <div className="absolute w-96 h-96 -bottom-48 -right-48 bg-blue-600/20 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative inline-block mb-6"
        >
          <span className="px-4 py-2 text-sm font-semibold text-blue-200 bg-blue-500/10 rounded-full">
            Welcome to IVORYWOO
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-5xl md:text-7xl font-bold mb-6"
        >
          <span className="text-white">Innovative </span>
          <span className="bg-gradient-to-r from-blue-400 to-blue-600 text-transparent bg-clip-text">Computing </span>
          <span className="text-white">Services</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-xl md:text-2xl mb-12 text-blue-100 max-w-2xl"
        >
          Empowering businesses through cutting-edge technology solutions and digital transformation.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col md:flex-row gap-4 mb-16"
        >
          <a
            href="#contact"
            className="bg-blue-600 text-white font-bold py-4 px-8 rounded-lg hover:bg-blue-700 transition duration-300 flex items-center justify-center group"
          >
            Get Started
            <svg className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
          <a
            href="#services"
            className="bg-white/10 text-white font-bold py-4 px-8 rounded-lg hover:bg-white/20 transition duration-300"
          >
            Explore Services
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {heroFeatures.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.8 + index * 0.1 }}
              className="flex flex-col items-center"
            >
              <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center text-blue-300 mb-3">
                {feature.icon}
              </div>
              <span className="text-blue-100 text-sm">{feature.text}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
       
};

export default Hero;
