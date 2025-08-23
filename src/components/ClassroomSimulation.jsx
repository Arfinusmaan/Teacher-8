import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useState, Suspense, memo, useMemo } from 'react';

// Lightweight classroom simulation without heavy 3D rendering
const ClassroomVisualization = memo(() => {
  const classroomElements = useMemo(() => [
    { id: 1, type: 'desk', x: 20, y: 30, students: 2 },
    { id: 2, type: 'desk', x: 50, y: 30, students: 2 },
    { id: 3, type: 'desk', x: 80, y: 30, students: 2 },
    { id: 4, type: 'desk', x: 20, y: 60, students: 2 },
    { id: 5, type: 'desk', x: 50, y: 60, students: 2 },
    { id: 6, type: 'desk', x: 80, y: 60, students: 2 },
    { id: 7, type: 'board', x: 50, y: 10 },
    { id: 8, type: 'teacher', x: 50, y: 20 }
  ], []);

  return (
    <div className="w-full h-96 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl relative overflow-hidden border-2 border-blue-200">
      {/* Classroom Layout */}
      <svg viewBox="0 0 100 80" className="w-full h-full">
        {/* Floor */}
        <rect x="5" y="5" width="90" height="70" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="0.5" />
        
        {/* Whiteboard */}
        <rect x="30" y="8" width="40" height="8" fill="white" stroke="#94a3b8" strokeWidth="0.5" rx="1" />
        <text x="50" y="13" textAnchor="middle" fontSize="2" fill="#3730a3">
          "Innovation in Learning"
        </text>
        
        {/* Student Desks */}
        {classroomElements.filter(el => el.type === 'desk').map((desk, index) => (
          <g key={desk.id}>
            <rect 
              x={desk.x - 6} 
              y={desk.y - 3} 
              width="12" 
              height="6" 
              fill="#8b5cf6" 
              stroke="#7c3aed" 
              strokeWidth="0.3" 
              rx="1"
              className="animate-pulse"
              style={{ animationDelay: `${index * 0.2}s` }}
            />
            {/* Students */}
            <circle cx={desk.x - 2} cy={desk.y} r="1.5" fill="#fbbf24" />
            <circle cx={desk.x + 2} cy={desk.y} r="1.5" fill="#34d399" />
          </g>
        ))}
        
        {/* Teacher */}
        <circle cx="50" cy="22" r="2" fill="#ef4444" />
        <text x="50" y="25" textAnchor="middle" fontSize="1.5" fill="#dc2626">
          Teacher
        </text>
        
        {/* Interactive Elements */}
        <circle cx="15" cy="20" r="2" fill="#f59e0b" className="animate-bounce">
          <animate attributeName="fill" values="#f59e0b;#fbbf24;#f59e0b" dur="2s" repeatCount="indefinite" />
        </circle>
        <text x="15" y="15" textAnchor="middle" fontSize="1.2" fill="#92400e">
          Tech Hub
        </text>
        
        <circle cx="85" cy="20" r="2" fill="#10b981" className="animate-pulse">
          <animate attributeName="fill" values="#10b981;#34d399;#10b981" dur="3s" repeatCount="indefinite" />
        </circle>
        <text x="85" y="15" textAnchor="middle" fontSize="1.2" fill="#047857">
          Project Zone
        </text>
      </svg>
      
      {/* Overlay Controls */}
      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-sm">
        <div className="text-xs font-medium text-gray-700 mb-2">Interactive Classroom</div>
        <div className="flex items-center space-x-2 text-xs text-gray-600">
          <span className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></span>
          <span>Active Learning</span>
        </div>
      </div>
    </div>
  );
});

ClassroomVisualization.displayName = 'ClassroomVisualization';

