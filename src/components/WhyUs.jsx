import React from "react";
import { motion } from "framer-motion";
import {
  Stars,
  Trophy,
  Users,
  Clock,
  Globe2,
  Shield,
  Headphones,
  Sparkles,
} from "lucide-react";

const reasons = [
  {
    icon: <Trophy className="w-6 h-6" />,
    title: "Industry Expertise",
    description: "Deep domain knowledge across major industries",
  },
  {
    icon: <Globe2 className="w-6 h-6" />,
    title: "Global Reach",
    description: "Worldwide software solutions and support",
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: "Reliable Infrastructure",
    description: "Robust IT infrastructure and hosting solutions",
  },
  {
    icon: <Clock className="w-6 h-6" />,
    title: "Quick Turnaround",
    description: "Fast and efficient project delivery",
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "Expert Team",
    description: "Skilled consultants with product expertise",
  },
  {
    icon: <Headphones className="w-6 h-6" />,
    title: "24/7 Support",
    description: "Round-the-clock technical assistance",
  },
];

const WhyUs = () => {
  return (
    <section
      id="why-us"
      className="py-20 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-64 h-64 bg-blue-500 rounded-full filter blur-3xl transform -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-blue-500 rounded-full filter blur-3xl transform translate-x-1/2 translate-y-1/2"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-block"
          >
            <div className="flex items-center justify-center mb-4">
              <Stars className="w-8 h-8 text-blue-600 mr-2" />
              <h2 className="text-4xl font-bold text-blue-700 relative inline-block">
                WHY CHOOSE US
                <span className="absolute -bottom-2 left-1/4 w-1/2 h-1 bg-blue-500"></span>
              </h2>
              <Stars className="w-8 h-8 text-blue-600 ml-2" />
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto mt-6"
          >
            We bring a wealth of experience and expertise to deliver optimal
            solutions that drive your business forward
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 group"
            >
              <div className="mb-6 p-4 bg-blue-50 rounded-lg w-fit group-hover:bg-blue-100 transition-colors duration-300">
                <div className="text-blue-600 transform group-hover:scale-110 transition-transform duration-300">
                  {reason.icon}
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                {reason.title}
              </h3>
              <p className="text-gray-600">{reason.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <a
            href="#contact"
            className="inline-flex items-center px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-300 group"
          >
            <Sparkles className="w-5 h-5 mr-2 transform group-hover:scale-110 transition-transform duration-300" />
            Start Your Journey
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyUs;
