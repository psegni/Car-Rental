import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import segni from "../segni.png"
import dero from "../derobel.png"
import { 
  Users, 
  Target, 
  Lightbulb, 
  Heart, 
  CheckCircle,
  Star,
  X,
  Megaphone,
  BarChart3,
  Search,
  Rocket,
  ExternalLink,
} from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: <Target className="w-8 h-8" />,
      title: "Innovation First",
      description: "We build and implement cutting-edge tech solutions that solve real problems."
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: "Data-Driven Creativity",
      description: "Combining AI, analytics, and design to deliver engaging and high-performing solutions."
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Client-Focused",
      description: "Every project is tailored to your business objectives, growth, and user experience."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Collaboration & Tech Expertise",
      description: "Our team blends software engineering, UI/UX, and digital marketing to achieve measurable results."
    }
  ];

  const team = [
    {
      name: "Derara Belachew",
      role: "Co-founder & CEO",
      image: dero,
      detailImage: "",
      description: "Tech entrepreneur driving software innovation and growth-focused digital strategies.",
      education: [
        "BSc in Software Engineering, Adama Science and Technology University",
      ],
      experience: [
        "Built scalable web and mobile platforms for startups",
        "Led multiple digital marketing campaigns for tech clients"
      ],
      website: "https://derara.example.com"
    },
    {
      name: "Segni Bultossa",
      role: "Co-founder & CTO",
      image: segni,
      detailImage: "",
      description: "Leads software development, system architecture, and digital product design.",
      education: [
        "BSc in Software Engineering, Adama Science and Technology University",
        "Certified UX Designer (NN/g)"
      ],
      experience: [
        "Developed high-performance web applications",
        "Directed UI/UX for digital products and marketing platforms"
      ],
      website: "https://segni.example.com"
    },
    {
      name: "Ayansa Merga",
      role: "Co-founder & Head of Marketing",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
      detailImage: "",
      description: "Oversees digital marketing strategies, analytics, and conversion optimization.",
      education: [
       "BSc in Marketing Management, Bule Hora University",
        "AWS Certified Solutions Architect"
      ],
      experience: [
        "Implemented GA4 + server-side tracking for tech products",
        "Optimized tech product funnels for maximum ROI"
      ],
      website: "https://moti.example.com"
    },
  ];

  const [selectedMember, setSelectedMember] = useState(null);
  const closeModal = () => setSelectedMember(null);

  const achievements = [
    { number: "10+", label: "Tech Solutions Delivered" },
    { number: "5M+", label: "Users Reached Through Platforms" },
    { number: "99%", label: "Client Satisfaction" },
    { number: "8+", label: "Years in Tech & Digital Marketing" }
  ];

  const tabs = [
    { id: 'approach', label: 'Our Approach', icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'services', label: 'Capabilities', icon: <Megaphone className="w-4 h-4" /> },
    { id: 'process', label: 'Process', icon: <Search className="w-4 h-4" /> },
  ];

  const [activeTab, setActiveTab] = useState('approach');

  const process = [
    { step: 'Research', desc: 'Analyze technology, market, and audience for informed solutions.' },
    { step: 'Design & Develop', desc: 'Build software, digital products, and marketing assets aligned with goals.' },
    { step: 'Launch', desc: 'Deploy applications and marketing campaigns with precision tracking.' },
    { step: 'Optimize & Scale', desc: 'Iterate using data-driven insights to maximize ROI and growth.' },
  ];

  return (
    <div className="min-h-screen pt-16 dark:bg-gray-900">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-teal-50 to-teal-100 dark:from-gray-800 dark:to-teal-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              Technology & <span className="text-teal-600 dark:text-teal-400">Digital Marketing</span> Experts
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto">
              We create software, platforms, and marketing solutions that scale tech businesses and drive growth.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Tabs Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center mb-10 gap-3 flex-wrap">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`px-4 py-2 rounded-full border text-sm flex items-center gap-2 ${activeTab === t.id ? 'bg-teal-600 text-white border-teal-600' : 'bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 border-gray-300 dark:border-gray-700'}`}
              >
                {t.icon} {t.label}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              {activeTab === 'approach' && (
                <>
                  <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">Our Approach</h2>
                  <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                    Combining software development, data-driven marketing, and design to deliver measurable business outcomes.
                  </p>
                  <p className="text-lg text-gray-600 dark:text-gray-300">
                    We provide end-to-end solutions for technology companies, from apps to campaigns.
                  </p>
                </>
              )}
              {activeTab === 'services' && (
                <>
                  <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">Capabilities</h2>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-gray-700 dark:text-gray-300">
                    <li className="flex items-center gap-2"><Megaphone className="w-4 h-4 text-teal-600"/> Web & Mobile App Development</li>
                    <li className="flex items-center gap-2"><Search className="w-4 h-4 text-teal-600"/> SEO & Digital Marketing</li>
                    <li className="flex items-center gap-2"><BarChart3 className="w-4 h-4 text-teal-600"/> Analytics & Growth Tracking</li>
                    <li className="flex items-center gap-2"><Rocket className="w-4 h-4 text-teal-600"/> UI/UX & Conversion Optimization</li>
                  </ul>
                </>
              )}
              {activeTab === 'process' && (
                <>
                  <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">Process</h2>
                  <ol className="space-y-3">
                    {process.map((s, i) => (
                      <li key={i} className="flex gap-3 items-start">
                        <div className="w-6 h-6 rounded-full bg-teal-600 text-white flex items-center justify-center text-xs mt-0.5">{i+1}</div>
                        <div>
                          <div className="font-semibold text-gray-900 dark:text-white">{s.step}</div>
                          <div className="text-gray-600 dark:text-gray-300">{s.desc}</div>
                        </div>
                      </li>
                    ))}
                  </ol>
                </>
              )}
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="bg-teal-600 dark:bg-teal-800 rounded-2xl p-8 text-white">
                <div className="grid grid-cols-2 gap-6">
                  {achievements.map((achievement, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      className="text-center"
                    >
                      <div className="text-3xl font-bold mb-2">{achievement.number}</div>
                      <div className="text-sm opacity-90">{achievement.label}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">Our Values</h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Guiding principles for technology innovation and digital marketing excellence.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white dark:bg-gray-700 p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 text-center"
              >
                <div className="w-16 h-16 bg-teal-100 dark:bg-teal-900 rounded-lg flex items-center justify-center text-teal-600 dark:text-teal-400 mx-auto mb-6">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


      {/* Team Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Meet Our Team
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              The talented leaders behind Infinity Tech Software Solutions who make 
              innovation possible.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white dark:bg-gray-700 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 dark:border-gray-700 cursor-pointer"
                onClick={() => setSelectedMember(member)}
                role="button"
                tabIndex={0}
              >
                <div className="h-64 bg-gradient-to-br from-teal-400 to-teal-600 relative">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/20"></div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    {member.name}
                  </h3>
                  <p className="text-teal-600 dark:text-teal-400 font-medium mb-3">
                    {member.role}
                  </p>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">
                    {member.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selectedMember && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0 bg-black/50"
              onClick={closeModal}
            />
            <motion.div
              className="relative z-10 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-2xl w-full mx-4 overflow-hidden"
              initial={{ y: 40, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 40, opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25 }}
            >
              <div className="relative h-56 md:h-64 bg-gradient-to-br from-teal-500 to-teal-700">
                <img
                  src={selectedMember.detailImage || selectedMember.image}
                  alt={selectedMember.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/30"></div>
                <button
                  onClick={closeModal}
                  className="absolute top-3 right-3 p-2 rounded-full bg-white/80 hover:bg-white text-gray-800 shadow"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6 md:p-8">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {selectedMember.name}
                </h3>
                <p className="text-teal-600 dark:text-teal-400 font-medium mb-4">
                  {selectedMember.role}
                </p>

                {selectedMember.education && selectedMember.education.length > 0 && (
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Education</h4>
                    <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-1">
                      {selectedMember.education.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {selectedMember.experience && selectedMember.experience.length > 0 && (
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Experience</h4>
                    <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-1">
                      {selectedMember.experience.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {selectedMember.website && (
                  <a
                    href={selectedMember.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-teal-600 dark:text-teal-400 hover:underline"
                  >
                    Visit Website <ExternalLink className="w-4 h-4 ml-2" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
   <section className="py-20 bg-teal-600 dark:bg-teal-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold mb-6">Our Mission</h2>
            <p className="text-lg opacity-90 mb-8">
              To help technology companies grow through scalable software, innovative products, and high-performing digital marketing.
            </p>
            <div className="flex justify-center items-center space-x-4">
              <CheckCircle className="w-8 h-8 text-white" />
              <Star className="w-8 h-8 text-white" />
              <Heart className="w-8 h-8 text-white" />
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;