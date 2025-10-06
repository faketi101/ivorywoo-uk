import React from "react";
import { motion } from "framer-motion";

const Vision = () => {
  return (
    <section id="vision" className="py-20 bg-gray-100">
      <div className="container mx-auto px-6">
        <div className="md:flex md:items-center md:justify-between">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="md:w-1/2"
          >
            <img
              src="https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
              alt="Our Vision"
              className="rounded-lg shadow-lg"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="md:w-1/2 md:pl-12"
          >
            <h2 className="text-3xl font-bold text-blue-700 mb-4">OUR VISION</h2>
            <p className="text-lg text-gray-700">
              We strive to create an effective and efficient business
              environment that saves time, effort, and money, which in turn
              optimizes our clients' workload and provides optimal solutions
              with quality services. Sometimes, it's necessary to push ourselves
              to see and experience the rewards that await us, because when we
              encounter obstacles, we no longer have a clear vision of the world
              ahead. We plan to invest our time and effort tirelessly to make
              this a reality.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Vision;
