import { motion } from "framer-motion";

export default function FloatingBookButton() {
  return (
    <motion.a
      href="tel:+17148294692"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5, delay: 2 }}
      className="fixed bottom-6 right-6 z-50 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 px-6 py-4 rounded-full font-bold text-lg transition-all duration-300 hover:scale-110 shadow-2xl"
      style={{ animation: "pulse-glow 2s ease-in-out infinite" }}
    >
      <i className="fas fa-phone mr-2"></i>
      Book Now
    </motion.a>
  );
}
