import Navbar from './layouts/Navbar'
import Footer from './layouts/Footer'
import HeroSection from './features/portfolio/HeroSection'
import AboutSection from './features/portfolio/AboutSection'
import HowIWorkSection from './features/portfolio/HowIWorkSection'
import ProjectsSection from './features/portfolio/ProjectsSection'
import TechnicalWritingSection from './features/portfolio/TechnicalWritingSection'
import ExperienceSection from './features/portfolio/ExperienceSection'
import SkillsSection from './features/portfolio/SkillsSection'
import CodingProfilesSection from './features/portfolio/CodingProfilesSection'
import CertificationsSection from './features/portfolio/CertificationsSection'
import EducationSection from './features/portfolio/EducationSection'
import ContactSection from './features/portfolio/ContactSection'

export default function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <HeroSection />
        <AboutSection />
        <HowIWorkSection />
        <ProjectsSection />
        <TechnicalWritingSection />
        <ExperienceSection />
        <SkillsSection />
        <CodingProfilesSection />
        <CertificationsSection />
        <EducationSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
