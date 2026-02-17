import React from 'react'
import { motion } from 'framer-motion'

export default function DashboardPage(){
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 py-12">
      <div className="max-w-5xl mx-auto px-4">
        <motion.h1 initial={{opacity:0}} animate={{opacity:1}} className="text-3xl font-bold mb-6">Dashboard (demo)</motion.h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl">Saved Opportunities<br/><span className="text-gray-400">0 saved</span></div>
          <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl">Applications<br/><span className="text-gray-400">0 active</span></div>
          <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl">Profile Strength<br/><span className="text-gray-400">60%</span></div>
        </div>
      </div>
    </main>
  )
}
