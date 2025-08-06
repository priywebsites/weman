import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function PortfolioSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const portfolioItems = [
    {
      image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      title: "Low Fade",
      alt: "Low fade haircut",
      description: "Clean precision fades that define modern style",
      barber: "Sarmad Jaafar"
    },
    {
      image: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      title: "Custom Design",
      alt: "Custom hair design",
      description: "Artistic patterns and creative line work",
      barber: "Yamen"
    },
    {
      image: "https://images.unsplash.com/photo-1605497788044-5a32c7078486?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      title: "Line Up",
      alt: "Line up haircut",
      description: "Sharp edges and perfect symmetry",
      barber: "Eli Rico-Torres"
    },
    {
      image: "https://images.unsplash.com/photo-1615992174118-9b8e9be025e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      title: "Youth Cut",
      alt: "Youth haircut",
      description: "Fresh styles for the next generation",
      barber: "2flyybrandoncutz"
    }
  ];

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
    hidden: { opacity: 0, y: 100, scale: 0.8, rotateX: -30 },
    visible: (index: number) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      rotateX: 0,
      transition: {
        duration: 0.8,
        delay: index * 0.2,
        ease: "backOut",
        scale: {
          duration: 0.6
        }
      }
    })
  };

  return (
    <section id="portfolio" className="py-20 relative overflow-hidden" ref={ref}>
      <div className="absolute inset-0 premium-gradient-2"></div>
      
      {/* Dynamic background patterns */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute opacity-10"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `morphing-gradient ${12 + Math.random() * 6}s ease-in-out infinite ${Math.random() * 4}s`
            }}
          >
            <div className="w-8 h-8 bg-blue-400 transform rotate-45"></div>
          </motion.div>
        ))}
      </div>
      <div className="relative z-10 max-w-5xl mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30, scale: 0.8 }}
            animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 30, scale: 0.8 }}
            transition={{ duration: 1, ease: "backOut" }}
            className="text-5xl font-black mb-8 hero-title-gradient"
          >
            Our Work
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            animate={isInView ? { opacity: 1, width: "8rem" } : { opacity: 0, width: 0 }}
            transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
            className="h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-blue-500 mx-auto rounded-full"
            style={{ animation: "pulse-glow 2s ease infinite" }}
          ></motion.div>
        </div>
        
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="space-y-12"
        >
          {portfolioItems.map((item, index) => (
            <motion.div
              key={index}
              custom={index}
              variants={itemVariants}
              className="premium-card p-6 rounded-3xl overflow-hidden group"
              style={{ 
                animation: isInView ? `float 10s ease-in-out infinite ${index * 1.5}s` : "none" 
              }}
            >
              <div className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-8`}>
                <motion.div 
                  className="relative flex-1 overflow-hidden rounded-2xl"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.5 }}
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-64 lg:h-80 object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                  >
                    <div className="absolute bottom-6 left-6 right-6">
                      <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        whileHover={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="bg-gradient-to-r from-blue-500/20 to-blue-600/20 backdrop-blur-sm rounded-xl p-4 border border-blue-400/30"
                      >
                        <p className="text-white font-bold text-lg mb-1">{item.title}</p>
                        <p className="text-blue-300 text-sm">by {item.barber}</p>
                      </motion.div>
                    </div>
                  </motion.div>
                </motion.div>
                
                <div className="flex-1 text-center lg:text-left">
                  <motion.h3
                    className="text-4xl font-black mb-4 hero-title-gradient"
                    whileHover={{ scale: 1.05 }}
                  >
                    {item.title}
                  </motion.h3>
                  
                  <motion.p
                    className="text-xl text-gray-300 mb-6 leading-relaxed"
                    whileHover={{ scale: 1.02 }}
                  >
                    {item.description}
                  </motion.p>
                  
                  <motion.div
                    className="flex items-center justify-center lg:justify-start gap-4 mb-6"
                    whileHover={{ scale: 1.05 }}
                  >
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                      <i className="fas fa-cut text-white text-lg"></i>
                    </div>
                    <div>
                      <p className="text-blue-400 font-semibold text-lg">Styled by</p>
                      <p className="text-white font-bold">{item.barber}</p>
                    </div>
                  </motion.div>
                  
                  <motion.a
                    href="tel:+17148294692"
                    className="inline-block bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 px-8 py-4 rounded-full font-bold text-lg transition-all duration-500 glowing-border"
                    whileHover={{ scale: 1.1, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <i className="fas fa-scissors mr-2"></i>
                    Get This Style
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.8 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 50, scale: 0.8 }}
          transition={{ duration: 1, delay: 2, ease: "backOut" }}
          className="text-center mt-16"
        >
          <motion.p 
            className="text-2xl font-bold text-gray-300 mb-6"
            whileHover={{ scale: 1.05 }}
          >
            Ready to get your signature style?
          </motion.p>
          <a
            href="tel:+17148294692"
            className="inline-block bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 px-12 py-5 rounded-full text-xl font-bold transition-all duration-500 hover:scale-110 glowing-border"
            style={{ animation: "pulse-glow 2s ease infinite" }}
          >
            <i className="fas fa-palette mr-3"></i>
            Book Your Style Session
          </a>
        </motion.div>
      </div>
    </section>
  );
}
