"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useEffect, useRef, useState } from "react"
import { ArrowRight, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"

/** Deterministic 0–1 value so SSR and client hydration match */
function seededRandom(seed: number): number {
  const x = Math.sin(seed * 12.9898) * 43758.5453
  return x - Math.floor(x)
}

const particles = Array.from({ length: 20 }, (_, i) => ({
  x: Math.round(seededRandom(i * 3 + 1) * 10000) / 100,
  y: Math.round(seededRandom(i * 3 + 2) * 10000) / 100,
  left: Math.round(seededRandom(i * 5 + 1) * 10000) / 100,
  top: Math.round((60 + seededRandom(i * 5 + 2) * 40) * 100) / 100,
  duration: Math.round((8 + seededRandom(i * 7 + 3) * 4) * 100) / 100,
  delay: Math.round(seededRandom(i * 7 + 4) * 5 * 100) / 100,
}))

function FloatingParticles() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((particle, i) => (
        <motion.div
          key={i}
          initial={{
            x: `${particle.x}%`,
            y: `${particle.y}%`,
            opacity: 0,
          }}
          animate={{
            y: [null, "-20%"],
            opacity: [0, 0.5, 0],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
            ease: "linear",
          }}
          className="absolute w-1 h-1 rounded-full bg-[#ad0101]"
          style={{
            left: `${particle.left}%`,
            top: `${particle.top}%`,
          }}
        />
      ))}
    </div>
  )
}

export function FinalCtaSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="relative py-32 lg:py-40 overflow-hidden">
      {/* Massive ambient glow */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[800px] rounded-full bg-[#ad0101]/15 blur-[200px] animate-pulse-glow" />
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-[#ad0101]/10 blur-[150px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] rounded-full bg-[#ad0101]/8 blur-[120px]" />
      </div>

      {/* Grid background */}
      <div className="absolute inset-0 grid-bg opacity-30" />

      <FloatingParticles />

      <div className="relative max-w-5xl mx-auto px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          {/* Headline */}
          <h2 className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-8">
            <span className="gradient-text">Build a Brand the</span>
            <br />
            <span className="gradient-text-red">World Understands.</span>
          </h2>

          {/* Subtext */}
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed">
            Driven helps modern businesses create clarity, relevance, and influence through intelligent brand communication systems.
          </p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button 
              size="lg"
              className="bg-[#ad0101] hover:bg-[#8a0101] text-white text-lg px-10 py-7 red-glow transition-all duration-300 hover:scale-105 group"
            >
              Start Free Audit
              <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="text-lg px-10 py-7 border-border/50 hover:bg-secondary/50 transition-all duration-300 group"
            >
              <Calendar className="mr-2 w-5 h-5" />
              Book a Strategy Call
            </Button>
          </motion.div>

          {/* Trust indicator */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-sm text-muted-foreground mt-10"
          >
            Join 500+ teams already using Driven · No credit card required
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}
