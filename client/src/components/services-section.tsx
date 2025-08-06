import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function ServicesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const services = [
    {
      icon: "fas fa-cut",
      title: "Men's Haircut",
      subtitle: "Premium styling",
      description: "Clean fades, shape-ups, and styling with precision and attention to detail. Our signature cuts define your unique style."
    },
    {
      icon: "fas fa-user-tie",
      title: "Beard Trimming",
      subtitle: "Sharp precision",
      description: "Detailed shaping with sharp lines and perfect symmetry. Transform your facial hair into a work of art."
    },
    {
      icon: "fas fa-palette",
      title: "Hair Designs",
      subtitle: "Custom artistry",
      description: "Custom cuts and precision styles that showcase your personality. Artistic designs that make a statement."
    },
    {
      icon: "fas fa-child",
      title: "Kids' Cuts",
      subtitle: "All ages welcome",
      description: "Fresh styles for all ages with patience and care. Making haircuts fun and comfortable for the little ones."
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section id="services" className="py-20 relative overflow-hidden" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-gray-800"></div>
      <div className="relative z-10 max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8 }}
            className="text-5xl font-black mb-8 hero-title-gradient"
          >
            Our Services
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            animate={isInView ? { opacity: 1, width: "6rem" } : { opacity: 0, width: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-blue-500 to-blue-400 mx-auto rounded-full"
          ></motion.div>
        </div>
        
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12"
        >
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              variants={cardVariants}
              className="service-card relative h-64 cursor-pointer"
            >
              <div className="card-front bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-3xl h-full flex flex-col items-center justify-center border border-gray-700 hover:border-blue-500 transition-colors duration-300">
                <i className={`${service.icon} text-4xl text-blue-400 mb-4`}></i>
                <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                <p className="text-gray-400 text-center text-sm">{service.subtitle}</p>
              </div>
              <div className="card-back bg-gradient-to-br from-blue-600 to-blue-700 p-6 rounded-3xl h-full flex flex-col items-center justify-center">
                <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                <p className="text-center text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center"
        >
          <a
            href="tel:+17148294692"
            className="inline-block bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 px-10 py-4 rounded-full text-lg font-bold transition-all duration-300 hover:scale-105 glowing-border"
          >
            Book Your Service
          </a>
        </motion.div>
      </div>
    </section>
  );
}
