// src/pages/opportunities/OpportunitiesPage.jsx
import React, { useEffect, useMemo, useState } from 'react'
import OpportunityCard from '../../shared/OpportunityCard'
import Fuse from 'fuse.js'
import SkeletonCard from '../../shared/SkeletonCard'

const list = [
  { id:'int-001', title:'Product Management Intern', company:'State Digital Office', location:'Bengaluru', stipend:15000, type:'Internship', about:'Work on youth outreach.' , mode:'On-site'},
  { id:'int-002', title:'Frontend Intern', company:'CampusTech', location:'Remote', stipend:10000, type:'Internship', about:'Build UI components.' , mode:'Remote'},
  { id:'appr-001', title:'Apprenticeship - Data Analytics', company:'Analytics for Bharat', location:'Hyderabad', stipend:20000, type:'Apprenticeship', about:'Work on real datasets.' , mode:'Hybrid'}
]

export default function OpportunitiesPage({ openDetail, savedJobs=[], onToggleSave=()=>{} }){
  const [query, setQuery] = useState('')
  const [filterType, setFilterType] = useState('all')
  const [filterMode, setFilterMode] = useState('all')
  const [loading, setLoading] = useState(false)

  // Fuse setup
  const fuse = useMemo(() => new Fuse(list, { keys: ['title','company','about'], threshold: 0.35 }), [])

  useEffect(()=> {
    // simulate loading for UI polish
    setLoading(true)
    const t = setTimeout(()=> setLoading(false), 300)
    return () => clearTimeout(t)
  }, [])

  const results = useMemo(() => {
    if(!query) return list.filter(it => (filterType==='all' || it.type === filterType) && (filterMode==='all' || it.mode === filterMode))
    const r = fuse.search(query).map(x=>x.item)
    return r.filter(it => (filterType==='all' || it.type === filterType) && (filterMode==='all' || it.mode === filterMode))
  }, [query, filterType, filterMode, fuse])

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between mb-6">
          <div className="flex gap-3 w-full">
            <input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Search roles, company, skills..." className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg" />
            <button className="px-4 py-3 bg-red-600 rounded-lg" onClick={()=>setQuery('')}>Clear</button>
          </div>

          <div className="flex gap-3">
            <select value={filterType} onChange={(e)=>setFilterType(e.target.value)} className="px-3 py-3 bg-gray-800 border border-gray-700 rounded-lg">
              <option value="all">All types</option>
              <option value="Internship">Internship</option>
              <option value="Apprenticeship">Apprenticeship</option>
            </select>

            <select value={filterMode} onChange={(e)=>setFilterMode(e.target.value)} className="px-3 py-3 bg-gray-800 border border-gray-700 rounded-lg">
              <option value="all">All modes</option>
              <option value="Remote">Remote</option>
              <option value="On-site">On-site</option>
              <option value="Hybrid">Hybrid</option>
            </select>
          </div>
        </div>

        <h2 className="text-2xl font-bold mb-4">Opportunities</h2>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {results.map(op => (
              <OpportunityCard key={op.id} op={op}
                onView={() => openDetail(op)}
                onSave={() => onToggleSave(op)}
                saved={savedJobs.includes(op.id)}
                trustScore={Math.floor(80 + (Math.random()*20))}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
