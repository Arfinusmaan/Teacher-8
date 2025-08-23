import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useState, useEffect } from 'react';

const GenesisModule = () => {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true
  });

  const [currentPhase, setCurrentPhase] = useState(0);
  
  const phases = [
    {
      title: "The Spark of Inspiration",
      content: "It was during my third year of college when I watched a student's eyes light up for the first time - that moment of understanding, that spark of curiosity that changes everything.",
      visual: "🌟"
    },
    {
      title: "The Journey of Growth", 
      content: "Every challenge became a stepping stone, every failure a lesson in resilience. Teaching isn't just about imparting knowledge - it's about growing together with your students.",
      visual: "🌱"
    },
    {
      title: "The Mission Continues",
      content: "To transform not just minds, but hearts. To ignite passion for learning that lasts a lifetime and creates ripples of positive change in our communities.",
      visual: "🚀"
    }
  ];

  useEffect(() => {
    if (!inView) return;
    
    const interval = setInterval(() => {
      setCurrentPhase(prev => (prev + 1) % phases.length);
    }, 5000);
    
    return () => clearInterval(interval);
  }, [inView, phases.length]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.4,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 60 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-muted/40 to-background/90 relative overflow-hidden">
      {/* Subtle background elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 left-1/4 w-20 h-20 bg-primary/5 rounded-full animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/4 w-16 h-16 bg-accent/5 rounded-lg rotate-12"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
        >
          {/* Left Column - Content */}
          <motion.div variants={itemVariants} className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
              <span className="mr-2">🎓</span>
              Award-Winning Educator
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
              Transforming Education Through 
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"> Innovation</span>
            </h1>

            {/* Description */}
            <p className="text-lg text-muted-foreground leading-relaxed">
              With over a decade of experience in educational technology and curriculum design, 
              I'm passionate about creating learning experiences that inspire, engage, and transform 
              students' lives.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 py-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">10+</div>
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-accent">5000+</div>
                <div className="text-sm text-muted-foreground">Students Impacted</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-success">34%</div>
                <div className="text-sm text-muted-foreground">Outcome Improvement</div>
              </div>
            </div>

            {/* Call to Action */}
            <div className="space-y-4">
              <button
                onClick={() => document.getElementById('impact-dashboard')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-gradient-to-r from-primary to-accent text-primary-foreground px-8 py-4 rounded-full font-semibold hover:shadow-xl hover:scale-105 transition-all duration-300 shadow-lg w-full lg:w-auto"
              >
                View My Impact
                <span className="ml-2">→</span>
              </button>
              <p className="text-sm text-muted-foreground">
                Scroll to explore teaching philosophy, achievements, and student success stories
              </p>
            </div>
          </motion.div>

          {/* Right Column - Visual Element */}
          <motion.div variants={itemVariants} className="relative">
            {/* Main Visual Container */}
            <div className="bg-gradient-to-br from-card/80 to-background/90 rounded-2xl p-8 border border-border shadow-xl">
              {/* Animated Phase Display */}
              <div className="text-center">
                <div className="text-8xl mb-6 animate-float">{phases[currentPhase].visual}</div>
                <h3 className="text-xl font-semibold text-foreground mb-4">
                  {phases[currentPhase].title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {phases[currentPhase].content}
                </p>
              </div>

              {/* Phase Navigation */}
              <div className="flex justify-center space-x-3 mt-8">
                {phases.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentPhase(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === currentPhase 
                        ? 'bg-primary scale-125' 
                        : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                    }`}
                    aria-label={`Go to phase ${index + 1}`}
                  />
                ))}
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-8 h-8 bg-primary/20 rounded-full animate-pulse"></div>
            <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-accent/20 rounded-lg rotate-45"></div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 1, delay: 2 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div onClick={() => document.getElementById('impact-dashboard')?.scrollIntoView({ behavior: 'smooth' })}
         className="animate-bounce cursor-pointer text-muted-foreground">
          <svg className="w-6 h-6 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </motion.div>
    </section>
  );
};

export default GenesisModule;
