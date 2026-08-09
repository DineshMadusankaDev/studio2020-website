// Studio 2020 Architects — Root Application Component
import RevealSection from './components/ui/RevealSection'
import ScrollProgressBar from './components/ui/ScrollProgressBar'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Services from './components/sections/Services'
import StudioExperience from './components/sections/StudioExperience'
import ImageSlider from './components/sections/ImageSlider'
import VideoSlider from './components/sections/VideoSlider'
import Testimonial from './components/sections/Testimonial'
import ContactForm from './components/sections/ContactForm'

import IntroLoader from './components/experience/IntroLoader'

function App() {
  return (
    <>
      <IntroLoader />
      {/* Header is fixed/sticky — always visible, no reveal needed */}
      <Header />

      <main id="main-content">
        {/* Hero — above the fold, reveal immediately at low threshold */}
        <RevealSection threshold={0.01} rootMargin="0px">
          <Hero />
        </RevealSection>

        {/* About — fade up */}
        <RevealSection>
          <About />
        </RevealSection>

        {/* Services — fade up with slightly deeper trigger */}
        <RevealSection rootMargin="0px 0px -40px 0px">
          <Services />
        </RevealSection>

        {/* Studio Experience — fade up */}
        <RevealSection>
          <StudioExperience />
        </RevealSection>

        {/* Image Slider — fade up */}
        <RevealSection rootMargin="0px 0px -40px 0px">
          <ImageSlider />
        </RevealSection>

        {/* Video Slider — placeholder stub, renders null until built */}
        <RevealSection>
          <VideoSlider />
        </RevealSection>

        {/* Testimonial — fade up */}
        <RevealSection>
          <Testimonial />
        </RevealSection>

        {/* Contact Form — fade up */}
        <RevealSection rootMargin="0px 0px -20px 0px">
          <ContactForm />
        </RevealSection>
      </main>

      {/* Footer — always visible, no reveal needed */}
      <Footer />

      {/* Scroll progress bar — fixed at viewport bottom, gold fill */}
      <ScrollProgressBar />
    </>
  )
}

export default App
