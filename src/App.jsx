import { useState } from 'react'
import { LanguageProvider } from './context/LanguageContext'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Approach from './components/Approach'
import Activity from './components/Activity'
import About from './components/About'
import Expertise from './components/Expertise'
import Missions from './components/Missions'
import Contact from './components/Contact'
import WhatsAppFloat from './components/WhatsAppFloat'

export default function App() {
  const [activeSection, setActiveSection] = useState('home')

  const renderSection = () => {
    switch (activeSection) {
      case 'home':
        return <Hero setActiveSection={setActiveSection} />
      case 'profile':
        return <About />
      case 'approach':
        return <Approach />
      case 'activity':
        return <Activity />
      case 'expertise':
        return <Expertise />
      case 'missions':
        return <Missions />
      case 'contact':
        return <Contact />
      default:
        return <Hero setActiveSection={setActiveSection} />
    }
  }

  return (
    <LanguageProvider>
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />
      <main style={{ paddingTop: '100px', height: 'calc(100vh - 100px)', overflow: 'auto' }}>
        {renderSection()}
      </main>
      <WhatsAppFloat />
    </LanguageProvider>
  )
}