const ClassroomSimulation = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  const [selectedScenario, setSelectedScenario] = useState(0);

  const scenarios = [
    {
      title: "Collaborative Problem Solving",
      description: "Students work in groups to tackle real-world challenges using design thinking methodology.",
      activity: "Current: Designing sustainable school solutions",
      engagement: "94%"
    },
    {
      title: "Interactive STEM Exploration", 
      description: "Hands-on experiments that bring abstract concepts to life through practical application.",
      activity: "Current: Physics through modeling",
      engagement: "87%"
    },
    {
      title: "Digital Storytelling Workshop",
      description: "Students create multimedia narratives that demonstrate deep understanding of subject matter.",
      activity: "Current: Historical events through VR",
      engagement: "91%"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.4, ease: "easeOut" }
    }
  };

  return (
    <section className="py-16 bg-gradient-to-br from-accent/5 to-success/5">
      <div className="container mx-auto px-4" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Classroom Simulation
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Step into my classroom and experience innovative teaching methods firsthand. 
            Explore where learning comes alive through interaction and discovery.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12"
        >
          {/* Classroom Visualization */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-2"
          >
            <div className="bg-white rounded-xl shadow-lg p-6">
              <ClassroomVisualization />
              <p className="text-sm text-muted-foreground mt-4 text-center">
                🖱️ Interactive classroom layout • 💡 Discover learning zones • 📊 Real-time engagement
              </p>
            </div>
          </motion.div>

          {/* Scenario Controls */}
          <motion.div
            variants={itemVariants}
            className="space-y-4"
          >
            <h3 className="text-xl font-semibold text-foreground mb-4">Teaching Scenarios</h3>
            {scenarios.map((scenario, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className={`p-4 rounded-lg cursor-pointer transition-all duration-200 ${
                  selectedScenario === index 
                    ? 'bg-primary text-primary-foreground shadow-md scale-105' 
                    : 'bg-white hover:bg-gray-50 shadow-sm hover:shadow-md'
                }`}
                onClick={() => setSelectedScenario(index)}
              >
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold text-sm">{scenario.title}</h4>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    selectedScenario === index 
                      ? 'bg-white/20 text-white' 
                      : 'bg-green-100 text-green-800'
                  }`}>
                    {scenario.engagement}
                  </span>
                </div>
                <p className="text-xs opacity-90 mb-2">{scenario.description}</p>
                <div className="text-xs opacity-75 font-medium">
                  {scenario.activity}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Teaching Philosophy */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-white rounded-xl p-8 shadow-lg"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="group">
              <div className="text-3xl mb-4 group-hover:scale-110 transition-transform duration-200">🤝</div>
              <h4 className="text-lg font-semibold mb-2">Collaborative Learning</h4>
              <p className="text-muted-foreground text-sm">Students learn best together, sharing ideas and building on each other's strengths.</p>
            </div>
            <div className="group">
              <div className="text-3xl mb-4 group-hover:scale-110 transition-transform duration-200">🎯</div>
              <h4 className="text-lg font-semibold mb-2">Goal-Oriented Approach</h4>
              <p className="text-muted-foreground text-sm">Every lesson has clear objectives that connect to real-world applications.</p>
            </div>
            <div className="group">
              <div className="text-3xl mb-4 group-hover:scale-110 transition-transform duration-200">🚀</div>
              <h4 className="text-lg font-semibold mb-2">Innovation-Driven</h4>
              <p className="text-muted-foreground text-sm">Technology and creativity merge to create engaging learning experiences.</p>
            </div>
          </div>
        </motion.div>

        {/* Student Testimonials */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 text-center"
        >
          <h4 className="text-xl font-semibold mb-8">What Students Say</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { quote: "This classroom feels like the future!", student: "Alex, Grade 10" },
              { quote: "I look forward to class every day now.", student: "Maya, Grade 9" },
              { quote: "Learning has never been this fun.", student: "Jordan, Grade 11" }
            ].map((testimonial, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.2 * index }}
                className="bg-gray-50 rounded-lg p-6 hover:shadow-md transition-shadow duration-200"
              >
                <p className="italic mb-4 text-muted-foreground">"{testimonial.quote}"</p>
                <p className="text-sm font-semibold text-primary">- {testimonial.student}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ClassroomSimulation;