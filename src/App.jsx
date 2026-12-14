import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Projects from './pages/Projects'
import Gallery from './pages/Gallery'
import AYLSGallery from './pages/AYLSGallery'
import Contact from './pages/Contact'
import GetInvolved from './pages/GetInvolved'
import PrivacyPolicy from './pages/PrivacyPolicy'
import TermsOfService from './pages/TermsOfService'
import CookieConsent from './components/CookieConsent'
import StreetmasFloatingBar from './components/streetmas/StreetmasFloatingBar'
import ScrollToHash from './components/streetmas/ScrollToHash'

export default function App() {
  return (
    <BrowserRouter>
      <CookieConsent />
      <StreetmasFloatingBar />
      <ScrollToHash />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/gallery/ayls" element={<AYLSGallery />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/get-involved" element={<GetInvolved />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<TermsOfService />} />
      </Routes>
    </BrowserRouter>
  )
}
