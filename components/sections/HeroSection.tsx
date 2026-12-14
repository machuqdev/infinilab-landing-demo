'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function HeroSection() {
  return (
    <section className="pt-40 pb-20 px-6 bg-[#0f0f0f] overflow-hidden">
      <div className="max-container">
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            AI-Powered Software
            <br />
            <span className="gradient-text">Engineering Excellence</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto mb-12 leading-relaxed">
            Transform your business with cutting-edge AI solutions, blockchain technology, and enterprise software development. We build the future.
          </p>

          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Link href="/contact" className="btn-primary flex items-center justify-center gap-2 hover:scale-105 transition-transform">
              Start Your Project <ArrowRight size={18} />
            </Link>
            <Link href="/case-studies" className="btn-secondary flex items-center justify-center gap-2 hover:scale-105 transition-transform">
              View Our Work
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div 
            className="grid grid-cols-3 gap-8 md:gap-12 mt-20 pt-12 border-t border-[#333333]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div>
              <div className="text-3xl md:text-4xl font-bold text-[#0f0fff] mb-2">500+</div>
              <p className="text-gray-400">Projects Delivered</p>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-[#0f0fff] mb-2">150+</div>
              <p className="text-gray-400">Team Members</p>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-[#0f0fff] mb-2">10+</div>
              <p className="text-gray-400">Years Experience</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
