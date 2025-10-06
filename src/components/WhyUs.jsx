import React from "react";
import { motion } from "framer-motion";

const WhyUs = () => {
  return (
    <section id="why-us" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold text-center text-blue-700 mb-8">
            WHY US?
          </h2>
          <p className="text-lg text-gray-700 text-center max-w-4xl mx-auto">
            IVORYWOO provides the latest software solutions worldwide for all
            major industries. IVORYWOO consultants possess domain and product
            expertise that enables them to understand business requirements and
            deliver optimal solutions that benefit the client. We also provide
            strategic consulting services, technical support, IT infrastructure
            support, and hosting. IVORYWOO wishes to bring this wealth of
            experience and expertise to all its Clients.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyUs;
