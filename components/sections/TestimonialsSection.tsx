'use client'

import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

const testimonials = [
  {
    name: 'John Chen',
    role: 'CEO, Tech Innovators',
    content: 'Infinilab transformed our entire digital infrastructure. Their AI-driven approach reduced our operational costs by 40% within the first year.',
    rating: 5,
  },
  {
    name: 'Sarah Williams',
    role: 'Product Director, Global Retail',
    content: 'The team\'s expertise in blockchain was instrumental in launching our Web3 platform. Exceptional attention to detail and customer focus.',
    rating: 5,
  },
  {
    name: 'Michael Rodriguez',
    role: 'Founder, FinTech Startup',
    content: 'From concept to launch in 3 months. Their agile methodology and technical excellence exceeded all expectations.',
    rating: 5,
  },
  {
    name: 'Emma Thompson',
    role: 'CTO, Enterprise Solutions',
    content: 'Working with Infinilab was a game-changer. They understand enterprise requirements and deliver production-ready solutions.',
    rating: 5,
  },
]

export default function TestimonialsSection() {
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
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Client Success Stories</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Trusted by leading organizations worldwide
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              className="bg-[#1a1a1a] border border-[#333333] rounded-lg p-8 hover:border-[#0f0fff] hover:shadow-lg hover:shadow-[#0f0fff]/20 transition-all"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -5 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="flex gap-1 mb-4">
                {Array(testimonial.rating).fill(0).map((_, i) => (
                  <Star key={i} size={16} className="fill-[#0f0fff] text-[#0f0fff]" />
                ))}
              </div>
              
              <p className="text-gray-400 mb-6 leading-relaxed italic">
                {`"${testimonial.content}"`}
              </p>
              
              <div>
                <p className="text-white font-semibold">{testimonial.name}</p>
                <p className="text-gray-500 text-sm">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
