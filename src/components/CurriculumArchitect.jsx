import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useState } from 'react';

const CurriculumArchitect = () => {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true
  });

  const [selectedUnit, setSelectedUnit] = useState(0);

  const curriculumUnits = [
    {
      title: "Digital Citizenship & Ethics",
      duration: "4 weeks",
      grade: "9-12",
      objectives: [
        "Understand digital footprints and online identity",
        "Analyze ethical implications of technology use",
        "Develop critical thinking about information sources",
        "Create personal digital ethics framework"
      ],
      activities: [
        "Virtual Reality ethics scenarios",
        "Social media audit project",
        "Fake news detection workshop",
        "Digital rights research presentation"
      ],
      assessments: [
        "Portfolio of digital citizenship artifacts",
        "Peer evaluation of online behavior",
        "Reflective essay on personal growth",
        "Group project on digital policy"
      ],
      tools: ["Google Workspace", "VR Headsets", "Kahoot", "Flipgrid"],
      color: "from-primary to-primary-glow"
    },
    {
      title: "Sustainable Innovation Lab",
      duration: "6 weeks",
      grade: "10-12",
      objectives: [
        "Apply design thinking to environmental challenges",
        "Understand systems thinking and sustainability",
        "Develop prototyping and iteration skills",
        "Create viable solutions for local community"
      ],
      activities: [
        "Community problem identification",
        "3D modeling and prototyping",
        "Stakeholder interview process",
        "Solution pitch to local businesses"
      ],
      assessments: [
        "Working prototype demonstration",
        "Impact measurement report",
        "Collaborative team evaluation",
        "Community presentation"
      ],
      tools: ["Tinkercad", "3D Printers", "Arduino", "Figma"],
      color: "from-success to-success-light"
    },
    {
      title: "Global Perspectives Through Media",
      duration: "5 weeks",
      grade: "9-11",
      objectives: [
        "Analyze global events through multiple lenses",
        "Create multimedia narratives",
        "Develop cross-cultural communication skills",
        "Build empathy through storytelling"
      ],
      activities: [
        "International student video exchanges",
        "Documentary film creation",
        "Cultural artifact digital museum",
        "Global pen pal storytelling project"
      ],
      assessments: [
        "Mini-documentary production",
        "Cultural comparison infographic",
        "Reflection on perspective shifts",
        "Collaborative global presentation"
      ],
      tools: ["iMovie", "Canva", "Zoom", "Padlet"],
      color: "from-accent to-accent-light"
    }
  ];

  const designPrinciples = [
    {
      icon: "🎯",
      title: "Authentic Assessment",
      description: "Real-world applications that matter to students and communities"
    },
    {
      icon: "🤝",
      title: "Collaborative Learning",
      description: "Peer-to-peer knowledge building and shared accountability"
    },
    {
      icon: "🔄",
      title: "Iterative Process",
      description: "Continuous feedback loops and improvement cycles"
    },
    {
      icon: "🌍",
      title: "Global Connectivity",
      description: "Connecting local learning to global perspectives and challenges"
    },
    {
      icon: "💡",
      title: "Innovation Focus",
      description: "Encouraging creative problem-solving and entrepreneurial thinking"
    },
    {
      icon: "📊",
      title: "Data-Driven",
      description: "Using evidence and analytics to guide learning outcomes"
    }
  ];

  return (
    <section className="module-container bg-background">
      <div ref={ref} className="module-content">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-section-title mb-6">Curriculum Architect</h2>
          <p className="text-responsive-subtitle text-muted-foreground max-w-3xl mx-auto">
            Explore the blueprint of transformative education. Each curriculum unit is carefully crafted 
            to engage, challenge, and inspire students while meeting rigorous academic standards.
          </p>
        </motion.div>

        {/* Design Principles */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-16"
        >
          <h3 className="text-module-title text-center mb-8">Design Principles</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {designPrinciples.map((principle, index) => (
              <motion.div
                key={principle.title}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                className="bg-card p-6 rounded-xl shadow-card interactive-card group"
              >
                <div className="text-3xl mb-4 group-hover:animate-bounce">{principle.icon}</div>
                <h4 className="text-lg font-semibold mb-3">{principle.title}</h4>
                <p className="text-muted-foreground">{principle.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Interactive Curriculum Explorer */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-16"
        >
          <h3 className="text-module-title text-center mb-8">Interactive Curriculum Units</h3>
          
          {/* Unit Selector */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {curriculumUnits.map((unit, index) => (
              <button
                key={index}
                onClick={() => setSelectedUnit(index)}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                  selectedUnit === index
                    ? `bg-gradient-to-r ${unit.color} text-white shadow-glow`
                    : 'bg-muted hover:bg-muted/80 text-foreground'
                }`}
              >
                {unit.title}
              </button>
            ))}
          </div>

          {/* Unit Details */}
          <motion.div
            key={selectedUnit}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-card rounded-2xl p-8 shadow-card"
          >
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Unit Overview */}
              <div className="lg:col-span-1">
                <div className={`bg-gradient-to-r ${curriculumUnits[selectedUnit].color} text-white p-6 rounded-xl mb-6`}>
                  <h4 className="text-xl font-bold mb-2">{curriculumUnits[selectedUnit].title}</h4>
                  <div className="flex justify-between text-sm opacity-90">
                    <span>Duration: {curriculumUnits[selectedUnit].duration}</span>
                    <span>Grade: {curriculumUnits[selectedUnit].grade}</span>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h5 className="font-semibold mb-2 text-foreground">Tools & Technology</h5>
                    <div className="flex flex-wrap gap-2">
                      {curriculumUnits[selectedUnit].tools.map((tool, index) => (
                        <span key={index} className="bg-muted px-3 py-1 rounded-full text-sm">
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Unit Details */}
              <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <h5 className="font-semibold mb-4 text-foreground flex items-center">
                    <span className="mr-2">🎯</span> Learning Objectives
                  </h5>
                  <ul className="space-y-2">
                    {curriculumUnits[selectedUnit].objectives.map((objective, index) => (
                      <li key={index} className="text-sm text-muted-foreground flex items-start">
                        <span className="text-success mr-2 mt-1">•</span>
                        {objective}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h5 className="font-semibold mb-4 text-foreground flex items-center">
                    <span className="mr-2">🚀</span> Key Activities
                  </h5>
                  <ul className="space-y-2">
                    {curriculumUnits[selectedUnit].activities.map((activity, index) => (
                      <li key={index} className="text-sm text-muted-foreground flex items-start">
                        <span className="text-accent mr-2 mt-1">•</span>
                        {activity}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h5 className="font-semibold mb-4 text-foreground flex items-center">
                    <span className="mr-2">📊</span> Assessments
                  </h5>
                  <ul className="space-y-2">
                    {curriculumUnits[selectedUnit].assessments.map((assessment, index) => (
                      <li key={index} className="text-sm text-muted-foreground flex items-start">
                        <span className="text-secondary mr-2 mt-1">•</span>
                        {assessment}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Curriculum Impact Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="bg-gradient-to-r from-primary/10 to-success/10 rounded-2xl p-8"
        >
          <h3 className="text-module-title text-center mb-8">Curriculum Impact</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-primary mb-2">87%</div>
              <div className="text-sm text-muted-foreground">Student Engagement Increase</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-success mb-2">23</div>
              <div className="text-sm text-muted-foreground">Awards & Recognition</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-accent mb-2">156</div>
              <div className="text-sm text-muted-foreground">Teachers Trained</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-secondary mb-2">5,200+</div>
              <div className="text-sm text-muted-foreground">Students Impacted</div>
            </div>
          </div>
        </motion.div>

        {/* Download Resources */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-12"
        >
          <h4 className="text-xl font-semibold mb-6">Get the Complete Curriculum Guide</h4>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="btn-hero">
              Download Full Curriculum
            </button>
            <button className="btn-accent">
              Schedule Consultation
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CurriculumArchitect;