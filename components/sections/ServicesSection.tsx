'use client'

import { motion } from 'framer-motion'
import { Zap, Rocket, Shield, Cpu } from 'lucide-react'

const services = [
  {
    icon: Zap,
    title: 'AI-Driven Cost Reduction',
    description: 'Optimize operations and reduce expenses with intelligent automation and machine learning solutions.',
  },
  {
    icon: Rocket,
    title: 'Speed-to-Market',
    description: 'Launch your products faster with our agile development methodology and proven processes.',
  },
  {
    icon: Shield,
    title: 'Enterprise Quality',
    description: 'Build with security, scalability, and reliability as core principles for mission-critical applications.',
  },
  {
    icon: Cpu,
    title: 'Scalability First',
    description: 'Architecture designed to grow with your business from startup to enterprise scale.',
  },
]

export default function ServicesSection() {
  return (
    <section className="section-container bg-[#0f0f0f]">
      <div className="max-container">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">What We Do</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Comprehensive solutions tailored to transform your business operations
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={index}
                className="bg-[#1a1a1a] border border-[#333333] rounded-lg p-8 hover:border-[#0f0fff] hover:shadow-lg transition-all hover:shadow-[#0f0fff]/20 group cursor-pointer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -5 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Icon className="w-12 h-12 text-[#0f0fff] mb-4 group-hover:text-[#00ffff] transition-colors" />
                <h3 className="text-xl font-semibold text-white mb-3">{service.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{service.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
