import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { useBusinessHours } from "@/hooks/use-business-hours";

export default function LocationSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [showHours, setShowHours] = useState(false);
  const { isOpen } = useBusinessHours();

  return (
    <section id="location" className="py-20 relative overflow-hidden" ref={ref}>
      <div className="absolute inset-0 premium-gradient-3"></div>
      
      {/* Animated map markers */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-blue-400 opacity-20"
            style={{
              left: `${20 + Math.random() * 60}%`,
              top: `${20 + Math.random() * 60}%`,
              fontSize: `${1 + Math.random() * 2}rem`,
              animation: `bounce-in ${4 + Math.random() * 3}s ease-in-out infinite ${Math.random() * 2}s`
            }}
          >
            📍
          </motion.div>
        ))}
      </div>
      <div className="relative z-10 max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8 }}
            className="text-5xl font-black mb-8 hero-title-gradient"
          >
            Find Us
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            animate={isInView ? { opacity: 1, width: "6rem" } : { opacity: 0, width: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-blue-500 to-blue-400 mx-auto rounded-full"
          ></motion.div>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-3xl border border-gray-700">
              <div className="flex items-center mb-6">
                <i className="fas fa-map-marker-alt text-3xl text-blue-400 mr-4"></i>
                <div>
                  <h3 className="text-xl font-bold">Location</h3>
                  <p className="text-gray-400">
                    1775 W Lincoln Ave STE A<br />
                    Anaheim, CA 92801
                  </p>
                </div>
              </div>
              
              <div className="flex items-center mb-6">
                <i className="fas fa-phone text-3xl text-blue-400 mr-4"></i>
                <div>
                  <h3 className="text-xl font-bold">Phone</h3>
                  <a
                    href="tel:+17148294692"
                    className="text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    +1 714-829-4692
                  </a>
                </div>
              </div>
              
              <div className="flex items-start">
                <i className="fas fa-clock text-3xl text-blue-400 mr-4 mt-1"></i>
                <div className="w-full">
                  <h3 className="text-xl font-bold mb-2">Hours</h3>
                  <div className={`font-bold text-lg mb-2 ${isOpen ? "status-open" : "status-closed"}`}>
                    {isOpen ? "OPEN NOW" : "CLOSED"}
                  </div>
                  <button
                    onClick={() => setShowHours(!showHours)}
                    className="cursor-pointer text-gray-400 hover:text-white transition-colors"
                  >
                    Click to view hours
                  </button>
                  {showHours && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      transition={{ duration: 0.3 }}
                      className="mt-2 text-sm space-y-1"
                    >
                      <p>Monday - Sunday: 11 AM - 8 PM</p>
                    </motion.div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-4 rounded-3xl">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3315.834!2d-117.9452986!3d33.8328874!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80dcd7d9c2a46015%3A0x5c6b6a1a8b1a1a1a!2sWeMen%20Styles%20Barbershop!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus"
                width="100%"
                height="400"
                style={{ border: 0, borderRadius: "1rem" }}
                allowFullScreen
                loading="lazy"
                title="WeMen Styles Barbershop Location"
              ></iframe>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
