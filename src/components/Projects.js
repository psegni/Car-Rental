import React from "react";
import { motion } from "framer-motion";

const Projects = () => {
  const projects = [
    { id: 1, title: "Project 1", image: "project1.jpg", service: "Website Development" },
    { id: 2, title: "Project 2", image: "project2.jpg", service: "UI/UX Design" },
    { id: 3, title: "Project 3", image: "project3.jpg", service: "Graphics Design" },
    { id: 4, title: "Project 4", image: "project4.jpg", service: "Backend Development" },
    { id: 5, title: "Project 5", image: "project5.jpg", service: "Mobile App Development" },
    { id: 6, title: "Project 6", image: "project6.jpg", service: "Digital Marketing" },
  ];

  // Duplicate list twice for continuous scrolling loop
  const loopedProjects = [...projects, ...projects];

  return (
    <section className="bg-[#0f1818] py-20 overflow-hidden relative">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-white">
          Some of <span className="text-teal-400">Our Designs</span>
        </h2>
        <div className="mt-2 w-16 h-[2px] bg-teal-400 mx-auto rounded-full"></div>
      </div>

      <div className="relative w-full overflow-hidden">
        <motion.div
          className="flex space-x-8"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            duration: 35,
            ease: "linear",
          }}
        >
          {loopedProjects.map((project, index) => (
            <div
              key={index}
              className="min-w-[320px] bg-[#182424] rounded-2xl overflow-hidden shadow-lg hover:shadow-teal-600/30 transition-all duration-500 hover:scale-105 cursor-pointer"
            >
              <div className="relative">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-52 object-cover opacity-90 hover:opacity-100 transition-opacity duration-500"
                />
              </div>
              <div className="p-5">
                <h3 className="text-xl font-semibold text-white mb-1">
                  {project.title}
                </h3>
                <p className="text-teal-400 text-sm">{project.service}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
