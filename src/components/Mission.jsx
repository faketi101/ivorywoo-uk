import React from "react";
import { motion } from "framer-motion";

const Mission = () => {
  return (
    <section id="mission" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="md:flex md:items-center md:justify-between">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="md:w-1/2"
          >
            <h2 className="text-3xl font-bold text-blue-700 mb-4">OUR MISSION</h2>
            <p className="text-lg text-gray-700 mb-8">
              Our mission is to provide our clients with premium, effective
              custom package development and IT consulting services. We combine
              a wide range of social control professionals with a large pool of
              highly skilled software professionals to deliver superior,
              cost-effective service. We work to help individuals and businesses
              around the world realize their full potential. Everything we do
              reflects this mission and, therefore, the values that make it
              achievable.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="md:w-1/2"
          >
            <img
              src="https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
              alt="Our Mission"
              className="rounded-lg shadow-lg"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Mission;
