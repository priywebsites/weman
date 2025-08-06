import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import logoImage from "@assets/cropped_circle_image (2)_1754520794367.png";
import barbershopImage from "@assets/56_1754521090930.png";

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const iconVariants = {
    hidden: { opacity: 0, scale: 0.3, rotate: -180 },
    visible: (index: number) => ({
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: {
        duration: 0.8,
        delay: index * 0.2,
        ease: "backOut"
      }
    })
  };

  return (
    <section id="about" className="py-20 relative overflow-hidden" ref={ref}>
      <div className="absolute inset-0 premium-gradient-2"></div>
      
      {/* Floating geometric shapes */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute opacity-10"
            style={{
              left: `${20 + Math.random() * 60}%`,
              top: `${20 + Math.random() * 60}%`,
              animation: `wave ${8 + Math.random() * 4}s ease-in-out infinite ${Math.random() * 2}s`
            }}
          >
            <div className="w-16 h-16 border-2 border-blue-400 rotate-45 rounded-lg"></div>
          </motion.div>
        ))}
      </div>
      <div className="relative z-10 max-w-6xl mx-auto px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <div className="flex flex-col items-center gap-6 mb-8">
            <motion.img
              variants={itemVariants}
              src={logoImage}
              alt="WeMen Styles Logo"
              className="w-24 h-24 object-contain"
              whileHover={{ rotate: 360, scale: 1.1 }}
              transition={{ duration: 0.6 }}
            />
            <motion.h2
              variants={itemVariants}
              className="text-5xl font-black hero-title-gradient"
            >
              About Our Craft
            </motion.h2>
          </div>
          <motion.div
            variants={itemVariants}
            className="w-24 h-1 bg-gradient-to-r from-blue-500 to-blue-400 mx-auto rounded-full"
          ></motion.div>
        </motion.div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="space-y-6"
          >
            <motion.p
              variants={itemVariants}
              className="text-xl leading-relaxed text-gray-200"
            >
              At WeMen Styles Barbershop, we're not just barbers—we're artists of style and precision. 
              Offering top-tier service in Anaheim, our team delivers professional grooming with a 
              cultural touch and modern edge.
            </motion.p>
            
            <motion.div
              variants={containerVariants}
              className="grid grid-cols-3 gap-6 mt-12"
            >
              <motion.div 
                custom={0}
                variants={iconVariants} 
                className="text-center p-6 rounded-2xl premium-card"
                whileHover={{ y: -10, scale: 1.05 }}
                style={{ animation: isInView ? "float 6s ease-in-out infinite" : "none" }}
              >
                <motion.i 
                  className="fas fa-cut text-5xl text-blue-400 mb-4 block"
                  whileHover={{ rotate: 360, scale: 1.2 }}
                  transition={{ duration: 0.5 }}
                />
                <p className="font-bold text-lg">Precision Cuts</p>
              </motion.div>
              <motion.div 
                custom={1}
                variants={iconVariants} 
                className="text-center p-6 rounded-2xl premium-card"
                whileHover={{ y: -10, scale: 1.05 }}
                style={{ animation: isInView ? "float 6s ease-in-out infinite 2s" : "none" }}
              >
                <motion.i 
                  className="fas fa-spa text-5xl text-blue-400 mb-4 block"
                  whileHover={{ rotate: -360, scale: 1.2 }}
                  transition={{ duration: 0.5 }}
                />
                <p className="font-bold text-lg">Premium Care</p>
              </motion.div>
              <motion.div 
                custom={2}
                variants={iconVariants} 
                className="text-center p-6 rounded-2xl premium-card"
                whileHover={{ y: -10, scale: 1.05 }}
                style={{ animation: isInView ? "float 6s ease-in-out infinite 4s" : "none" }}
              >
                <motion.i 
                  className="fas fa-crown text-5xl text-blue-400 mb-4 block"
                  whileHover={{ rotate: 360, scale: 1.2 }}
                  transition={{ duration: 0.5 }}
                />
                <p className="font-bold text-lg">Royal Treatment</p>
              </motion.div>
            </motion.div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <img
              src={barbershopImage}
              alt="WeMen Styles Barbershop Interior"
              className="rounded-3xl shadow-2xl w-full h-auto transform hover:scale-105 transition-transform duration-500"
              onError={(e) => {
                console.error('Image failed to load:', e);
                e.currentTarget.style.display = 'none';
              }}
              onLoad={() => console.log('Barbershop image loaded successfully')}
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-transparent rounded-3xl"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
