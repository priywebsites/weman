import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

export default function ReviewsSection() {
  const ref = useRef(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [currentIndex, setCurrentIndex] = useState(0);

  const reviews = [
    {
      text: "Barbers here actually listen to what you want.",
      author: "Marcus D."
    },
    {
      text: "Real clean cuts, super chill atmosphere.",
      author: "Carlos R."
    },
    {
      text: "They're precise and professional — I keep coming back.",
      author: "Ahmed K."
    },
    {
      text: "Finally found my go-to spot in Anaheim!",
      author: "David L."
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      if (carouselRef.current) {
        const cardWidth = 332; // card width + gap
        const nextIndex = (currentIndex + 1) % reviews.length;
        setCurrentIndex(nextIndex);
        carouselRef.current.scrollTo({
          left: nextIndex * cardWidth,
          behavior: 'smooth'
        });
      }
    }, 4000);

    return () => clearInterval(interval);
  }, [currentIndex, reviews.length]);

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
    <section id="reviews" className="py-20 relative overflow-hidden" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-800"></div>
      <div className="relative z-10 max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8 }}
            className="text-5xl font-black mb-8 hero-title-gradient"
          >
            What Our Clients Say
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            animate={isInView ? { opacity: 1, width: "6rem" } : { opacity: 0, width: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-blue-500 to-blue-400 mx-auto rounded-full"
          ></motion.div>
        </div>
        
        <motion.div
          ref={carouselRef}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="reviews-container flex gap-8 overflow-x-auto pb-4 scrollbar-hide"
        >
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="review-card bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-3xl border border-gray-700 hover:border-blue-500 transition-all duration-300 transform hover:scale-105 flex-shrink-0"
            >
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <i key={i} className="fas fa-star text-yellow-400"></i>
                ))}
              </div>
              <p className="text-lg mb-4 italic">"{review.text}"</p>
              <p className="text-blue-400 font-semibold">- {review.author}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
