import React, { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";

const Services = () => {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { amount: 0.3, once: false });

  // Track scroll progress for horizontal animation
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Smooth horizontal motion while scrolling vertically
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);

  // Smoothly fade & slide up last 3 cards
  const opacityLast = useTransform(scrollYProgress, [0.5, 0.8], [0, 1]);
  const yLast = useTransform(scrollYProgress, [0.5, 0.8], [120, 0]);

  const services = [
    { title: "Website Development", description: "We build fast, modern, and responsive websites.", icon: "🌐" },
    { title: "UI/UX Design", description: "Creating intuitive and visually stunning user experiences.", icon: "🎨" },
    { title: "Graphics Design", description: "Designs that capture your brand identity beautifully.", icon: "🖌️" },
    { title: "Backend Development", description: "Reliable backend systems that scale effortlessly.", icon: "⚙️" },
    { title: "Mobile App Development", description: "Powerful and engaging mobile experiences for all platforms.", icon: "📱" },
    { title: "Digital Marketing", description: "Strategies to amplify your brand and grow your audience.", icon: "🚀" },
  
  ];

  // Positions for 9 nodes — last 3 now slightly lowered (more visible)
  const positions = [
    { x: "5%", y: "60%" },
    { x: "16%", y: "45%" },
    { x: "28%", y: "65%" },
    { x: "40%", y: "50%" },
    { x: "52%", y: "62%" },
    { x: "64%", y: "45%" },
    { x: "76%", y: "68%" }, // lowered a bit
    { x: "88%", y: "58%" }, // lowered a bit
    { x: "100%", y: "72%" }, // lowered a bit more
  ];

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#0d1414] text-white min-h-[220vh] overflow-hidden"
    >
      <div className="text-center mb-12 pt-10 sticky top-0 bg-[#0d1414] z-20">
        <h2 className="text-3xl font-bold text-teal-400 mb-2">
          Our Awesome Services
        </h2>
        <p className="text-gray-400 max-w-xl mx-auto">
          Scroll down to reveal more — every service is part of the same journey.
        </p>
      </div>

      {/* Horizontally moving section */}
      <motion.div
        style={{ x }}
        transition={{ type: "spring", stiffness: 40, damping: 25 }}
        className="relative w-[180vw] h-[120vh]"
      >
        {/* Continuous curved teal line */}
        <motion.svg
          className="absolute w-full h-full left-0 top-0"
          viewBox="0 0 2000 800"
          xmlns="http://www.w3.org/2000/svg"
        >
          <motion.path
            d="
              M 100 600 
              Q 300 350, 500 500 
              T 900 450 
              T 1300 600 
              T 1600 400 
              T 1850 550 
              T 1950 450
            "
            stroke="#14b8a6"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: inView ? 1 : 0 }}
            transition={{ duration: 3, ease: "easeInOut" }}
          />
        </motion.svg>

        {/* Service cards */}
        {services.map((service, index) => {
          const pos = positions[index];
          const isLastSet = index >= 6;
          return (
            <motion.div
              key={index}
              style={{
                position: "absolute",
                left: pos.x,
                top: pos.y,
                transform: "translate(-50%, -50%)",
                opacity: isLastSet ? opacityLast : 1,
                y: isLastSet ? yLast : 0,
              }}
              whileHover={{ scale: 1.1 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="relative bg-[#162020] p-6 rounded-3xl shadow-lg border border-teal-600/40 text-center w-[250px]"
            >
              <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 w-5 h-5 bg-teal-400 rounded-full shadow-[0_0_15px_#14b8a6]" />
              <div className="text-4xl mb-3">{service.icon}</div>
              <h3 className="text-lg font-bold text-teal-400 mb-2">
                {service.title}
              </h3>
              <p className="text-gray-300 text-sm">{service.description}</p>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
};

export default Services;
