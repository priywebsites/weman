import { motion } from "framer-motion";
import { useState } from "react";

export default function FloatingBookButton() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.a
      href="tel:+17148294692"
      initial={{ scale: 0, opacity: 0, rotate: -180 }}
      animate={{ scale: 1, opacity: 1, rotate: 0 }}
      transition={{ duration: 0.8, delay: 3, ease: "backOut" }}
      className="fixed bottom-8 right-8 z-50 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 px-8 py-5 rounded-full font-bold text-xl transition-all duration-500 shadow-2xl glowing-border"
      style={{ 
        animation: "pulse-glow 2s ease-in-out infinite, float 4s ease-in-out infinite 2s" 
      }}
      whileHover={{ 
        scale: 1.15, 
        rotate: 5,
        boxShadow: "0 0 40px rgba(59, 130, 246, 0.5), 0 0 80px rgba(59, 130, 246, 0.3)" 
      }}
      whileTap={{ scale: 0.95 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      <motion.div 
        className="flex items-center gap-3"
        animate={isHovered ? { x: [0, -2, 2, 0] } : {}}
        transition={{ duration: 0.3, repeat: isHovered ? Infinity : 0 }}
      >
        <motion.i 
          className="fas fa-phone"
          animate={isHovered ? { rotate: [0, 15, -15, 0] } : {}}
          transition={{ duration: 0.5, repeat: isHovered ? Infinity : 0 }}
        />
        <span>Book Now</span>
      </motion.div>
      
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-blue-400 to-blue-500 rounded-full opacity-0"
        animate={isHovered ? { 
          opacity: [0, 0.3, 0],
          scale: [1, 1.2, 1.4]
        } : {}}
        transition={{ duration: 1, repeat: isHovered ? Infinity : 0 }}
      />
    </motion.a>
  );
}
