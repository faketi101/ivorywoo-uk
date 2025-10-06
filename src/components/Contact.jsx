import React from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Globe, Clock, MessageSquare } from "lucide-react";

const contactInfo = {
  location: {
    name: "IvoryWoo ltd [UK]",
    address: "124 City Road",
    city: "London EC1V 2NX",
    country: "United Kingdom",
    mapUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2482.432895672539!2d-0.08909388436793382!3d51.52765677963821!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48761ca668a8b8c7%3A0x35ebf86349cae7!2s124%20City%20Rd%2C%20London%20EC1V%202NX%2C%20UK!5e0!3m2!1sen!2s!4v1633519362974!5m2!1sen!2s",
  },
  contact: {
    phone1: "00 44 (0) 2037 694295",
    phone2: "00 44 (0) 7935 323345",
    email: "contact@ivorywoo.com",
  },
  hours: {
    weekday: "Monday - Friday: 9:00 AM - 6:00 PM",
    weekend: "Saturday: 10:00 AM - 2:00 PM",
  },
};

const Contact = () => {
  return (
    <section
      id="contact"
      className="py-20 bg-gradient-to-b from-white to-gray-50"
    >
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-blue-700 relative inline-block">
            GET IN TOUCH
            <span className="absolute -bottom-2 left-1/4 w-1/2 h-1 bg-blue-500"></span>
          </h2>
          <p className="text-xl text-gray-600 mt-6">
            Ready to transform your business? We're here to help.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-2xl shadow-xl overflow-hidden"
          >
            <div className="p-8">
              <div className="flex items-start space-x-4 mb-8">
                <div className="p-3 bg-blue-50 rounded-lg">
                  <MapPin className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-bold text-xl text-gray-800 mb-1">
                    {contactInfo.location.name}
                  </h3>
                  <p className="text-gray-600">
                    {contactInfo.location.address}
                  </p>
                  <p className="text-gray-600">{contactInfo.location.city}</p>
                  <p className="text-gray-600">
                    {contactInfo.location.country}
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <Phone className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 mb-1">Phone</h3>
                    <p className="text-gray-600">
                      {contactInfo.contact.phone1}
                    </p>
                    <p className="text-gray-600">
                      {contactInfo.contact.phone2}
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <Mail className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 mb-1">Email</h3>
                    <p className="text-gray-600">{contactInfo.contact.email}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <Clock className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 mb-1">
                      Working Hours
                    </h3>
                    <p className="text-gray-600">{contactInfo.hours.weekday}</p>
                    <p className="text-gray-600">{contactInfo.hours.weekend}</p>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <a
                  href="#"
                  className="inline-flex items-center justify-center w-full px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-300 group"
                >
                  <MessageSquare className="w-5 h-5 mr-2 transform group-hover:scale-110 transition-transform duration-300" />
                  Send us a Message
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="h-full min-h-[400px] rounded-2xl overflow-hidden shadow-xl"
          >
            <iframe
              src={contactInfo.location.mapUrl}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "500px" }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
