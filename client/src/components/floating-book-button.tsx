import { motion } from "framer-motion";
import { Phone } from "lucide-react";

export default function FloatingBookButton() {
  return (
    <motion.a
      href="tel:+17148294692"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5, delay: 1 }}
      className="fixed bottom-8 right-8 z-50 w-16 h-16 bg-white hover:bg-gray-100 rounded-full flex items-center justify-center transition-all duration-300 shadow-2xl"
      whileHover={{ 
        scale: 1.15,
        boxShadow: "0 0 30px rgba(255, 255, 255, 0.8)" 
      }}
      whileTap={{ scale: 0.9 }}
    >
      <Phone size={24} className="text-black" />
    </motion.a>
  );
}