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
    <section
      id="services"
      className="py-20 bg-gradient-to-b from-gray-50 to-white"
    >
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4 text-blue-700 relative inline-block">
            OUR SERVICES
            <span className="absolute -bottom-2 left-1/4 w-1/2 h-1 bg-blue-500"></span>
          </h2>
          <p className="text-gray-600 mt-6 max-w-2xl mx-auto">
            We offer a comprehensive range of digital solutions to help your
            business thrive in the modern world.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group relative overflow-hidden rounded-xl bg-white p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-xl shadow-lg text-center border border-gray-100 hover:border-primary transition-all duration-300"
            >
              <div className="inline-block mb-6 p-4 bg-primary/10 rounded-full">
                {React.cloneElement(service.icon, {
                  size: 32,
                  color: "#0036d6",
                })}
              </div>
              <div className="mb-6 p-3 bg-blue-50 rounded-lg w-fit group-hover:bg-blue-100 transition-colors duration-300">
                <span className="text-blue-600 text-2xl">{service.icon}</span>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Transform your business with our expert{" "}
                {service.title.toLowerCase()} services.
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
