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
          initial={{ opacity: 0, y: 100, scale: 0.8, rotateX: -30 }}
          animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
          transition={{ duration: 1.5, delay: 0.3, ease: "backOut" }}
          className="text-6xl md:text-8xl font-black mb-6 glass-text leading-tight relative"
          style={{ animation: "float 8s ease-in-out infinite 1s, glass-shine 6s ease infinite" }}
        >
          <span className="relative">
            WeMen Styles Barbershop
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 opacity-0" style={{ animation: "shimmer 3s ease infinite" }}></div>
          </span>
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
          style={{ animation: "pulse-glow 2s ease-in-out infinite, float 6s ease-in-out infinite 2s" }}
          whileHover={{ 
            scale: 1.15, 
            rotate: 3,
            boxShadow: "0 0 50px rgba(59, 130, 246, 0.6), 0 0 100px rgba(59, 130, 246, 0.3)" 
          }}
          whileTap={{ scale: 0.95 }}
        >
          <i className="fas fa-cut mr-3"></i>
          Book Your Cut Now
        </motion.a>
      </div>
    </section>
  );
}
