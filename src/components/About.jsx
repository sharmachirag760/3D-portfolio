import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaCode, FaRocket, FaLightbulb, FaUsers } from 'react-icons/fa'

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const stats = [
    { number: '5+', label: 'Years Experience', Icon: FaCode },
    { number: '100+', label: 'Projects Completed', Icon: FaRocket },
    { number: '50+', label: 'Happy Clients', Icon: FaUsers },
    { number: '15+', label: 'Awards Won', Icon: FaLightbulb }
  ]

  return (
    <section id="about" className="relative py-20 z-10">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gradient mb-4">About Me</h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Passionate about creating stunning digital experiences that merge creativity with technology
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="glass rounded-2xl p-8 space-y-6"
          >
            <h3 className="text-3xl font-bold text-white mb-4">Creative Developer</h3>
            <p className="text-gray-300 leading-relaxed">
              I'm a passionate full-stack developer with a love for creating 
              immersive web experiences. My expertise spans from modern web technologies 
              to 3D graphics and interactive design.
            </p>
            <p className="text-gray-300 leading-relaxed">
              With years of experience in the industry, I've worked with clients ranging 
              from startups to Fortune 500 companies, delivering cutting-edge solutions 
              that push the boundaries of what's possible on the web.
            </p>
            <div className="pt-4">
              <h4 className="text-xl font-semibold text-primary mb-3">Core Values</h4>
              <ul className="space-y-2 text-gray-300">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-primary rounded-full"></span>
                  Innovation and Creativity
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-secondary rounded-full"></span>
                  Quality and Attention to Detail
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-primary rounded-full"></span>
                  Client Satisfaction
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-secondary rounded-full"></span>
                  Continuous Learning
                </li>
              </ul>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(99, 102, 241, 0.3)' }}
                className="glass rounded-xl p-6 text-center space-y-3"
              >
                <stat.Icon className="text-4xl text-primary mx-auto" />
                <h4 className="text-4xl font-bold text-white">{stat.number}</h4>
                <p className="text-gray-400">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
