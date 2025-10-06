import React from "react";
import { motion } from "framer-motion";

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold text-center text-blue-700 mb-8">
            WHO ARE YOU
          </h2>
          <p className="text-lg text-gray-700 text-center max-w-4xl mx-auto mb-8">
            IVORYWOO is one of the most reputable offshore software development
            service providers, known for its superior quality and commitment to
            innovation. We offer a team of proactive and creative developers to
            meet our clients' diverse development needs. We work closely with
            our clients, enhancing their ability to grow their businesses. Our
            strength lies in understanding the client's business processes,
            culture, vision, and objectives across all industry segments, and in
            delivering customer-centric and highly reliable solutions.
            <br />
            <br />
            We operate in regions such as the United Kingdom, the United States,
            and Africa. Over the years, IVORYWOO has successfully completed a
            wide range of development projects in the retail, healthcare,
            manufacturing, warehousing and logistics, e-commerce, education, and
            hospitality and tourism sectors. Industry experience, combined with
            our expertise in the latest technologies, allows us to successfully
            adapt to the diverse needs of our clients and make IVORYWOO the best
            choice for an offshore outsourcing company.
            <br />
            <br />
            We have managed to make a huge impact worldwide, thanks to the
            judicious implementation of the most sophisticated and modern
            technologies and tools. Our name is synonymous with the best in the
            field and is now a household name. We never run out of ideas. We are
            home to workaholic minds who generate new and innovative ideas that
            give birth to wonderful products. The interests and satisfaction of
            our customers are our top priority. We pay the utmost attention to
            their needs and requirements. We never compromise on quality and
            perfection. We never disappoint our customers who rely on us. We
            convince them that they have taken the right path by choosing us. We
            also successfully run a sister company, Innathecinema, for theater
            ERP, which allows people to buy tickets online, and Keston, famous
            for computer placement and training.
          </p>
          <div className="text-center">
            <a
              href="#contact"
              className="bg-blue-700 text-white font-bold py-3 px-8 rounded-full hover:bg-blue-700 transition duration-300"
            >
              Connect With Us
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
