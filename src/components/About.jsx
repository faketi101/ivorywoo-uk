import React from "react";
import { motion } from "framer-motion";
import { Globe2, Users, Lightbulb, Trophy, Building2, Target } from "lucide-react";

const features = [
  {
    icon: <Globe2 className="w-8 h-8" />,
    title: "Global Presence",
    description: "Operating in UK, USA, and Africa with diverse international clientele"
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: "Expert Team",
    description: "Proactive and creative developers dedicated to your success"
  },
  {
    icon: <Lightbulb className="w-8 h-8" />,
    title: "Innovation Focus",
    description: "Cutting-edge solutions using the latest technologies"
  },
  {
    icon: <Trophy className="w-8 h-8" />,
    title: "Proven Excellence",
    description: "Track record of successful project deliveries across industries"
  },
  {
    icon: <Building2 className="w-8 h-8" />,
    title: "Industry Coverage",
    description: "Expertise across retail, healthcare, manufacturing, and more"
  },
  {
    icon: <Target className="w-8 h-8" />,
    title: "Client-Centric",
    description: "Deep understanding of client objectives and business processes"
  }
];

const About = () => {
  return (
    <section id="about" className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block"
          >
            <h2 className="text-4xl font-bold text-blue-700 mb-6 relative inline-block">
              WHO WE ARE
              <span className="absolute -bottom-2 left-1/4 w-1/2 h-1 bg-blue-500"></span>
            </h2>
          </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-gray-600 mt-6 mb-16 max-w-3xl mx-auto"
            >
              IVORYWOO is a leading offshore software development company, delivering innovative solutions
              and exceptional service quality across the globe. Our commitment to excellence and
              client success drives everything we do.
            </motion.p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="w-16 h-16 bg-blue-50 rounded-lg flex items-center justify-center mb-6 text-blue-600">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="mt-16 text-center"
            >
              <a
                href="#contact"
                className="inline-flex items-center px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-300"
              >
                Start Your Project
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </motion.div>
           
          </motion.div>
         
       
      </div>
    </section>
  );
};

export default About;
