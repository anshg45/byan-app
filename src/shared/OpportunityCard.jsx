// src/shared/OpportunityCard.jsx
import React, { useState } from 'react'
import { motion } from 'framer-motion'
import storage from '../utils/storage'

export default function OpportunityCard({ op, onView=()=>{}, onSave=()=>{}, onApply=()=>{}, saved=false, isApplied=false, trustScore=92 }){
  const handleApplyClick = (e) => {
    e.stopPropagation();
    onApply(op);
  };

  return (
    <motion.article 
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="relative bg-gray-900/40 backdrop-blur-md border border-gray-700/50 rounded-2xl p-6 overflow-hidden group hover:border-cyan-500/50 hover:shadow-2xl hover:shadow-cyan-900/20 transition-all duration-300"
    >
      {/* Background Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/5 to-purple-900/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      
      {/* Highlighting Trust Score */}
      <motion.div 
        initial={{ x: 20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="absolute top-0 right-0 bg-gradient-to-bl from-green-900 to-emerald-800 text-green-100 text-xs font-bold px-4 py-1.5 rounded-bl-2xl shadow-lg border-b border-l border-green-500/30 z-10 flex items-center gap-1"
      >
        <span className="text-sm">🛡️</span> 
        <span className="tracking-wide">{op.trustScore || trustScore}% TRUSTED</span>
      </motion.div>

      <div className="flex items-start justify-between mt-2 relative z-10">
        <div>
          <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors duration-300">{op.title}</h3>
          <p className="text-gray-400 text-sm mt-1 flex items-center gap-2">
            <span className="font-medium text-gray-300">{op.company}</span>
            <span className="w-1 h-1 bg-gray-600 rounded-full"></span>
            <span className="text-gray-500">{op.location}</span>
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 my-4 text-sm relative z-10">
        <div className="bg-gray-800/60 px-3 py-1 rounded-full text-cyan-200 font-medium border border-gray-700/50 flex items-center gap-1.5">
           <span className="text-xs">💰</span> {op.stipend ? `₹${op.stipend.toLocaleString()}` : 'Unpaid'}
        </div>
        <div className="bg-gray-800/60 px-3 py-1 rounded-full text-purple-300 font-medium border border-gray-700/50 flex items-center gap-1.5">
           <span className="text-xs">💼</span> {op.type}
        </div>
        <div className="bg-gray-800/60 px-3 py-1 rounded-full text-orange-300 font-medium border border-gray-700/50 flex items-center gap-1.5">
           <span className="text-xs">📍</span> {op.mode || 'Remote'}
        </div>
      </div>

      <p className="text-gray-400 text-sm line-clamp-2 mb-6 leading-relaxed relative z-10">{op.about}</p>

      <div className="flex items-center gap-3 mt-auto relative z-10">
        <motion.button 
            whileTap={{ scale: 0.95 }}
            onClick={handleApplyClick} 
            disabled={isApplied}
            className={`flex-1 py-2.5 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 ${
                isApplied 
                ? "bg-green-500/10 text-green-400 cursor-default border border-green-500/30" 
                : "bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white shadow-lg shadow-cyan-900/30 hover:shadow-cyan-900/50 border border-cyan-500/30"
            }`}
        >
            {isApplied ? (
              <>
                <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }}>✅</motion.span> Applied
              </>
            ) : (
              <>
                <span>🚀</span> Apply Now
              </>
            )}
        </motion.button>
        
        <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={()=>onView(op)} 
            className="px-4 py-2.5 bg-gray-800/50 hover:bg-gray-700/50 text-white rounded-xl text-sm font-semibold border border-gray-700/50 backdrop-blur-sm transition-colors"
        >
            View
        </motion.button>
        
        <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={()=>onSave(op)} 
            className={`p-2.5 rounded-xl border transition-colors ${
              saved 
              ? 'bg-pink-500/10 border-pink-500/30 text-pink-400' 
              : 'bg-gray-800/50 border-gray-700/50 text-gray-400 hover:text-pink-400 hover:border-pink-500/30'
            }`}
        >
            {saved ? '♥' : '♡'}
        </motion.button>
      </div>
    </motion.article>
  )
}
