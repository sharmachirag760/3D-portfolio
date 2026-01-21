import React, { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Text, Box } from '@react-three/drei'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { 
  FaReact, FaNodeJs, FaPython, FaDocker, 
  FaAws, FaFigma, FaGitAlt, FaDatabase 
} from 'react-icons/fa'
import { 
  SiTypescript, SiThreedotjs, SiMongodb, SiTailwindcss,
  SiNextdotjs, SiGraphql, SiRedis, SiKubernetes
} from 'react-icons/si'

const FloatingBox = ({ position, color, speed }) => {
  const meshRef = useRef()
  
  useFrame(({ clock }) => {
    meshRef.current.rotation.x = Math.sin(clock.getElapsedTime() * speed) * 0.5
    meshRef.current.rotation.y = Math.cos(clock.getElapsedTime() * speed) * 0.5
    meshRef.current.position.y = position[1] + Math.sin(clock.getElapsedTime() * speed) * 0.3
  })

  return (
    <Box ref={meshRef} args={[0.8, 0.8, 0.8]} position={position}>
      <meshStandardMaterial color={color} metalness={0.7} roughness={0.2} />
    </Box>
  )
}

const Skills = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const skillCategories = [
    {
      title: 'Frontend',
      skills: [
        { name: 'React', level: 95, Icon: FaReact, color: '#61DAFB' },
        { name: 'TypeScript', level: 90, Icon: SiTypescript, color: '#3178C6' },
        { name: 'Three.js', level: 85, Icon: SiThreedotjs, color: '#000000' },
        { name: 'Next.js', level: 88, Icon: SiNextdotjs, color: '#000000' },
        { name: 'Tailwind', level: 92, Icon: SiTailwindcss, color: '#06B6D4' }
      ]
    },
    {
      title: 'Backend',
      skills: [
        { name: 'Node.js', level: 90, Icon: FaNodeJs, color: '#339933' },
        { name: 'Python', level: 85, Icon: FaPython, color: '#3776AB' },
        { name: 'GraphQL', level: 80, Icon: SiGraphql, color: '#E10098' },
        { name: 'MongoDB', level: 88, Icon: SiMongodb, color: '#47A248' },
        { name: 'Redis', level: 75, Icon: SiRedis, color: '#DC382D' }
      ]
    },
    {
      title: 'DevOps & Tools',
      skills: [
        { name: 'Docker', level: 85, Icon: FaDocker, color: '#2496ED' },
        { name: 'AWS', level: 80, Icon: FaAws, color: '#FF9900' },
        { name: 'Kubernetes', level: 75, Icon: SiKubernetes, color: '#326CE5' },
        { name: 'Git', level: 90, Icon: FaGitAlt, color: '#F05032' },
        { name: 'Figma', level: 88, Icon: FaFigma, color: '#F24E1E' }
      ]
    }
  ]

  return (
    <section id="skills" className="relative py-20 z-10">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gradient mb-4">Skills & Expertise</h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Mastering technologies to build exceptional digital experiences
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* 3D Visualization */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="h-[500px] glass rounded-2xl overflow-hidden"
          >
            <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
              <ambientLight intensity={0.5} />
              <pointLight position={[10, 10, 10]} intensity={1} />
              <pointLight position={[-10, -10, -10]} intensity={0.5} color="#8b5cf6" />
              
              <FloatingBox position={[-2, 1, 0]} color="#6366f1" speed={0.5} />
              <FloatingBox position={[2, -1, 0]} color="#8b5cf6" speed={0.7} />
              <FloatingBox position={[0, 1.5, -2]} color="#a855f7" speed={0.6} />
              <FloatingBox position={[-1.5, -1, 1]} color="#7c3aed" speed={0.8} />
              <FloatingBox position={[1.5, 0.5, 1]} color="#6366f1" speed={0.4} />
            </Canvas>
          </motion.div>

          {/* Skills List */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {skillCategories.map((category, catIndex) => (
              <div key={catIndex} className="space-y-4">
                <h3 className="text-2xl font-bold text-white">{category.title}</h3>
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skillIndex}
                      initial={{ opacity: 0, x: 50 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: (catIndex * 0.2) + (skillIndex * 0.1) }}
                      className="space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <skill.Icon className="text-2xl" style={{ color: skill.color }} />
                          <span className="text-white font-semibold">{skill.name}</span>
                        </div>
                        <span className="text-primary font-bold">{skill.level}%</span>
                      </div>
                      <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={inView ? { width: `${skill.level}%` } : {}}
                          transition={{ duration: 1, delay: (catIndex * 0.2) + (skillIndex * 0.1) }}
                          className="h-full bg-gradient-primary rounded-full"
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Certification Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 grid md:grid-cols-4 gap-6"
        >
          {[
            { title: 'AWS Certified', subtitle: 'Solutions Architect' },
            { title: 'Google Cloud', subtitle: 'Professional' },
            { title: 'Meta Certified', subtitle: 'React Developer' },
            { title: 'MongoDB', subtitle: 'Database Admin' }
          ].map((cert, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05, y: -5 }}
              className="glass rounded-xl p-6 text-center space-y-2 cursor-pointer"
            >
              <FaDatabase className="text-4xl text-primary mx-auto" />
              <h4 className="text-white font-bold">{cert.title}</h4>
              <p className="text-gray-400 text-sm">{cert.subtitle}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
