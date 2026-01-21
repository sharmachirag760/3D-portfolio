import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaTimes, FaChevronLeft, FaChevronRight, FaExpand } from 'react-icons/fa'

const Gallery = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const [selectedImage, setSelectedImage] = useState(null)
  const [filter, setFilter] = useState('all')

  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      category: 'web',
      image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=600&fit=crop',
      description: 'Modern e-commerce platform with 3D product visualization'
    },
    {
      id: 2,
      title: 'Mobile Banking App',
      category: 'mobile',
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=600&fit=crop',
      description: 'Secure and intuitive mobile banking experience'
    },
    {
      id: 3,
      title: '3D Portfolio Website',
      category: '3d',
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=600&fit=crop',
      description: 'Immersive 3D portfolio with interactive elements'
    },
    {
      id: 4,
      title: 'Dashboard Analytics',
      category: 'web',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
      description: 'Real-time analytics dashboard with data visualization'
    },
    {
      id: 5,
      title: 'Fitness Tracking App',
      category: 'mobile',
      image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&h=600&fit=crop',
      description: 'Comprehensive fitness tracking with AI coaching'
    },
    {
      id: 6,
      title: 'VR Experience',
      category: '3d',
      image: 'https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=800&h=600&fit=crop',
      description: 'Virtual reality immersive experience'
    },
    {
      id: 7,
      title: 'Social Media Platform',
      category: 'web',
      image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=600&fit=crop',
      description: 'Next-generation social networking platform'
    },
    {
      id: 8,
      title: 'AR Shopping App',
      category: 'mobile',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop',
      description: 'Augmented reality shopping experience'
    }
  ]

  const categories = [
    { label: 'All', value: 'all' },
    { label: 'Web', value: 'web' },
    { label: 'Mobile', value: 'mobile' },
    { label: '3D/VR', value: '3d' }
  ]

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.category === filter)

  const handleNext = () => {
    const currentIndex = filteredProjects.findIndex(p => p.id === selectedImage.id)
    const nextIndex = (currentIndex + 1) % filteredProjects.length
    setSelectedImage(filteredProjects[nextIndex])
  }

  const handlePrev = () => {
    const currentIndex = filteredProjects.findIndex(p => p.id === selectedImage.id)
    const prevIndex = (currentIndex - 1 + filteredProjects.length) % filteredProjects.length
    setSelectedImage(filteredProjects[prevIndex])
  }

  return (
    <section id="gallery" className="relative py-20 z-10">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gradient mb-4">Portfolio Gallery</h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Showcasing my latest projects and creative works
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((cat) => (
            <motion.button
              key={cat.value}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilter(cat.value)}
              className={`px-6 py-3 rounded-full font-semibold transition-all ${
                filter === cat.value
                  ? 'bg-gradient-primary text-white shadow-lg'
                  : 'glass text-gray-300 hover:text-white'
              }`}
            >
              {cat.label}
            </motion.button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        <motion.div 
          layout
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence>
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ y: -10 }}
                className="relative group cursor-pointer overflow-hidden rounded-xl glass"
                onClick={() => setSelectedImage(project)}
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                    <p className="text-sm text-gray-300">{project.description}</p>
                  </div>
                  <div className="absolute top-4 right-4">
                    <FaExpand className="text-2xl text-white" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
              onClick={() => setSelectedImage(null)}
            >
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                className="absolute top-4 right-4 text-white text-3xl z-50"
                onClick={() => setSelectedImage(null)}
              >
                <FaTimes />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.1, x: -5 }}
                whileTap={{ scale: 0.9 }}
                className="absolute left-4 text-white text-4xl z-50"
                onClick={(e) => {
                  e.stopPropagation()
                  handlePrev()
                }}
              >
                <FaChevronLeft />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.1, x: 5 }}
                whileTap={{ scale: 0.9 }}
                className="absolute right-4 text-white text-4xl z-50"
                onClick={(e) => {
                  e.stopPropagation()
                  handleNext()
                }}
              >
                <FaChevronRight />
              </motion.button>

              <motion.div
                initial={{ scale: 0.8, y: 50 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.8, y: 50 }}
                className="max-w-5xl w-full"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={selectedImage.image}
                  alt={selectedImage.title}
                  className="w-full h-auto rounded-xl shadow-2xl"
                />
                <div className="mt-6 text-center text-white">
                  <h3 className="text-3xl font-bold mb-2">{selectedImage.title}</h3>
                  <p className="text-gray-300 text-lg">{selectedImage.description}</p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}

export default Gallery
