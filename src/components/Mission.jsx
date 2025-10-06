import React from "react";
import { motion } from "framer-motion";
import { Target, Users, Rocket, Shield, Award } from "lucide-react";

const missionPoints = [
  {
    icon: <Target className="w-6 h-6" />,
    title: "Premium Solutions",
    description:
      "Delivering effective custom package development and IT consulting services",
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "Expert Teams",
    description:
      "Combining social control and software professionals for superior service",
  },
  {
    icon: <Rocket className="w-6 h-6" />,
    title: "Global Impact",
    description: "Helping businesses worldwide realize their full potential",
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: "Quality Assurance",
    description: "Maintaining high standards in every project we deliver",
  },
];

const Mission = () => {
  return (
    <section
      id="mission"
      className="py-20 bg-gradient-to-b from-gray-50 to-white"
    >
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold text-blue-700 mb-6 relative inline-block"
          >
            OUR MISSION
            <span className="absolute -bottom-2 left-1/4 w-1/2 h-1 bg-blue-500"></span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-600 mt-6"
          >
            Empowering businesses through innovative technology solutions and
            exceptional service quality
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {missionPoints.map((point, index) => (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 flex items-start space-x-4"
            >
              <div className="flex-shrink-0 w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600">
                {point.icon}
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {point.title}
                </h3>
                <p className="text-gray-600">{point.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-blue-600 rounded-2xl overflow-hidden shadow-xl"
        >
          <div className="md:flex items-center">
            <div className="md:w-1/2 p-12">
              <div className="flex items-center space-x-3 mb-6">
                <Award className="w-8 h-8 text-blue-100" />
                <h3 className="text-2xl font-bold text-white">
                  Our Commitment
                </h3>
              </div>
              <p className="text-blue-100 text-lg leading-relaxed">
                We're dedicated to delivering superior, cost-effective solutions
                that drive your business forward. Our values guide everything we
                do, ensuring consistent quality and innovation in every project.
              </p>
            </div>
            <div className="md:w-1/2">
              <img
                src="https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                alt="Our Mission"
                className="w-full h-full object-cover"
                style={{ minHeight: "300px" }}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Mission;
