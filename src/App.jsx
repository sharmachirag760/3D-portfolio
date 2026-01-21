import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Services from './components/Services'
import Gallery from './components/Gallery'
import Map from './components/Map'
import Footer from './components/Footer'
import VideoBackground from './components/VideoBackground'

function App() {
  return (
    <div className="relative">
      <VideoBackground />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Services />
      <Gallery />
      <Map />
      <Footer />
    </div>
  )
}

export default App
