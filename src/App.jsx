import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Advantages from './components/Advantages'
import Services from './components/Services'
import Process from './components/Process'
import Gallery from './components/Gallery'
import FAQ from './components/FAQ'
import Footer from './components/Footer'
import './App.css' // Keep Vite's basic layout reset if any, though we mostly use index.css

function App() {
  // Simple intersection observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1 }
    )

    document.querySelectorAll('.animate-on-scroll').forEach((el) => {
      observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Advantages />
        <Services />
        <Process />
        <Gallery />
        <FAQ />
      </main>
      <Footer />
    </>
  )
}

export default App
