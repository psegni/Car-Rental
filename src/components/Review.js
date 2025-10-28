import React from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  {
    id: 1,
    name: "Sophia Lee",
    role: "Startup Founder",
    comment:
      "Working with this team was an absolute pleasure. The designs were elegant, responsive, and exactly what my brand needed!",
    rating: 5,
    image: "https://i.pravatar.cc/150?img=47",
  },
  {
    id: 2,
    name: "Ethan Carter",
    role: "Marketing Director",
    comment:
      "They delivered our website ahead of schedule and exceeded our expectations. Fantastic communication and creativity!",
    rating: 5,
    image: "https://i.pravatar.cc/150?img=36",
  },
  {
    id: 3,
    name: "Amelia Brown",
    role: "Business Owner",
    comment:
      "The attention to detail and modern aesthetics blew me away. I’ve already recommended them to several colleagues.",
    rating: 4,
    image: "https://i.pravatar.cc/150?img=25",
  },
];

const Review = () => {
  return (
    <section className="bg-[#0f1818] text-white py-20 px-6 overflow-hidden relative">
      {/* Section Header */}
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold">
          What <span className="text-teal-400">Clients Say</span>
        </h2>
        <div className="mt-2 w-16 h-[2px] bg-teal-400 mx-auto rounded-full"></div>
        <p className="text-gray-400 mt-3 text-sm md:text-base">
          Genuine feedback from our amazing clients worldwide
        </p>
      </div>

      {/* Review Cards Carousel */}
      <div className="relative w-full overflow-hidden">
        <motion.div
          className="flex space-x-8"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            duration: 40,
            ease: "linear",
          }}
        >
          {[...reviews, ...reviews].map((review, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="min-w-[340px] bg-[#182424] rounded-2xl p-6 shadow-md hover:shadow-teal-600/30 transition-all duration-500 cursor-pointer"
            >
              <div className="flex items-center mb-4">
                <img
                  src={review.image}
                  alt={review.name}
                  className="w-14 h-14 rounded-full object-cover mr-4 border-2 border-teal-500"
                />
                <div>
                  <h4 className="font-semibold text-lg">{review.name}</h4>
                  <p className="text-teal-400 text-sm">{review.role}</p>
                </div>
              </div>
              <p className="text-gray-300 text-sm mb-4">{review.comment}</p>

              <div className="flex space-x-1">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <Star key={i} className="text-teal-400 fill-teal-400 w-4 h-4" />
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Review;
