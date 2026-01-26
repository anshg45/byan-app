// src/shared/Nav.jsx
import React from 'react'
import { Shield, Menu, X } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Nav({ currentPage, setCurrentPage, savedCount = 0, onOpenSaved = ()=>{} }){
  const [open, setOpen] = React.useState(false)

  return (
    <motion.nav
      initial={{ y: -10, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="border-b border-gray-800 bg-black/90 backdrop-blur-sm sticky top-0 z-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">

        {/* Logo */}
        <div
          onClick={() => { setCurrentPage('home'); setOpen(false) }}
          className="flex items-center gap-3 cursor-pointer"
        >
          <Shield className="text-cyan-400" />
          <div className="font-bold text-lg">BYAN</div>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">
          <button
            onClick={() => setCurrentPage('home')}
            className={currentPage === 'home' ? 'text-cyan-400' : 'text-gray-400'}
          >
            Home
          </button>

          <button
            onClick={() => setCurrentPage('opportunities')}
            className={currentPage === 'opportunities' ? 'text-cyan-400' : 'text-gray-400'}
          >
            Opportunities
          </button>

          <button
            onClick={() => setCurrentPage('resume-builder')}
            className={currentPage === 'resume-builder' ? 'text-cyan-400' : 'text-gray-400'}
          >
            Resume Builder
          </button>

          <button
            onClick={() => setCurrentPage('ats')}
            className={currentPage === 'ats' ? 'text-cyan-400' : 'text-gray-400'}
          >
            ATS Check
          </button>

          <button
            onClick={() => setCurrentPage('dashboard')}
            className={currentPage === 'dashboard' ? 'text-cyan-400' : 'text-gray-400'}
          >
            Dashboard
          </button>
        </div>

        {/* Right corner buttons */}
        <div className="hidden md:flex items-center gap-3">

          {/* saved jobs */}
          <button
            onClick={onOpenSaved}
            className="px-3 py-1 border border-gray-700 rounded flex items-center gap-2"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
              <path d="M5 3v18l7-5 7 5V3H5z"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="text-sm">{savedCount}</span>
          </button>

          {/* LOGIN opens auth */}
          <button
            onClick={() => setCurrentPage('auth')}
            className="px-4 py-2 text-cyan-400 hover:text-cyan-300"
          >
            Login
          </button>

          {/* SIGNUP opens auth */}
          <button
            onClick={() => setCurrentPage('auth')}
            className="px-4 py-2 bg-cyan-600 hover:bg-cyan-700 rounded"
          >
            Sign Up
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button className="md:hidden" onClick={() => setOpen(o => !o)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="md:hidden px-4 pb-4 space-y-2">
          {['home', 'opportunities', 'resume-builder', 'ats', 'dashboard'].map(p => (
            <button
              key={p}
              className="block w-full text-left px-4 py-2 text-gray-300"
              onClick={() => { setCurrentPage(p); setOpen(false) }}
            >
              {p}
            </button>
          ))}

          {/* Mobile login/signup */}
          <button
            className="block w-full text-left px-4 py-2 text-cyan-400"
            onClick={() => { setCurrentPage('auth'); setOpen(false) }}
          >
            Login / Signup
          </button>
        </div>
      )}
    </motion.nav>
  )
}
