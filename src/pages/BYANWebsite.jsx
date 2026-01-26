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
import storage from '../utils/storage';

const pageVariants = {
  initial: { opacity: 0, y: 6 },
  enter: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -6 }
}

export default function BYANWebsite(){

  const [currentPage, setCurrentPage] = useState(() => {
    return storage.getItem('byan:page') || 'home'
  })

  const [savedJobs, setSavedJobs] = useState(() => {
    try { return JSON.parse(storage.getItem('byan:savedJobs') || '[]') }
    catch { return [] }
  })

  const [drawerOpen, setDrawerOpen] = useState(false)

  useEffect(()=>{
    storage.setItem('byan:page', currentPage)
  }, [currentPage])

  useEffect(()=>{
    storage.setItem('byan:savedJobs', JSON.stringify(savedJobs))
  }, [savedJobs])

  const toggleSave = (op) => {
    const id = typeof op === 'string' ? op : op.id
    setSavedJobs(prev => prev.includes(id) ? prev.filter(x=>x!==id) : [...prev, id])
  }

  const openDetailFromList = (op) => {
    storage.setItem('byan:lastOpen', op.id)
    storage.setItem('byan:selected', JSON.stringify(op))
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
    <div className="min-h-screen bg-black text-white">

      <Nav
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        savedCount={savedJobs.length}
        onOpenSaved={() => setDrawerOpen(true)}
      />

      <motion.div
        key={currentPage}
        initial="initial"
        animate="enter"
        exit="exit"
        variants={pageVariants}
        transition={{ duration: 0.22 }}
      >
        {render()}
      </motion.div>

      <SavedDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        savedJobIds={savedJobs}
        onToggleSave={toggleSave}
      />

    </div>
  )
}
