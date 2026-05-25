"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Quote } from "lucide-react"

const testimonials = [
  {
    quote: "Driven transformed how we think about brand communication. Our messaging clarity improved by 40% in just two months.",
    name: "Sarah Chen",
    title: "CEO, TechFlow",
    company: "Series B Startup"
  },
  {
    quote: "The AI-powered insights are remarkable. We discovered messaging gaps we didn't know existed and fixed them instantly.",
    name: "Michael Torres",
    title: "VP Marketing",
    company: "Fortune 500"
  },
  {
    quote: "Finally, a platform that treats brand communication as a strategic asset. Our team alignment has never been better.",
    name: "Emily Johnson",
    title: "Brand Director",
    company: "Global Agency"
  },
  {
    quote: "The ROI was immediate. Within weeks, our brand relevance score jumped 35 points. Essential for any growth-focused company.",
    name: "David Park",
    title: "Founder & CEO",
    company: "D2C Brand"
  },
]

export function TestimonialsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-bg opacity-20" />
      
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <span className="inline-block text-sm font-medium text-[#ad0101] uppercase tracking-widest mb-4">
            Testimonials
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold gradient-text mb-6">
            Loved by brand leaders
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See how innovative companies are transforming their brand communication with Driven.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="glass-card rounded-2xl p-8 h-full transition-all duration-500 hover:red-glow-subtle">
                {/* Quote icon */}
                <div className="w-10 h-10 rounded-xl bg-[#ad0101]/10 flex items-center justify-center mb-6">
                  <Quote className="w-5 h-5 text-[#ad0101]" />
                </div>

                {/* Quote text */}
                <p className="text-lg text-foreground leading-relaxed mb-8">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#ad0101] to-[#ff6666] flex items-center justify-center text-white font-semibold">
                    {testimonial.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.title} · {testimonial.company}</p>
                  </div>
                </div>

                {/* Decorative gradient */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#ad0101]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
