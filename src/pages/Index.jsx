import { motion } from 'framer-motion';
import GenesisModule from '../components/GenesisModule';
import ImpactDashboard from '../components/ImpactDashboard';
import ClassroomSimulation from '../components/ClassroomSimulation';
import CurriculumArchitect from '../components/CurriculumArchitect';

const Index = () => {
  return (
    <main className="min-h-screen">
      {/* SEO-optimized semantic structure */}
      <article itemScope itemType="https://schema.org/Person">
        <meta itemProp="name" content="Dr. Sarah Mitchell" />
        <meta itemProp="jobTitle" content="Innovative Educator & Curriculum Designer" />
        <meta itemProp="description" content="Award-winning teacher specializing in educational technology and student-centered learning" />
        
        {/* Navigation */}
        <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
          <div className="container mx-auto px-4 py-4">
            <div className="flex justify-between items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="text-xl font-bold text-primary"
              >
                Dr. Sarah Mitchell
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="hidden md:flex space-x-8"
              >
                <a href="#genesis" className="text-muted-foreground hover:text-primary transition-colors">Genesis</a>
                <a href="#impact-dashboard" className="text-muted-foreground hover:text-primary transition-colors">Impact</a>
                <a href="#classroom" className="text-muted-foreground hover:text-primary transition-colors">Classroom</a>
                <a href="#curriculum" className="text-muted-foreground hover:text-primary transition-colors">Curriculum</a>
                <a href="#contact" className="text-muted-foreground hover:text-primary transition-colors">Contact</a>
              </motion.div>
            </div>
          </div>
        </nav>

        {/* Genesis Module - Hero Section */}
        <section id="genesis" aria-label="Teaching Philosophy and Genesis Story">
          <GenesisModule />
        </section>

        {/* Impact Dashboard */}
        <section id="impact" aria-label="Student Success Data and Teaching Impact">
          <ImpactDashboard />
        </section>

        {/* Classroom Simulation */}
        <section id="classroom" aria-label="Interactive 3D Classroom Experience">
          <ClassroomSimulation />
        </section>

        {/* Curriculum Architect */}
        <section id="curriculum" aria-label="Innovative Curriculum Design and Implementation">
          <CurriculumArchitect />
        </section>

        {/* Professional Evolution Timeline */}
        <section className="module-container bg-gradient-to-br from-muted/30 to-background">
          <div className="module-content">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-section-title mb-6">Professional Evolution</h2>
              <p className="text-responsive-subtitle text-muted-foreground max-w-3xl mx-auto">
                A journey of continuous growth, innovation, and impact in educational excellence.
              </p>
            </motion.div>

            <div className="max-w-4xl mx-auto">
              {[
                {
                  year: "2015",
                  title: "Teaching Innovation Fellowship",
                  description: "Selected for prestigious program developing next-generation educational technologies",
                  achievement: "Developed AR-enhanced learning modules"
                },
                {
                  year: "2017",
                  title: "Curriculum Design Leadership",
                  description: "Led district-wide curriculum transformation initiative",
                  achievement: "Improved student outcomes by 34%"
                },
                {
                  year: "2019",
                  title: "Ed.D. in Educational Technology",
                  description: "Doctoral research on immersive learning environments",
                  achievement: "Published 12 peer-reviewed papers"
                },
                {
                  year: "2021",
                  title: "National Teaching Excellence Award",
                  description: "Recognized for innovative STEM education methodologies",
                  achievement: "Featured in Education Week"
                },
                {
                  year: "2023",
                  title: "Global Education Consultant",
                  description: "Advising international schools on curriculum modernization",
                  achievement: "Impact across 15 countries"
                }
              ].map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.1 * index }}
                  viewport={{ once: true }}
                  className="timeline-item"
                >
                  <div className="timeline-marker animate-pulse"></div>
                  <div className="bg-card rounded-xl p-6 shadow-card interactive-card">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                      <h4 className="text-xl font-semibold text-foreground">{milestone.title}</h4>
                      <span className="text-sm font-bold text-primary bg-primary/10 px-3 py-1 rounded-full">
                        {milestone.year}
                      </span>
                    </div>
                    <p className="text-muted-foreground mb-3">{milestone.description}</p>
                    <div className="text-sm text-success font-medium">
                      ✨ {milestone.achievement}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Community Connection */}
        <section className="module-container bg-gradient-to-r from-accent/10 to-success/10">
          <div className="module-content">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-section-title mb-6">Community Connection</h2>
              <p className="text-responsive-subtitle text-muted-foreground max-w-3xl mx-auto">
                Education is a community effort. See how colleagues, parents, and students 
                describe our collaborative journey toward excellence.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {[
                {
                  quote: "Sarah's innovative approach has transformed our entire district's educational philosophy.",
                  author: "Dr. Michael Chen",
                  role: "Superintendent",
                  image: "👨‍💼"
                },
                {
                  quote: "My daughter went from struggling to thriving thanks to Dr. Mitchell's methods.",
                  author: "Maria Rodriguez",
                  role: "Parent",
                  image: "👩‍👧"
                },
                {
                  quote: "Working with Sarah taught me to see education as innovation in action.",
                  author: "James Thompson",
                  role: "Fellow Teacher",
                  image: "👨‍🏫"
                },
                {
                  quote: "Dr. Mitchell made learning feel like an adventure, not a chore.",
                  author: "Alex Kim",
                  role: "Student",
                  image: "🎓"
                },
                {
                  quote: "Her curriculum design workshop was a game-changer for our faculty.",
                  author: "Dr. Lisa Park",
                  role: "Principal",
                  image: "👩‍💼"
                },
                {
                  quote: "Sarah's passion for education is contagious and inspiring.",
                  author: "David Wilson",
                  role: "School Board Member",
                  image: "👨‍💻"
                }
              ].map((testimonial, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.1 * index }}
                  viewport={{ once: true }}
                  className="bg-card rounded-xl p-6 shadow-card interactive-card"
                >
                  <div className="text-4xl mb-4 text-center">{testimonial.image}</div>
                  <blockquote className="text-muted-foreground mb-4 italic">
                    "{testimonial.quote}"
                  </blockquote>
                  <div className="text-center">
                    <div className="font-semibold text-foreground">{testimonial.author}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Future Vision */}
        <section className="module-container hero-gradient text-white">
          <div className="module-content text-center">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="mb-16"
            >
              <h2 className="text-section-title mb-6">Future Vision</h2>
              <p className="text-responsive-subtitle opacity-90 max-w-3xl mx-auto">
                The future of education is bright, collaborative, and boundlessly creative. 
                Let's build it together.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
                className="glass-effect rounded-xl p-8"
              >
                <div className="text-5xl mb-4">🌐</div>
                <h4 className="text-xl font-semibold mb-4">Global Classroom</h4>
                <p className="text-white/80">
                  Virtual reality connecting students worldwide for collaborative learning experiences.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                viewport={{ once: true }}
                className="glass-effect rounded-xl p-8"
              >
                <div className="text-5xl mb-4">🤖</div>
                <h4 className="text-xl font-semibold mb-4">AI-Powered Personalization</h4>
                <p className="text-white/80">
                  Adaptive learning systems that respond to each student's unique needs and pace.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                viewport={{ once: true }}
                className="glass-effect rounded-xl p-8"
              >
                <div className="text-5xl mb-4">🚀</div>
                <h4 className="text-xl font-semibold mb-4">Innovation Labs</h4>
                <p className="text-white/80">
                  Maker spaces where students prototype solutions to real-world challenges.
                </p>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              viewport={{ once: true }}
            >
              <button className="btn-glass text-lg px-8 py-4">
                Join the Educational Revolution
              </button>
            </motion.div>
          </div>
        </section>

        {/* Contact Hub */}
        <section id="contact" className="module-container bg-background" aria-label="Contact Information and Professional Connections">
          <div className="module-content">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-section-title mb-6">Let's Connect</h2>
              <p className="text-responsive-subtitle text-muted-foreground max-w-3xl mx-auto">
                Ready to transform education together? Let's start the conversation.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="bg-card rounded-2xl p-8 shadow-card"
              >
                <h3 className="text-xl font-semibold mb-6">Send a Message</h3>
                <form className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2">Name</label>
                    <input type="text" id="name" className="form-input" placeholder="Your full name" />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">Email</label>
                    <input type="email" id="email" className="form-input" placeholder="your.email@domain.com" />
                  </div>
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium mb-2">Subject</label>
                    <select id="subject" className="form-input">
                      <option>Collaboration Opportunity</option>
                      <option>Consultation Request</option>
                      <option>Speaking Engagement</option>
                      <option>Curriculum Development</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-2">Message</label>
                    <textarea id="message" rows={4} className="form-input" placeholder="Tell me about your project or idea..."></textarea>
                  </div>
                  <button type="submit" className="btn-hero w-full">
                    Send Message
                  </button>
                </form>
              </motion.div>

              {/* Contact Info & Social */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="space-y-8"
              >
                <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl p-8">
                  <h4 className="text-lg font-semibold mb-6">Get in Touch</h4>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                        <span className="text-xl">📧</span>
                      </div>
                      <div>
                        <div className="font-medium">Email</div>
                        <div className="text-muted-foreground">sarah@educationalinnovation.com</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center">
                        <span className="text-xl">📱</span>
                      </div>
                      <div>
                        <div className="font-medium">Phone</div>
                        <div className="text-muted-foreground">+1 (555) 123-4567</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-success/20 rounded-full flex items-center justify-center">
                        <span className="text-xl">📍</span>
                      </div>
                      <div>
                        <div className="font-medium">Location</div>
                        <div className="text-muted-foreground">San Francisco Bay Area</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-card rounded-xl p-8 shadow-card">
                  <h4 className="text-lg font-semibold mb-6">Professional Networks</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <button className="btn-accent">LinkedIn</button>
                    <button className="btn-accent">Twitter</button>
                    <button className="btn-accent">ResearchGate</button>
                    <button className="btn-accent">ORCID</button>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-secondary/10 to-success/10 rounded-xl p-8">
                  <h4 className="text-lg font-semibold mb-4">Quick Stats</h4>
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-primary">24h</div>
                      <div className="text-sm text-muted-foreground">Response Time</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-success">100%</div>
                      <div className="text-sm text-muted-foreground">Project Success</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-primary text-primary-foreground py-12">
          <div className="container mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold mb-4">Dr. Sarah Mitchell</h3>
              <p className="text-primary-foreground/80 mb-6">
                Transforming Education Through Innovation & Technology
              </p>
              <div className="flex justify-center space-x-6 text-sm">
                <a href="#privacy" className="hover:text-primary-foreground/60 transition-colors">Privacy Policy</a>
                <a href="#terms" className="hover:text-primary-foreground/60 transition-colors">Terms of Service</a>
                <a href="#sitemap" className="hover:text-primary-foreground/60 transition-colors">Sitemap</a>
              </div>
              <div className="mt-6 text-primary-foreground/60 text-sm">
                © 2024 Dr. Sarah Mitchell. All rights reserved.
              </div>
            </motion.div>
          </div>
        </footer>
      </article>
    </main>
  );
};

export default Index;