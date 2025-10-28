import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FaInstagram, FaLinkedin, FaTiktok, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";

const Contact = () => {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { amount: 0.3, once: true });

  const fadeUp = {
    hidden: { opacity: 0, y: 50 },
    visible: (delay = 0) => ({
      opacity: 1,
      y: 0,
      transition: { delay, duration: 0.6, ease: "easeOut" },
    }),
  };

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#0d1414] text-white py-20 px-6 overflow-hidden"
      id="contact"
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-12 items-start">
        {/* Left Side — Contact Info */}
        <motion.div
          className="md:w-1/2 space-y-8"
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={fadeUp}
        >
          <h2 className="text-4xl font-bold text-teal-400 mb-4">
            Let’s Connect
          </h2>
          <p className="text-gray-400 max-w-md">
            Have a project in mind or just want to say hi? Reach out and let’s
            bring your ideas to life.
          </p>

          <div className="space-y-4 mt-8">
            <div className="flex items-center gap-3 text-gray-300">
              <FaMapMarkerAlt className="text-teal-400 text-lg" />
              <span>Addis Ababa, Ethiopia</span>
            </div>
            <div className="flex items-center gap-3 text-gray-300">
              <FaPhoneAlt className="text-teal-400 text-lg" />
              <span>+251 900 123 456</span>
            </div>
          </div>

          {/* Social Media Links */}
          <div className="flex gap-6 mt-8">
            <motion.a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2 }}
              className="text-gray-400 hover:text-teal-400 transition-colors"
            >
              <FaInstagram size={28} />
            </motion.a>
            <motion.a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2 }}
              className="text-gray-400 hover:text-teal-400 transition-colors"
            >
              <FaLinkedin size={28} />
            </motion.a>
            <motion.a
              href="https://www.tiktok.com/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2 }}
              className="text-gray-400 hover:text-teal-400 transition-colors"
            >
              <FaTiktok size={28} />
            </motion.a>
          </div>
        </motion.div>

        {/* Right Side — Contact Form */}
        <motion.form
          className="md:w-1/2 bg-[#162020] p-8 rounded-3xl shadow-lg border border-teal-600/40 space-y-6"
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={fadeUp}
          custom={0.3}
          onSubmit={(e) => e.preventDefault()}
        >
          <div>
            <label className="block text-sm text-gray-400 mb-2">Name</label>
            <input
              type="text"
              placeholder="Your full name"
              className="w-full bg-transparent border border-teal-600/40 rounded-lg p-3 text-white focus:outline-none focus:border-teal-400 transition"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-2">Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full bg-transparent border border-teal-600/40 rounded-lg p-3 text-white focus:outline-none focus:border-teal-400 transition"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-2">Purpose</label>
            <select
              className="w-full bg-transparent border border-teal-600/40 rounded-lg p-3 text-white focus:outline-none focus:border-teal-400 transition"
              required
            >
              <option value="" className="bg-[#0d1414] text-gray-400">
                Select your purpose
              </option>
              <option className="bg-[#0d1414] text-white">
                Website Development
              </option>
              <option className="bg-[#0d1414] text-white">
                Mobile App Development
              </option>
              <option className="bg-[#0d1414] text-white">Graphics Design</option>
              <option className="bg-[#0d1414] text-white">UI/UX Design</option>
              <option className="bg-[#0d1414] text-white">Digital Marketing</option>
              <option className="bg-[#0d1414] text-white">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-2">Message</label>
            <textarea
              rows="5"
              placeholder="Write your message..."
              className="w-full bg-transparent border border-teal-600/40 rounded-lg p-3 text-white focus:outline-none focus:border-teal-400 transition"
              required
            ></textarea>
          </div>

          <motion.button
            type="submit"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="w-full bg-teal-500 hover:bg-teal-400 text-white py-3 rounded-lg font-semibold shadow-md transition"
          >
            Send Message
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
};

export default Contact;
