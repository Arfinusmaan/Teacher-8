import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { memo } from 'react';

const MetricCard = memo(({ card, index, inView }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.8 }}
    animate={inView ? { opacity: 1, scale: 1 } : {}}
    transition={{ duration: 0.5, delay: 0.1 * index }}
    className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 group"
  >
    <div className="flex items-center justify-between mb-4">
      <div className="text-2xl group-hover:scale-110 transition-transform duration-200">{card.icon}</div>
      <div className="text-sm text-green-600 font-semibold bg-green-100 px-2 py-1 rounded">
        {card.trend}
      </div>
    </div>
    <div className="text-2xl font-bold text-gray-800 mb-2">{card.value}</div>
    <div className="text-sm text-gray-600">{card.title}</div>
  </motion.div>
));

MetricCard.displayName = 'MetricCard';

const ChartContainer = memo(({ children, title, delay = 0 }) => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
      className="bg-white rounded-xl shadow-lg p-6"
    >
      <h3 className="text-lg font-semibold mb-4 text-gray-800">{title}</h3>
      {children}
    </motion.div>
  );
});

ChartContainer.displayName = 'ChartContainer';

const ImpactDashboard = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  const studentGrowthData = [
    { month: 'Sep', reading: 65, math: 58, science: 72 },
    { month: 'Oct', reading: 71, math: 65, science: 78 },
    { month: 'Nov', reading: 78, math: 72, science: 82 },
    { month: 'Dec', reading: 82, math: 78, science: 85 },
    { month: 'Jan', reading: 86, math: 83, science: 88 },
    { month: 'Feb', reading: 89, math: 87, science: 91 },
    { month: 'Mar', reading: 92, math: 90, science: 94 },
    { month: 'Apr', reading: 95, math: 93, science: 96 },
  ];

  const engagementData = [
    { name: 'Highly Engaged', value: 78, color: '#10b981' },
    { name: 'Moderately Engaged', value: 18, color: '#3b82f6' },
    { name: 'Needs Support', value: 4, color: '#f59e0b' },
  ];

  const achievementData = [
    { metric: 'Test Scores', improvement: 34 },
    { metric: 'Class Participation', improvement: 67 },
    { metric: 'Assignment Quality', improvement: 45 },
    { metric: 'Critical Thinking', improvement: 52 },
    { metric: 'Collaboration', improvement: 71 },
  ];

  const metricCards = [
    { title: 'Students Taught', value: '2,400+', trend: '+23%', icon: '👥' },
    { title: 'Average Score Improvement', value: '34%', trend: '+12%', icon: '📈' },
    { title: 'Student Satisfaction', value: '96%', trend: '+8%', icon: '⭐' },
    { title: 'Innovation Projects', value: '47', trend: '+67%', icon: '💡' },
  ];

  return (
    <section id="impact-dashboard" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Impact Dashboard</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Data-driven results that showcase the transformative power of innovative teaching methods.
            Every number represents a student's journey toward excellence.
          </p>
        </motion.div>

        {/* Key Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {metricCards.map((card, index) => (
            <MetricCard key={card.title} card={card} index={index} inView={inView} />
          ))}
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Student Growth Chart */}
          <ChartContainer title="Student Performance Growth" delay={0.2}>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={studentGrowthData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px'
                  }}
                />
                <Line type="monotone" dataKey="reading" stroke="#3b82f6" strokeWidth={2} dot={{ fill: '#3b82f6' }} />
                <Line type="monotone" dataKey="math" stroke="#10b981" strokeWidth={2} dot={{ fill: '#10b981' }} />
                <Line type="monotone" dataKey="science" stroke="#f59e0b" strokeWidth={2} dot={{ fill: '#f59e0b' }} />
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>

          {/* Engagement Distribution */}
          <ChartContainer title="Student Engagement Levels" delay={0.4}>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={engagementData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {engagementData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </ChartContainer>
        </div>

        {/* Achievement Improvements */}
        <ChartContainer title="Learning Outcome Improvements" delay={0.6}>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={achievementData} layout="horizontal">
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis type="number" stroke="#6b7280" />
              <YAxis dataKey="metric" type="category" stroke="#6b7280" />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px'
                }}
              />
              <Bar dataKey="improvement" fill="#10b981" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>

        {/* Testimonial Quote */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12"
        >
          <div className="max-w-4xl mx-auto bg-white rounded-xl p-8 shadow-lg">
            <div className="text-3xl mb-4">💬</div>
            <blockquote className="text-xl text-gray-700 mb-4 italic">
              "The transformation in my students' learning outcomes has been remarkable. 
              Data doesn't lie - when you combine passion with proven methods, magic happens."
            </blockquote>
            <cite className="text-gray-600 font-semibold">
              - Dr. Sarah Mitchell, Principal Researcher on Educational Innovation
            </cite>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ImpactDashboard;