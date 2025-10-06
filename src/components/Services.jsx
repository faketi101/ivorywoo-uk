import React from "react";
import { motion } from "framer-motion";
import {
  Code,
  Smartphone,
  ShoppingCart,
  Banknote,
  GraduationCap,
  Hospital,
  Building,
  Link,
  Briefcase,
  Users,
} from "lucide-react";

const services = [
  { icon: <Code />, title: "Artificial Intelligence Consulting Services" },
  { icon: <Code />, title: "Web Application Development" },
  { icon: <Smartphone />, title: "Mobile Application" },
  { icon: <ShoppingCart />, title: "E-Commerce" },
  { icon: <Banknote />, title: "Financial Technology" },
  { icon: <GraduationCap />, title: "E – Learning" },
  { icon: <Hospital />, title: "Healthcare" },
  { icon: <Link />, title: "Blockchain" },
  { icon: <Building />, title: "Enterprise Solutions" },
  { icon: <Briefcase />, title: "Enterprise Resource Planning" },
  { icon: <Users />, title: "Gestion de la relation client" },
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold text-center mb-4 text-blue-700">OUR SERVICES</h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-12"></div>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-xl shadow-lg text-center border border-gray-100 hover:border-primary transition-all duration-300"
            >
              <div className="inline-block mb-6 p-4 bg-primary/10 rounded-full">
                {React.cloneElement(service.icon, {
                  size: 32,
                  color: "#0036d6",
                })}
              </div>
              <h3 className="text-xl font-bold text-primary mb-4">
                {service.title}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
