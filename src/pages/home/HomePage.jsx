// src/pages/home/HomePage.jsx
import React from 'react'
import OpportunityCard from '../../shared/OpportunityCard'
import { motion } from 'framer-motion'

const sample = [
  { id:'int-001', title:'Product Management Intern', company:'State Digital Office', location:'Bengaluru', stipend:15000, type:'Internship', about:'Work on youth outreach.' },
  { id:'int-002', title:'Frontend Intern', company:'CampusTech', location:'Remote', stipend:10000, type:'Internship', about:'Build UI components.' }
]

export default function HomePage({ openPage }){
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
      <motion.section initial={{opacity:0, y:8}} animate={{opacity:1, y:0}} transition={{duration:0.5}} className="py-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-extrabold mb-4 gradient-text">Verified internships & apprenticeships for India’s youth</h1>
          <p className="text-muted mb-6">No scams. Only verified opportunities, ATS help, and career roadmaps — made for students and freshers.</p>

          <div className="flex items-center justify-center gap-3">
            <button onClick={() => openPage('opportunities')} className="px-6 py-3 bg-cyan-600 rounded-lg font-semibold">Explore Opportunities</button>
            <button onClick={() => openPage('resume-builder')} className="px-6 py-3 border border-gray-700 rounded-lg">Build Resume</button>
          </div>
        </div>
      </motion.section>

      <div className="max-w-6xl mx-auto px-4 py-6">
        <h2 className="text-2xl font-bold mb-4">Featured opportunities</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {sample.map(op => <OpportunityCard key={op.id} op={op} onView={()=>openPage('opportunities')} onSave={()=>{}} saved={false} />)}
        </div>
      </div>
    </main>
  )
}
