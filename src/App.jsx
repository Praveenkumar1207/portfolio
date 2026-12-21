import Navbar from './layouts/Navbar'
import Footer from './layouts/Footer'
import ScrollReveal from './components/common/ScrollReveal'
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
        <ScrollReveal direction="left">
          <AboutSection />
        </ScrollReveal>
        <ScrollReveal direction="right">
          <HowIWorkSection />
        </ScrollReveal>
        <ScrollReveal direction="left">
          <ProjectsSection />
        </ScrollReveal>
        <ScrollReveal direction="right">
          <TechnicalWritingSection />
        </ScrollReveal>
        <ScrollReveal direction="left">
          <ExperienceSection />
        </ScrollReveal>
        <ScrollReveal direction="right">
          <SkillsSection />
        </ScrollReveal>
        <ScrollReveal direction="left">
          <CodingProfilesSection />
        </ScrollReveal>
        <ScrollReveal direction="right">
          <CertificationsSection />
        </ScrollReveal>
        <ScrollReveal direction="left">
          <EducationSection />
        </ScrollReveal>
        <ScrollReveal direction="right">
          <ContactSection />
        </ScrollReveal>
      </main>
      <Footer />
    </>
  )
}
