import { motion } from "framer-motion";

export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="py-16 relative overflow-hidden">
      <div className="absolute inset-0 premium-gradient-1"></div>
      
      {/* Footer animation elements */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-blue-400 rounded-full opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `particle-float ${8 + Math.random() * 4}s ease-in-out infinite ${Math.random() * 3}s`
            }}
          />
        ))}
      </div>
      <div className="relative z-10 max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-6 hero-title-gradient">Quick Links</h3>
            <div className="space-y-3">
              <button
                onClick={() => scrollToSection("about")}
                className="block hover:text-blue-400 transition-colors text-left"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("services")}
                className="block hover:text-blue-400 transition-colors text-left"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection("reviews")}
                className="block hover:text-blue-400 transition-colors text-left"
              >
                Reviews
              </button>
              <button
                onClick={() => scrollToSection("portfolio")}
                className="block hover:text-blue-400 transition-colors text-left"
              >
                Our Work
              </button>
              <button
                onClick={() => scrollToSection("location")}
                className="block hover:text-blue-400 transition-colors text-left"
              >
                Find Us
              </button>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-6 hero-title-gradient">Contact Info</h3>
            <div className="space-y-3">
              <p>
                <i className="fas fa-map-marker-alt text-blue-400 mr-2"></i>
                1775 W Lincoln Ave STE A<br />
                <span className="ml-6">Anaheim, CA 92801</span>
              </p>
              <p>
                <i className="fas fa-phone text-blue-400 mr-2"></i>
                <a href="tel:+17148294692" className="hover:text-blue-400 transition-colors">
                  +1 714-829-4692
                </a>
              </p>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-6 hero-title-gradient">Follow Us</h3>
            <div className="flex space-x-4">
              <motion.a
                href="https://www.instagram.com/wemenstyles_/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-2xl hover:text-blue-400 transition-all duration-500 glowing-border p-4 rounded-full bg-gradient-to-r from-gray-800 to-gray-700"
                whileHover={{ scale: 1.2, rotate: 360 }}
                whileTap={{ scale: 0.9 }}
                style={{ animation: "pulse-glow 3s ease infinite" }}
              >
                <i className="fab fa-instagram"></i>
              </motion.a>
              <motion.a
                href="#"
                className="text-2xl hover:text-blue-400 transition-all duration-500 glowing-border p-4 rounded-full bg-gradient-to-r from-gray-800 to-gray-700"
                whileHover={{ scale: 1.2, rotate: -360 }}
                whileTap={{ scale: 0.9 }}
                style={{ animation: "pulse-glow 3s ease infinite 1s" }}
              >
                <i className="fab fa-tiktok"></i>
              </motion.a>
            </div>
          </motion.div>
        </div>
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="border-t border-gray-800 pt-8 text-center"
        >
          <p className="text-gray-400">© 2025 WeMen Styles Barbershop – All Rights Reserved.</p>
        </motion.div>
      </div>
    </footer>
  );
}
