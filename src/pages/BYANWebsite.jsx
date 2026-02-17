import React, { useEffect, useState } from 'react'
import Nav from '../shared/Nav'
import HomePage from './home/HomePage'
import OpportunitiesPage from './opportunities/OpportunitiesPage'
import ResumeBuilderPage from './resume/ResumeBuilderPage'
import DashboardPage from './dashboard/DashboardPage'
import ContactPage from './ContactPage'
import HowItWorksPage from './HowItWorksPage'
import AboutPage from './AboutPage'
import FAQPage from './FAQPage'
import TermsPage from './TermsPage'
import PrivacyPage from './PrivacyPage'
import SavedDrawer from '../shared/SavedDrawer'
import { motion } from 'framer-motion'
import ATSPage from "./ats/ATSPage";
import AuthPage from "./auth/AuthPage";

const pageVariants = {
  initial: { opacity: 0, y: 6 },
  enter: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -6 }
}

export default function BYANWebsite({ initialPage = 'home' }){

  const [currentPage, setCurrentPage] = useState(() => {
    try {
      return localStorage.getItem('byan:page') || initialPage
    } catch {
      return initialPage
    }
  })

  const [savedJobs, setSavedJobs] = useState(() => {
    try { return JSON.parse(localStorage.getItem('byan:savedJobs') || '[]') }
    catch { return [] }
  })

  const [drawerOpen, setDrawerOpen] = useState(false)

  useEffect(()=>{
    try{ localStorage.setItem('byan:page', currentPage) }catch{}
  }, [currentPage])

  useEffect(()=>{
    try{ localStorage.setItem('byan:savedJobs', JSON.stringify(savedJobs)) }catch{}
  }, [savedJobs])

  const toggleSave = (op) => {
    const id = typeof op === 'string' ? op : op.id
    setSavedJobs(prev => prev.includes(id) ? prev.filter(x=>x!==id) : [...prev, id])
  }

  const openDetailFromList = (op) => {
    localStorage.setItem('byan:lastOpen', op.id)
    localStorage.setItem('byan:selected', JSON.stringify(op))
    setCurrentPage('detail')
  }

  const render = () => {
    switch(currentPage){

      case 'home': return <HomePage openPage={setCurrentPage} />
      case 'opportunities': return <OpportunitiesPage openDetail={openDetailFromList} savedJobs={savedJobs} onToggleSave={toggleSave} />
      case 'resume-builder': return <ResumeBuilderPage />
      case 'ats': return <ATSPage />
      case 'dashboard': return <DashboardPage />
      case 'contact': return <ContactPage />
      case 'how-it-works': return <HowItWorksPage />
      case 'about': return <AboutPage />
      case 'faq': return <FAQPage />
      case 'terms': return <TermsPage />
      case 'privacy': return <PrivacyPage />

      // NEW AUTH PAGE
      case 'auth': return <AuthPage openPage={setCurrentPage} />

      default: return <HomePage openPage={setCurrentPage} />
    }
  }

  return (
    <div className="min-h-screen text-white bg-black">

      <Nav
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        savedCount={savedJobs.length}
        onOpenSaved={() => setDrawerOpen(true)}
      />

      <div className="max-w-7xl mx-auto px-3 pb-8">
        <motion.div
          key={currentPage}
          initial="initial"
          animate="enter"
          exit="exit"
          variants={pageVariants}
          transition={{ duration: 0.3, ease: 'easeOut' }}
        >
          {render()}
        </motion.div>
      </div>

      <SavedDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        savedJobIds={savedJobs}
        onToggleSave={toggleSave}
      />

    </div>
  )
}
