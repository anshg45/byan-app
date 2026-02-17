// src/shared/OpportunityCard.jsx
import React from 'react'
import { motion } from 'framer-motion'

export default function OpportunityCard({ op, onView=()=>{}, onSave=()=>{}, saved=false, trustScore=92 }){
  return (
    <motion.article whileHover={{ y: -4, boxShadow: '0 12px 24px rgba(0,0,0,0.6)' }} className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-lg font-semibold">{op.title}</h3>
          <p className="text-muted">{op.company} • <span className="text-gray-300">{op.location}</span></p>
        </div>

        <div className="text-right">
          <div className="font-bold">{op.stipend ? `₹${op.stipend}` : 'Unpaid'}</div>
          <div className="text-sm text-gray-400">{op.type}</div>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="badge text-xs">{trustScore}% Trust</div>
          <div className="text-sm text-gray-400">Verified</div>
        </div>

        <div className="text-sm text-gray-400">• {op.mode || 'Remote'}</div>
      </div>

      <p className="text-gray-400 mt-4 line-clamp-3">{op.about}</p>

      <div className="mt-4 flex items-center gap-3">
        <button onClick={()=>onView(op)} className="px-3 py-2 bg-red-600 rounded-md font-semibold">View</button>
        <button onClick={()=>onSave(op)} aria-pressed={saved} className="px-3 py-2 border border-gray-700 rounded-md text-gray-300">{saved? 'Saved' : 'Save'}</button>
      </div>
    </motion.article>
  )
}
