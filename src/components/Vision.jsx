import React from "react";
import { motion } from "framer-motion";
import {
  Eye,
  Clock,
  DollarSign,
  Zap,
  BarChart3,
  Lightbulb,
} from "lucide-react";

const visionPoints = [
  {
    icon: <Clock className="w-6 h-6" />,
    title: "Time Efficiency",
    highlight: "Save valuable time",
  },
  {
    icon: <DollarSign className="w-6 h-6" />,
    title: "Cost Effective",
    highlight: "Optimize resources",
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Quick Solutions",
    highlight: "Fast implementation",
  },
];

const Vision = () => {
  return (
    <section
      id="vision"
      className="py-20 bg-gradient-to-b from-white to-gray-50"
    >
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block"
          >
            <h2 className="text-4xl font-bold text-blue-700 mb-6 relative inline-block">
              OUR VISION
              <span className="absolute -bottom-2 left-1/4 w-1/2 h-1 bg-blue-500"></span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-600 mt-6"
          >
            Creating an efficient business environment through innovative
            solutions
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {visionPoints.map((point, index) => (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 mx-auto bg-blue-50 rounded-full flex items-center justify-center text-blue-600 mb-4">
                {point.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                {point.title}
              </h3>
              <p className="text-blue-600 font-semibold">{point.highlight}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-blue-600 transform -rotate-3 rounded-2xl opacity-10"></div>
            <img
              src="https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
              alt="Our Vision"
              className="rounded-2xl shadow-xl relative z-10"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600">
                <Lightbulb className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  Innovative Thinking
                </h3>
                <p className="text-gray-600">
                  Pushing boundaries to create exceptional solutions
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600">
                <BarChart3 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  Measurable Results
                </h3>
                <p className="text-gray-600">
                  Delivering tangible business outcomes
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600">
                <Eye className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  Future-Focused
                </h3>
                <p className="text-gray-600">
                  Anticipating and adapting to emerging technologies
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Vision;
