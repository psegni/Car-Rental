import React from 'react';
import { useTheme } from './ThemeContext';
import { Sun, Moon } from 'lucide-react';
import { motion } from 'framer-motion';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.button
      onClick={toggleTheme}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`relative w-32 h-10 flex items-center rounded-full p-1 cursor-pointer transition-all duration-300 overflow-hidden ${
        theme === 'light' 
          ? 'bg-gradient-to-r from-yellow-200 via-orange-200 to-yellow-300' 
          : 'bg-gradient-to-r from-blue-900 via-purple-900 to-blue-800'
      } hover:shadow-xl`}
    >
      {/* Animated background layers */}
      <motion.div
        className={`absolute inset-0 rounded-full ${
          theme === 'light' 
            ? 'bg-gradient-to-r from-yellow-300/30 to-orange-300/30' 
            : 'bg-gradient-to-r from-blue-400/30 to-purple-400/30'
        }`}
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Floating particles effect */}
      <motion.div
        className={`absolute w-2 h-2 rounded-full ${
          theme === 'light' ? 'bg-yellow-400' : 'bg-blue-300'
        }`}
        style={{
          left: theme === 'light' ? '20%' : '80%',
          top: '20%',
        }}
        animate={{
          y: [0, -10, 0],
          opacity: [0, 1, 0],
          scale: [0, 1, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          delay: 0.5,
        }}
      />
      
      <motion.div
        className={`absolute w-1.5 h-1.5 rounded-full ${
          theme === 'light' ? 'bg-orange-400' : 'bg-purple-300'
        }`}
        style={{
          left: theme === 'light' ? '80%' : '20%',
          top: '60%',
        }}
        animate={{
          y: [0, -8, 0],
          opacity: [0, 1, 0],
          scale: [0, 1, 0],
        }}
        transition={{
          duration: 2.5,
          repeat: Infinity,
          delay: 1,
        }}
      />

      {/* Main toggle handle with overlapping effects */}
      <motion.div
        className="absolute w-16 h-12 bg-white dark:bg-gray-800 rounded-full shadow-lg border-2 border-gray-100 dark:border-gray-700 z-20"
        layout
        transition={{ 
          type: 'spring', 
          stiffness: 700, 
          damping: 30 
        }}
        style={{
          left: theme === 'light' ? '4px' : 'calc(100% - 68px)',
        }}
        whileHover={{
          scale: 1.1,
          boxShadow: "0 15px 35px rgba(0,0,0,0.3)"
        }}
      >
        {/* Handle inner glow that overlaps */}
        <motion.div
          className={`absolute inset-1 rounded-full ${
            theme === 'light' 
              ? 'bg-gradient-to-r from-yellow-100 to-orange-100' 
              : 'bg-gradient-to-r from-blue-100 to-purple-100'
          }`}
          animate={{
            opacity: [0.3, 0.8, 0.3],
            scale: [0.8, 1, 0.8],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        {/* Handle icon that overlaps the glow */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          animate={{
            rotate: theme === 'light' ? [0, 360] : [360, 0],
          }}
          transition={{
            duration: 0.8,
            ease: "easeInOut"
          }}
        >
          {theme === 'light' ? (
            <Sun className="w-6 h-6 text-yellow-600" />
          ) : (
            <Moon className="w-6 h-6 text-blue-600" />
          )}
        </motion.div>
      </motion.div>

      {/* Overlapping background icons */}
      <div className="relative w-full h-full flex justify-around items-center">
        <motion.div 
          className={`flex items-center z-10 ${
            theme === 'dark' 
              ? 'text-yellow-500' 
              : 'text-yellow-700'
          }`}
          animate={{
            scale: theme === 'light' ? [1, 1.2, 1] : 1,
            opacity: theme === 'light' ? [0.7, 1, 0.7] : 0.3,
          }}
          transition={{
            duration: 2,
            repeat: theme === 'light' ? Infinity : 0,
            ease: "easeInOut"
          }}
        >
          <Sun className="w-5 h-5 mr-1" />
          <span className="text-xs font-semibold"></span>
        </motion.div>
        
        <motion.div 
          className={`flex items-center z-10 ${
            theme === 'light' 
              ? 'text-blue-400' 
              : 'text-blue-200'
          }`}
          animate={{
            scale: theme === 'dark' ? [1, 1.2, 1] : 1,
            opacity: theme === 'dark' ? [0.7, 1, 0.7] : 0.3,
          }}
          transition={{
            duration: 2,
            repeat: theme === 'dark' ? Infinity : 0,
            ease: "easeInOut"
          }}
        >
          <Moon className="w-5 h-5 mr-1" />
          <span className="text-xs font-semibold"></span>
        </motion.div>
      </div>

      {/* Overlapping click effect */}
      <motion.div
        className="absolute inset-0 rounded-full bg-white/30 z-30"
        initial={{ scale: 0, opacity: 0 }}
        whileTap={{ scale: 1.2, opacity: 1 }}
        transition={{ duration: 0.3 }}
      />

      {/* Overlapping trail effect */}
      <motion.div
        className={`absolute w-4 h-4 rounded-full ${
          theme === 'light' ? 'bg-yellow-400/50' : 'bg-blue-400/50'
        }`}
        style={{
          left: theme === 'light' ? '60px' : '20px',
          top: '50%',
          transform: 'translateY(-50%)',
        }}
        animate={{
          scale: [0, 1, 0],
          opacity: [0, 0.8, 0],
        }}
        transition={{
          duration: 1,
          repeat: Infinity,
          delay: 0.5,
        }}
      />
    </motion.button>
  );
};

export default ThemeToggle; 