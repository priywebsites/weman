import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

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
    hidden: { opacity: 0, scale: 0.3 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "backOut"
      }
    }
  };

  return (
    <section id="about" className="py-20 relative overflow-hidden" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-black"></div>
      <div className="relative z-10 max-w-6xl mx-auto px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <motion.h2
            variants={itemVariants}
            className="text-5xl font-black mb-8 hero-title-gradient"
          >
            About Our Craft
          </motion.h2>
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
              <motion.div variants={iconVariants} className="text-center">
                <i className="fas fa-cut text-4xl text-blue-400 mb-4 block"></i>
                <p className="font-semibold">Precision Cuts</p>
              </motion.div>
              <motion.div variants={iconVariants} className="text-center">
                <i className="fas fa-spa text-4xl text-blue-400 mb-4 block"></i>
                <p className="font-semibold">Premium Care</p>
              </motion.div>
              <motion.div variants={iconVariants} className="text-center">
                <i className="fas fa-crown text-4xl text-blue-400 mb-4 block"></i>
                <p className="font-semibold">Royal Treatment</p>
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
              src="https://images.unsplash.com/photo-1622287162716-f311baa1a2b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
              alt="Professional barber at work"
              className="rounded-3xl shadow-2xl w-full h-auto transform hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-transparent rounded-3xl"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
