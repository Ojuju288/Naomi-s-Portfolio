import React from 'react'
import Navbar        from './components/Navbar.jsx'
import Hero          from './components/Hero.jsx'
import PlayerStats   from './components/PlayerStats.jsx'
import SkillTree     from './components/SkillTree.jsx'
import QuestLog      from './components/QuestLog.jsx'
import Projects      from './components/Projects.jsx'
import LoreKnowledge from './components/LoreKnowledge.jsx'
import Contact       from './components/Contact.jsx'
import Footer        from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <PlayerStats />
        <SkillTree />
        <QuestLog />
        <Projects />
        <LoreKnowledge />
        <Contact />
      </main>
      <Footer />
    </>
  )
}