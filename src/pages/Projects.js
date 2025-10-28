import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ExternalLink, 
  Github, 
  Filter,
  Code,
  Smartphone,
  Globe,
  Database,
  Eye,
  CheckCircle,
  Palette,
  Image,
  Download,
  Share2,
  BarChart3,
  Target,
  Search,
  Megaphone
} from 'lucide-react';
import apartment from '../apartment.png';
import furniture from '../furniture.png';
import jobportal from '../jobportal.png';
import taskmanagementapp from '../taskmanagementapp.png';

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const [galleryView, setGalleryView] = useState('grid');

  // Filters include Web, Mobile, UI/UX, and Digital Marketing
  const filters = [
    { id: 'all', label: 'All Projects' },
    { id: 'web', label: 'Web Development' },
    { id: 'mobile', label: 'Mobile Apps' },
    { id: 'design', label: 'UI/UX Design' },
    { id: 'marketing', label: 'Digital Marketing' }
  ];

  // Projects Data
  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      category: "web",
      image: apartment,
      description: "A modern e-commerce platform built with React and Node.js, featuring real-time inventory and secure payment.",
      technologies: ["React", "Node.js", "MongoDB", "Stripe"],
      features: ["User authentication", "Product catalog", "Shopping cart", "Payment processing"]
    },
    {
      id: 2,
      title: "Social Media Dashboard",
      category: "web",
      image: furniture,
      description: "Analytics dashboard for multi-platform social media management.",
      technologies: ["Vue.js", "Express.js", "MySQL", "Chart.js"],
      features: ["Multi-platform integration", "Analytics", "Content scheduling", "Custom reports"]
    },
    {
      id: 3,
      title: "Fitness Tracking App",
      category: "mobile",
      image: jobportal,
      description: "Mobile fitness app with workout tracking and nutrition planning.",
      technologies: ["Flutter", "Firebase", "Google Fit API"],
      features: ["Workout tracking", "Nutrition planning", "Progress charts"]
    },
    {
      id: 4,
      title: "Task Management App",
      category: "mobile",
      image: taskmanagementapp,
      description: "Cross-platform app for team collaboration and project management.",
      technologies: ["React Native", "Firebase", "Redux"],
      features: ["Task creation", "Team collaboration", "Real-time updates"]
    },
    {
      id: 5,
      title: "Website UI/UX Design",
      category: "design",
      image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=600&h=400&fit=crop",
      description: "Modern e-commerce website design with intuitive user interface.",
      technologies: ["Figma", "Adobe XD", "Prototyping"],
      features: ["Wireframing", "Prototyping", "User Testing"]
    },
    {
      id: 6,
      title: "Mobile App Interface Design",
      category: "design",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop",
      description: "Clean mobile app interface design focusing on accessibility and engagement.",
      technologies: ["Figma", "Sketch", "Adobe XD"],
      features: ["Mobile UI Design", "User Flow", "Prototyping"]
    },
    {
      id: 7,
      title: "SEO & Paid Media Campaign",
      category: "marketing",
      image: "https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=600&h=400&fit=crop",
      description: "Digital marketing campaign boosting organic and paid traffic.",
      technologies: ["Google Ads", "SEO", "Google Analytics", "Meta Ads"],
      features: ["Keyword research", "Landing page optimization", "Conversion tracking"]
    },
    {
      id: 8,
      title: "Demand Generation Funnel",
      category: "marketing",
      image: "https://images.unsplash.com/photo-1556740685-4d53a1f7f92e?w=600&h=400&fit=crop",
      description: "End-to-end demand generation strategy for B2B SaaS platform.",
      technologies: ["HubSpot", "Google Analytics", "LinkedIn Ads"],
      features: ["Email automation", "Lead scoring", "Campaign analytics"]
    }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  const getCategoryIcon = (category) => {
    switch(category) {
      case 'web': return <Globe className="w-5 h-5" />;
      case 'mobile': return <Smartphone className="w-5 h-5" />;
      case 'design': return <Palette className="w-5 h-5" />;
      case 'marketing': return <Megaphone className="w-5 h-5" />;
      default: return <Code className="w-5 h-5" />;
    }
  };

  return (
    <div className="min-h-screen pt-16 dark:bg-gray-900">
      {/* Hero */}
      <section className="py-20 bg-gradient-to-br from-teal-50 to-teal-100 dark:from-gray-800 dark:to-teal-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
            Our <span className="text-teal-600 dark:text-teal-400">Tech & Digital Projects</span>
          </motion.h1>
          <motion.p initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.1 }} className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto">
            Explore our portfolio of web, mobile, UI/UX, and digital marketing projects driving innovation and business growth.
          </motion.p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-12 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-center flex-wrap gap-4">
          {filters.map(filter => (
            <motion.button 
              key={filter.id} 
              whileHover={{ scale: 1.05 }} 
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-200 flex items-center space-x-2 ${
                activeFilter === filter.id 
                  ? 'bg-teal-600 text-white shadow-lg' 
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              <Filter className="w-4 h-4" />
              <span>{filter.label}</span>
            </motion.button>
          ))}
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div key={activeFilter} initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-20 }} transition={{ duration:0.5 }}>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProjects.map((project, index) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity:0, y:30 }}
                    animate={{ opacity:1, y:0 }}
                    transition={{ duration:0.6, delay:index*0.1 }}
                    whileHover={{ y:-10 }}
                    className="bg-white dark:bg-gray-700 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer"
                    onClick={() => setSelectedProject(project)}
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"/>
                      <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                        <Eye className="w-8 h-8 text-white"/>
                      </div>
                      <div className="absolute top-4 left-4">
                        <div className="w-10 h-10 bg-teal-600 dark:bg-teal-800 rounded-lg flex items-center justify-center text-white">
                          {getCategoryIcon(project.category)}
                        </div>
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">{project.title}</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">{project.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech,i)=>(
                          <span key={i} className="px-3 py-1 bg-teal-100 dark:bg-teal-900 text-teal-700 dark:text-teal-300 text-sm rounded-full">{tech}</span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={()=>setSelectedProject(null)}>
            <motion.div initial={{ scale:0.8, opacity:0 }} animate={{ scale:1, opacity:1 }} exit={{ scale:0.8, opacity:0 }} className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col" onClick={e=>e.stopPropagation()}>
              <div className="relative h-64 md:h-80">
                <img src={selectedProject.image} alt={selectedProject.title} className="w-full h-full object-cover"/>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"/>
                <div className="absolute bottom-6 left-6 text-white">
                  <h2 className="text-3xl md:text-4xl font-bold">{selectedProject.title}</h2>
                </div>
              </div>
              <div className="p-6 md:p-8 flex-1 overflow-y-auto">
                <p className="text-gray-600 dark:text-gray-300 mb-6 text-lg">{selectedProject.description}</p>
                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Key Features</h3>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2">
                    {selectedProject.features.map((feature,i)=>(
                      <li key={i} className="flex items-center text-gray-600 dark:text-gray-300">
                        <CheckCircle className="w-5 h-5 mr-3 text-teal-500"/>{feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Technologies Used</h3>
                  <div className="flex flex-wrap gap-3">
                    {selectedProject.technologies.map((tech,i)=>(
                      <span key={i} className="bg-teal-100 dark:bg-teal-900 text-teal-700 dark:text-teal-300 px-4 py-2 rounded-full text-sm font-medium">{tech}</span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="p-6 md:p-8 bg-gray-50 dark:bg-gray-700 border-t border-gray-200 dark:border-gray-600 flex flex-wrap gap-4 justify-end">
                <motion.button whileHover={{ scale:1.05 }} onClick={()=>setSelectedProject(null)} className="w-full sm:w-auto bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-gray-100 px-6 py-3 rounded-lg font-semibold hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors">Close</motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
};

export default Projects;
