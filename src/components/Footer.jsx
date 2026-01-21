import React from 'react'
import { motion } from 'framer-motion'
import { 
  FaGithub, FaLinkedin, FaTwitter, FaDribbble, 
  FaEnvelope, FaHeart, FaArrowUp 
} from 'react-icons/fa'

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const footerLinks = [
    {
      title: 'Quick Links',
      links: [
        { name: 'Home', href: '#home' },
        { name: 'About', href: '#about' },
        { name: 'Skills', href: '#skills' },
        { name: 'Services', href: '#services' }
      ]
    },
    {
      title: 'Services',
      links: [
        { name: 'Web Development', href: '#services' },
        { name: 'Mobile Apps', href: '#services' },
        { name: '3D Experiences', href: '#services' },
        { name: 'UI/UX Design', href: '#services' }
      ]
    },
    {
      title: 'Resources',
      links: [
        { name: 'Blog', href: '#' },
        { name: 'Portfolio', href: '#gallery' },
        { name: 'Case Studies', href: '#' },
        { name: 'Contact', href: '#contact' }
      ]
    }
  ]

  const socialLinks = [
    { Icon: FaGithub, href: 'https://github.com', color: '#333' },
    { Icon: FaLinkedin, href: 'https://linkedin.com', color: '#0077B5' },
    { Icon: FaTwitter, href: 'https://twitter.com', color: '#1DA1F2' },
    { Icon: FaDribbble, href: 'https://dribbble.com', color: '#EA4C89' },
    { Icon: FaEnvelope, href: 'mailto:hello@johndoe.com', color: '#D44638' }
  ]

  return (
    <footer className="relative bg-darker/50 backdrop-blur-lg border-t border-white/10 z-10">
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Section */}
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-gradient">Portfolio 3D</h3>
            <p className="text-gray-400 leading-relaxed">
              Creating innovative digital experiences that push the boundaries of web technology.
            </p>
            <div className="flex gap-4">
              {socialLinks.map(({ Icon, href, color }, index) => (
                <motion.a
                  key={index}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, y: -5, color }}
                  className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                >
                  <Icon className="text-xl" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Footer Links */}
          {footerLinks.map((section, index) => (
            <div key={index} className="space-y-4">
              <h4 className="text-xl font-bold text-white">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <motion.a
                      href={link.href}
                      whileHover={{ x: 5, color: '#8b5cf6' }}
                      className="text-gray-400 hover:text-primary transition-colors"
                    >
                      {link.name}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="glass rounded-2xl p-8 mb-12"
        >
          <div className="max-w-2xl mx-auto text-center space-y-4">
            <h3 className="text-2xl font-bold text-white">Subscribe to Newsletter</h3>
            <p className="text-gray-400">
              Get the latest updates on web development, design trends, and exclusive content.
            </p>
            <div className="flex gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 bg-gradient-primary rounded-lg text-white font-semibold"
              >
                Subscribe
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-center md:text-left">
            © 2026 Portfolio 3D. Made with{' '}
            <FaHeart className="inline text-red-500 animate-pulse" /> by Chirag Sharma
          </p>
          <div className="flex gap-6 text-gray-400 text-sm">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-primary transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <motion.button
        onClick={scrollToTop}
        whileHover={{ scale: 1.1, y: -5 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 w-14 h-14 bg-gradient-primary rounded-full flex items-center justify-center text-white shadow-lg z-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <FaArrowUp className="text-xl" />
      </motion.button>
    </footer>
  )
}

export default Footer
