'use client'

import { motion } from 'framer-motion'

const partners = [
  'Amazon Web Services',
  'Google Cloud',
  'Microsoft Azure',
  'Salesforce',
  'Shopify',
  'Stripe',
  'MongoDB',
  'Vercel',
]

export default function PartnersSection() {
  return (
    <section className="section-container bg-[#0a0a0a]">
      <div className="max-container">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Enterprise Partners</h2>
          <p className="text-gray-400">Trusted by industry-leading platforms</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {partners.map((partner, index) => (
            <motion.div
              key={index}
              className="bg-[#1a1a1a] border border-[#333333] rounded-lg p-6 flex items-center justify-center text-center hover:border-[#0f0fff] transition-colors"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <p className="text-white font-medium text-sm">{partner}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
