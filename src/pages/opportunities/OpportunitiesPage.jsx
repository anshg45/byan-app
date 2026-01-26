// src/pages/opportunities/OpportunitiesPage.jsx
import React, { useEffect, useMemo, useState } from 'react'
import OpportunityCard from '../../shared/OpportunityCard'
import Fuse from 'fuse.js'
import SkeletonCard from '../../shared/SkeletonCard'
import { dummyOpportunities } from './dummyData'
import ApplicationModal from '../../shared/ApplicationModal'
import storage from '../../utils/storage'
import { motion, AnimatePresence } from 'framer-motion'

const list = dummyOpportunities

export default function OpportunitiesPage({ openDetail, savedJobs=[], onToggleSave=()=>{} }){
  const [query, setQuery] = useState('')
  const [filterType, setFilterType] = useState('all')
  const [filterMode, setFilterMode] = useState('all')
  const [loading, setLoading] = useState(false)
  const [applyingJob, setApplyingJob] = useState(null)
  const [appliedJobIds, setAppliedJobIds] = useState(new Set())

  // Fuse setup
  const fuse = useMemo(() => new Fuse(list, { keys: ['title','company','about'], threshold: 0.35 }), [])

  useEffect(()=> {
    // simulate loading for UI polish
    setLoading(true)
    const t = setTimeout(()=> setLoading(false), 300)

    // Fetch user applications
    const fetchApplications = async () => {
        const token = storage.getItem("byan:token");
        if(token) {
            try {
                const res = await fetch("http://localhost:5000/profile/me", {
                    headers: { "Authorization": `Bearer ${token}` }
                });
                if(res.ok) {
                    const data = await res.json();
                    if(data.user && data.user.applications) {
                        const ids = new Set(data.user.applications.map(app => app.jobId));
                        setAppliedJobIds(ids);
                    }
                }
            } catch(e) {
                console.error("Failed to fetch applications", e);
            }
        }
    }
    fetchApplications();

    return () => clearTimeout(t)
  }, [])

  const results = useMemo(() => {
    if(!query) return list.filter(it => (filterType==='all' || it.type === filterType) && (filterMode==='all' || it.mode === filterMode))
    const r = fuse.search(query).map(x=>x.item)
    return r.filter(it => (filterType==='all' || it.type === filterType) && (filterMode==='all' || it.mode === filterMode))
  }, [query, filterType, filterMode, fuse])

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 py-8 relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-900/20 rounded-full blur-[100px] pointer-events-none -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-900/20 rounded-full blur-[100px] pointer-events-none translate-x-1/2 translate-y-1/2"></div>

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <motion.div 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between mb-8"
        >
          <div className="flex gap-3 w-full relative group">
            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-gray-400">
               🔍
            </div>
            <input 
              value={query} 
              onChange={(e)=>setQuery(e.target.value)} 
              placeholder="Search roles, company, skills..." 
              className="w-full pl-10 pr-4 py-3.5 bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all outline-none text-white placeholder-gray-500 shadow-lg" 
            />
            {query && (
              <button 
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white" 
                onClick={()=>setQuery('')}
              >
                ✕
              </button>
            )}
          </div>

          <div className="flex gap-3">
            <select value={filterType} onChange={(e)=>setFilterType(e.target.value)} className="px-4 py-3.5 bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl text-gray-300 focus:ring-2 focus:ring-cyan-500/50 outline-none cursor-pointer hover:bg-gray-800 transition-colors">
              <option value="all">All Types</option>
              <option value="Internship">Internship</option>
              <option value="Apprenticeship">Apprenticeship</option>
            </select>

            <select value={filterMode} onChange={(e)=>setFilterMode(e.target.value)} className="px-4 py-3.5 bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl text-gray-300 focus:ring-2 focus:ring-cyan-500/50 outline-none cursor-pointer hover:bg-gray-800 transition-colors">
              <option value="all">All Modes</option>
              <option value="Remote">Remote</option>
              <option value="On-site">On-site</option>
              <option value="Hybrid">Hybrid</option>
            </select>
          </div>
        </motion.div>

        <motion.h2 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-3xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500"
        >
          Explore Opportunities
        </motion.h2>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1,2,3,4].map(i => <SkeletonCard key={i} />)}
          </div>
        ) : (
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.1
                }
              }
            }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            <AnimatePresence>
              {results.map(op => (
                <motion.div
                  key={op.id}
                  variants={{
                    hidden: { y: 20, opacity: 0 },
                    visible: { y: 0, opacity: 1 }
                  }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  layout
                >
                  <OpportunityCard op={op}
                    onView={() => openDetail(op)}
                    onSave={() => onToggleSave(op)}
                    onApply={(job) => setApplyingJob(job)}
                    saved={savedJobs.includes(op.id)}
                    isApplied={appliedJobIds.has(op.id)}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      <AnimatePresence>
        {applyingJob && (
          <ApplicationModal 
            job={applyingJob} 
            isOpen={!!applyingJob} 
            onClose={() => setApplyingJob(null)}
            onSuccess={(jobId) => setAppliedJobIds(prev => new Set([...prev, jobId]))}
          />
        )}
      </AnimatePresence>
    </main>
  )
}
