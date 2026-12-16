import Seo from '../components/seo/Seo'
import Hero from '../sections/Hero'
import About from '../sections/About'
import AIServices from '../sections/AIServices'
import Agentic from '../sections/Agentic'
import GenAI from '../sections/GenAI'
import SovereignAI from '../sections/SovereignAI'
import Cloud from '../sections/Cloud'
import FinTech from '../sections/FinTech'
import FeaturedProjects from '../sections/FeaturedProjects'
import TechStack from '../sections/TechStack'
import Experience from '../sections/Experience'
import Process from '../sections/Process'
import ContactCTA from '../sections/ContactCTA'

export default function Home() {
  return (
    <>
      <Seo path="/" />
      <Hero />
      <About />
      <AIServices />
      <Agentic />
      <GenAI />
      <SovereignAI />
      <Cloud />
      <FinTech />
      <FeaturedProjects />
      <TechStack />
      <Experience />
      <Process />
      <ContactCTA />
    </>
  )
}
