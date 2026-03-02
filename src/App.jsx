import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './Components/Navbar/Navbar'
import Hero from './Components/Hero/Hero'
import Banner from './Components/Banner/Banner'
import Services from './Components/Services/Services'
import Core from './Components/Core/Core'
import ContactUs from './Components/ContactUs/ContactUs'
import Footer from './Components/Footer/Footer'

// Import your new page components (Create these files in a Pages folder)
import ContactPage from './Pages/Contact/Contact'
import CareersPage from './Pages/Careers/Careers'

const App = () => {
  return (
    <Router>
      <div>
        <Navbar />
        <Routes>
          {/* Main Landing Page Route */}
          <Route path="/" element={
            <>
              <Hero />
              <Banner />
              <Services />
              <Core />
              <ContactUs />
            </>
          } />

          {/* New Independent Pages */}
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/careers" element={<CareersPage />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  )
}

export default App