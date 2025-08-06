import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function ServicesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const barbers = [
    {
      name: "Sarmad Jaafar",
      specialty: "Master Barber",
      icon: "fas fa-crown",
      description: "Expert in precision cuts and luxury grooming with years of experience.",
      bookingUrl: "https://booksy.com/en-us/577348_wemen-styles_barber-shop_134788_anaheim/staffer/480070#ba_s=seo",
      avatar: null
    },
    {
      name: "Yamen",
      specialty: "Style Artist",
      icon: "fas fa-palette",
      description: "Creative designs and modern styling for the contemporary gentleman.",
      bookingUrl: "https://booksy.com/en-us/577348_wemen-styles_barber-shop_134788_anaheim/staffer/1433666#ba_s=seo",
      avatar: "https://d2zdpiztbgorvt.cloudfront.net/region1/us/577348/resource_photos/37f7a984bacc453f90ebc5be30ee08ef.jpeg"
    },
    {
      name: "Eli Rico-Torres",
      specialty: "Precision Expert",
      icon: "fas fa-cut",
      description: "Specializes in clean fades and sharp line-ups with artistic flair.",
      bookingUrl: "https://booksy.com/en-us/577348_wemen-styles_barber-shop_134788_anaheim/staffer/1201157#ba_s=seo",
      avatar: "https://d2zdpiztbgorvt.cloudfront.net/region1/us/577348/resource_photos/f42699d910e04d24ab00da5921def851.jpeg"
    },
    {
      name: "2flyybrandoncutz",
      specialty: "Urban Stylist",
      icon: "fas fa-fire",
      description: "Contemporary urban cuts and fresh styles for the modern client.",
      bookingUrl: "https://booksy.com/en-us/577348_wemen-styles_barber-shop_134788_anaheim/staffer/1260700#ba_s=seo",
      avatar: "https://d2zdpiztbgorvt.cloudfront.net/region1/us/577348/resource_photos/02f515e742ca465e8d0fc9d6caded90d.jpeg"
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

  const cardVariants = {
    hidden: { opacity: 0, y: 100, scale: 0.8, rotate: -10 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      rotate: 0,
      transition: {
        duration: 0.8,
        ease: "backOut",
        scale: {
          duration: 0.6
        }
      }
    }
  };

  return (
    <section id="services" className="py-20 relative overflow-hidden" ref={ref}>
      <div className="absolute inset-0 premium-gradient-3"></div>
      
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-32 h-32 border border-blue-400/20 rounded-full"
            style={{
              left: `${10 + Math.random() * 80}%`,
              top: `${10 + Math.random() * 80}%`,
              animation: `spiral-in ${10 + Math.random() * 5}s ease-in-out infinite ${Math.random() * 3}s`
            }}
          />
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
            Book a Barber
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            animate={isInView ? { opacity: 1, width: "8rem" } : { opacity: 0, width: 0 }}
            transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
            className="h-1 bg-gradient-to-r from-blue-500 via-blue-400 to-blue-500 mx-auto rounded-full"
            style={{ animation: "pulse-glow 2s ease infinite" }}
          ></motion.div>
        </div>
        
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="space-y-8"
        >
          {barbers.map((barber, index) => (
            <motion.div
              key={barber.name}
              variants={cardVariants}
              className="barber-card premium-card p-8 rounded-3xl"
              style={{ 
                animation: isInView ? `float 6s ease-in-out infinite ${index * 0.5}s` : "none" 
              }}
            >
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="relative">
                  {barber.avatar ? (
                    <motion.img
                      src={barber.avatar}
                      alt={barber.name}
                      className="w-32 h-32 rounded-full object-cover border-4 border-blue-400"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ duration: 0.3 }}
                    />
                  ) : (
                    <motion.div
                      className="w-32 h-32 rounded-full bg-gradient-to-br from-gray-600 to-gray-800 border-4 border-blue-400 flex items-center justify-center"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ duration: 0.3 }}
                    >
                      <i className="fas fa-user text-gray-400 text-4xl"></i>
                    </motion.div>
                  )}
                  <motion.div
                    className="absolute -top-2 -right-2 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full p-3"
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    <i className={`${barber.icon} text-white text-xl`}></i>
                  </motion.div>
                </div>
                
                <div className="flex-1 text-center md:text-left">
                  <motion.h3
                    className="text-3xl font-bold mb-2 hero-title-gradient"
                    whileHover={{ scale: 1.05 }}
                  >
                    {barber.name}
                  </motion.h3>
                  <motion.p
                    className="text-blue-400 text-xl font-semibold mb-4"
                    whileHover={{ color: "#60a5fa" }}
                  >
                    {barber.specialty}
                  </motion.p>
                  <p className="text-gray-300 mb-6 text-lg leading-relaxed">
                    {barber.description}
                  </p>
                </div>
                
                <motion.a
                  href={barber.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 px-8 py-4 rounded-full font-bold text-lg transition-all duration-500 glowing-border"
                  whileHover={{ scale: 1.1, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  style={{ animation: "pulse-glow 3s ease infinite" }}
                >
                  <i className="fas fa-calendar-alt mr-2"></i>
                  Book {barber.name.split(' ')[0]}
                </motion.a>
              </div>
            </motion.div>
          ))}
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.8 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 50, scale: 0.8 }}
          transition={{ duration: 1, delay: 1.5, ease: "backOut" }}
          className="text-center mt-16"
        >
          <a
            href="tel:+17148294692"
            className="inline-block bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 px-12 py-5 rounded-full text-xl font-bold transition-all duration-500 hover:scale-110 glowing-border"
            style={{ animation: "pulse-glow 2s ease infinite" }}
          >
            <i className="fas fa-phone mr-3"></i>
            Call Direct: +1 714-829-4692
          </a>
        </motion.div>
      </div>
    </section>
  );
}
