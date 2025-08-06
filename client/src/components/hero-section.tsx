import { motion } from "framer-motion";
import bgImage from "@assets/bg_1754519807269.png";

export default function HeroSection() {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 premium-gradient-1"></div>
      <div
        className="absolute inset-0 parallax-bg"
        style={{
          backgroundImage: `url('${bgImage}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat"
        }}
      ></div>
      <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/60 to-black/80"></div>
      
      {/* Animated particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-blue-400 rounded-full opacity-20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `particle-float ${5 + Math.random() * 5}s ease-in-out infinite ${Math.random() * 3}s`
            }}
          />
        ))}
      </div>
      
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-6xl md:text-8xl font-black mb-6 hero-title-gradient leading-tight"
        >
          WeMen Styles Barbershop
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
          className="text-2xl md:text-3xl mb-4 text-gray-200 font-light"
          style={{ animation: "glow-pulse 3s ease infinite" }}
        >
          "Your Style. Your Identity."
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="text-lg mb-8 space-y-2 text-gray-300"
        >
          <p>
            <i className="fas fa-map-marker-alt text-blue-400"></i> 1775 W Lincoln Ave STE A, Anaheim, CA 92801
          </p>
          <p>
            <i className="fas fa-phone text-blue-400"></i> +1 714-829-4692
          </p>
        </motion.div>
        
        <motion.a
          initial={{ opacity: 0, scale: 0.5, rotate: -180 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.2, delay: 1.2, ease: "backOut" }}
          href="tel:+17148294692"
          className="inline-block bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 px-12 py-5 rounded-full text-xl font-bold transition-all duration-500 glowing-border"
          style={{ animation: "pulse-glow 2s ease-in-out infinite, float 6s ease-in-out infinite 2s, bounce-subtle 3s ease-in-out infinite 1s" }}
          whileHover={{ 
            scale: 1.2, 
            rotate: 5,
            y: -10,
            boxShadow: "0 0 60px rgba(59, 130, 246, 0.7), 0 0 120px rgba(59, 130, 246, 0.4)" 
          }}
          whileTap={{ scale: 0.9, rotate: -2 }}
        >
          <motion.i 
            className="fas fa-cut mr-3"
            animate={{ rotate: [0, 15, -15, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
          />
          Book Your Cut Now
        </motion.a>
      </div>
    </section>
  );
}
