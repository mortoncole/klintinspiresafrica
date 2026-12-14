import { Helmet } from 'react-helmet-async'
import SEO from '../components/SEO'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Stats from '../components/Stats'
import Projects from '../components/Projects'
import Purpose from '../components/Purpose'
import ImpactStory from '../components/ImpactStory'
import Footer from '../components/Footer'
import StreetmasSpotlight from '../components/streetmas/StreetmasSpotlight'
import { STREETMAS } from '../components/streetmas/streetmasConfig'

const streetmasEvent = {
  "@context": "https://schema.org",
  "@type": "Event",
  "name": "Streetmas 3.0 Outreach",
  "description": "Klint Inspires Africa's Christmas outreach feeding 500 street-connected children with food, encouragement and Christmas cheer.",
  "startDate": "2026-12-26",
  "endDate": "2026-12-27",
  "eventStatus": "https://schema.org/EventScheduled",
  "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
  "image": `https://klintinspiresafrica.com${STREETMAS.flyer}`,
  "location": STREETMAS.stops.map((s) => ({
    "@type": "Place",
    "name": s.city,
    "address": { "@type": "PostalAddress", "addressLocality": s.city, "addressCountry": "GH" },
  })),
  "organizer": { "@type": "NGO", "name": "Klint Inspires Africa", "url": "https://klintinspiresafrica.com" },
}

export default function Home() {
  return (
    <div className="min-h-screen">
      <SEO
        description="Klint Inspires Africa is a foundation empowering youth and communities through education, health, and street outreach programs across Ghana."
        path="/"
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "NGO",
          "name": "Klint Inspires Africa",
          "url": "https://klintinspiresafrica.com",
          "logo": "https://klintinspiresafrica.com/logo.png",
          "description": "A foundation empowering youth and communities through education, health, and outreach programs across Ghana.",
          "foundingDate": "2023",
          "areaServed": "Ghana",
          "sameAs": [
            "https://www.tiktok.com/@clinton_klint"
          ],
          "contactPoint": {
            "@type": "ContactPoint",
            "contactType": "general",
            "email": "morrisnafeehi@gmail.com"
          }
        })}</script>
        <script type="application/ld+json">{JSON.stringify(streetmasEvent)}</script>
      </Helmet>
      <Navbar />
      <Hero />
      <StreetmasSpotlight />
      <Stats />
      <Projects />
      <Purpose />
      <ImpactStory />
      <Footer />
    </div>
  )
}
