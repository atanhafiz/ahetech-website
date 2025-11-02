'use client'

import Link from 'next/link'
import { useState } from 'react'
import { motion } from 'framer-motion'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 bg-white shadow-lg"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <span className="text-2xl md:text-3xl font-bold text-navy">
              {/* 🔧 Replace below with your real company logo */}
              AHE <span className="text-primary">Technology</span>
            </span>
          </Link>

          {/* Desktop Menu */}
          <nav aria-label="Main navigation" className="hidden md:flex space-x-8">
            <Link href="/" className="text-navy hover:text-primary transition-colors font-medium">
              Home
            </Link>
            <Link href="/about" className="text-navy hover:text-primary transition-colors font-medium">
              About
            </Link>
            <Link href="/services" className="text-navy hover:text-primary transition-colors font-medium">
              Services
            </Link>
            <Link href="/projects" className="text-navy hover:text-primary transition-colors font-medium">
              Projects
            </Link>
            <Link href="/contact" className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-opacity-90 transition-all font-medium">
              Contact
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-navy focus:outline-none"
            aria-label="Toggle menu"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-3">
            <Link href="/" className="block text-navy hover:text-primary transition-colors font-medium py-2">
              Home
            </Link>
            <Link href="/about" className="block text-navy hover:text-primary transition-colors font-medium py-2">
              About
            </Link>
            <Link href="/services" className="block text-navy hover:text-primary transition-colors font-medium py-2">
              Services
            </Link>
            <Link href="/projects" className="block text-navy hover:text-primary transition-colors font-medium py-2">
              Projects
            </Link>
            <Link href="/contact" className="block bg-primary text-white px-6 py-2 rounded-lg hover:bg-opacity-90 transition-all font-medium text-center">
              Contact
            </Link>
          </div>
        )}
      </div>
    </motion.nav>
  )
}
