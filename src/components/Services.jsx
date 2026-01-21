import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { 
  FaCode, FaMobile, FaCube, FaPalette, 
  FaRocket, FaChartLine, FaServer, FaCloud 
} from 'react-icons/fa'

const Services = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const services = [
    {
      Icon: FaCode,
      title: 'Web Development',
      description: 'Building responsive, performant web applications using modern frameworks and best practices.',
      features: ['React & Next.js', 'Full-Stack Solutions', 'API Development', 'Performance Optimization']
    },
    {
      Icon: FaMobile,
      title: 'Mobile Development',
      description: 'Creating beautiful cross-platform mobile applications with native performance.',
      features: ['React Native', 'iOS & Android', 'Native Features', 'App Store Deployment']
    },
    {
      Icon: FaCube,
      title: '3D Web Experiences',
      description: 'Crafting immersive 3D web experiences using Three.js and WebGL technologies.',
      features: ['Three.js', 'Interactive 3D', 'WebGL Shaders', 'AR/VR Ready']
    },
    {
      Icon: FaPalette,
      title: 'UI/UX Design',
      description: 'Designing intuitive and beautiful user interfaces that delight users.',
      features: ['User Research', 'Wireframing', 'Prototyping', 'Design Systems']
    },
    {
      Icon: FaServer,
      title: 'Backend Development',
      description: 'Building scalable backend systems and RESTful/GraphQL APIs.',
      features: ['Node.js & Python', 'Database Design', 'Microservices', 'API Gateway']
    },
    {
      Icon: FaCloud,
      title: 'Cloud Solutions',
      description: 'Deploying and managing cloud infrastructure for optimal performance.',
      features: ['AWS & GCP', 'DevOps', 'CI/CD Pipelines', 'Auto Scaling']
    },
    {
      Icon: FaRocket,
      title: 'Performance Optimization',
      description: 'Optimizing applications for speed, efficiency, and user experience.',
      features: ['Code Splitting', 'Lazy Loading', 'Caching Strategy', 'SEO Optimization']
    },
    {
      Icon: FaChartLine,
      title: 'Consulting & Strategy',
      description: 'Providing expert guidance on technology stack and architecture decisions.',
      features: ['Tech Stack Selection', 'Architecture Design', 'Best Practices', 'Code Reviews']
    }
  ]

  return (
    <section id="services" className="relative py-20 z-10">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gradient mb-4">Services</h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Comprehensive solutions tailored to bring your vision to life
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ 
                y: -10, 
                boxShadow: '0 20px 40px rgba(99, 102, 241, 0.3)',
                transition: { duration: 0.3 }
              }}
              className="glass rounded-2xl p-8 space-y-4 cursor-pointer group"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 360 }}
                transition={{ duration: 0.5 }}
                className="w-16 h-16 bg-gradient-primary rounded-xl flex items-center justify-center mx-auto"
              >
                <service.Icon className="text-3xl text-white" />
              </motion.div>

              <h3 className="text-xl font-bold text-white text-center group-hover:text-gradient transition-all">
                {service.title}
              </h3>

              <p className="text-gray-400 text-center text-sm leading-relaxed">
                {service.description}
              </p>

              <div className="pt-4 space-y-2">
                {service.features.map((feature, fIndex) => (
                  <div key={fIndex} className="flex items-center gap-2 text-sm text-gray-300">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                    {feature}
                  </div>
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full mt-4 px-4 py-2 bg-primary/20 hover:bg-primary text-white rounded-lg transition-colors"
              >
                Learn More
              </motion.button>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-16 glass rounded-2xl p-12 text-center space-y-6"
        >
          <h3 className="text-3xl md:text-4xl font-bold text-white">
            Ready to Start Your Project?
          </h3>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Let's collaborate to create something extraordinary. Get in touch and let's discuss your ideas.
          </p>
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(99, 102, 241, 0.5)' }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-primary rounded-full text-white font-semibold text-lg"
          >
            Get Started Today
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

export default Services
