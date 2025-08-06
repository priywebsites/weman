import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function ReviewsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const reviews = [
    {
      text: "Barbers here actually listen to what you want.",
      author: "Marcus D.",
      rating: 5
    },
    {
      text: "Real clean cuts, super chill atmosphere.",
      author: "Carlos R.",
      rating: 5
    },
    {
      text: "They're precise and professional — I keep coming back.",
      author: "Ahmed K.",
      rating: 5
    },
    {
      text: "Finally found my go-to spot in Anaheim!",
      author: "David L.",
      rating: 5
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.4,
        delayChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, x: -100, scale: 0.8, rotate: -5 },
    visible: (index: number) => ({
      opacity: 1,
      x: 0,
      scale: 1,
      rotate: 0,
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
    <section id="reviews" className="py-20 relative overflow-hidden" ref={ref}>
      <div className="absolute inset-0 premium-gradient-1"></div>
      
      {/* Animated star particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-yellow-400 opacity-20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              fontSize: `${0.5 + Math.random() * 1}rem`,
              animation: `particle-float ${6 + Math.random() * 4}s ease-in-out infinite ${Math.random() * 2}s`
            }}
          >
            ⭐
          </motion.div>
        ))}
      </div>
      <div className="relative z-10 max-w-4xl mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30, scale: 0.8 }}
            animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 30, scale: 0.8 }}
            transition={{ duration: 1, ease: "backOut" }}
            className="text-5xl font-black mb-8 hero-title-gradient"
          >
            What Our Clients Say
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            animate={isInView ? { opacity: 1, width: "10rem" } : { opacity: 0, width: 0 }}
            transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
            className="h-1 bg-gradient-to-r from-blue-500 via-yellow-400 to-blue-500 mx-auto rounded-full"
            style={{ animation: "pulse-glow 2s ease infinite" }}
          ></motion.div>
        </div>
        
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="space-y-8"
        >
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              custom={index}
              variants={cardVariants}
              className="premium-card p-8 rounded-3xl transform hover:scale-105 transition-all duration-500"
              style={{ 
                animation: isInView ? `float 8s ease-in-out infinite ${index * 1}s` : "none" 
              }}
            >
              <div className="flex flex-col md:flex-row items-center gap-6">
                <motion.div 
                  className="relative"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-gray-600 to-gray-800 border-4 border-blue-400 flex items-center justify-center">
                    <i className="fas fa-user text-gray-400 text-2xl"></i>
                  </div>
                  <motion.div
                    className="absolute -bottom-2 -right-2 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full p-2"
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    <i className="fas fa-crown text-white text-sm"></i>
                  </motion.div>
                </motion.div>
                
                <div className="flex-1 text-center md:text-left">
                  <motion.div 
                    className="flex justify-center md:justify-start mb-4"
                    whileHover={{ scale: 1.1 }}
                  >
                    {[...Array(review.rating)].map((_, i) => (
                      <motion.i 
                        key={i} 
                        className="fas fa-star text-yellow-400 text-xl"
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 + 0.5, duration: 0.3 }}
                        whileHover={{ scale: 1.3, rotate: 360 }}
                      />
                    ))}
                  </motion.div>
                  
                  <motion.p 
                    className="text-xl mb-4 italic text-gray-200 leading-relaxed"
                    whileHover={{ scale: 1.02 }}
                  >
                    "{review.text}"
                  </motion.p>
                  
                  <motion.p 
                    className="text-blue-400 font-bold text-lg"
                    whileHover={{ scale: 1.05, color: "#60a5fa" }}
                  >
                    - {review.author}
                  </motion.p>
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
            Join hundreds of satisfied clients!
          </motion.p>
          <a
            href="tel:+17148294692"
            className="inline-block bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 px-12 py-5 rounded-full text-xl font-bold transition-all duration-500 hover:scale-110 glowing-border"
            style={{ animation: "pulse-glow 2s ease infinite" }}
          >
            <i className="fas fa-star mr-3"></i>
            Experience Premium Service
          </a>
        </motion.div>
      </div>
    </section>
  );
}
