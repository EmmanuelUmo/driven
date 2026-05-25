"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { CountUp } from "@/components/count-up"

const metrics = [
  { end: 10, label: "Brand Audits", format: (n: number) => `${n}k+` },
  { end: 92, label: "Messaging Clarity Increase", percentSuffix: true },
  { end: 500, label: "Teams Using Driven", format: (n: number) => `${n}+` },
  { end: 40, label: "Industries Served", format: (n: number) => `${n}+` },
] as const

const logos = [
  "Acme Corp", "Globex", "Soylent", "Initech", "Umbrella", "Massive Dynamic"
]

export function TrustSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="relative py-24 overflow-hidden">
      {/* Subtle gradient line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="glass-card rounded-2xl p-8 lg:p-12 mb-16"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {metrics.map((metric, index) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="flex items-baseline justify-center gap-1">
                  {"percentSuffix" in metric ? (
                    <>
                      <CountUp
                        end={metric.end}
                        active={isInView}
                        duration={2000}
                        delay={index * 100}
                        className="text-4xl lg:text-5xl font-bold gradient-text-red"
                      />
                      <span className="text-2xl lg:text-3xl font-bold text-[#ad0101]">
                        %
                      </span>
                    </>
                  ) : (
                    <CountUp
                      end={metric.end}
                      active={isInView}
                      duration={2000}
                      delay={index * 100}
                      format={metric.format}
                      className="text-4xl lg:text-5xl font-bold gradient-text-red"
                    />
                  )}
                </div>
                <p className="text-sm text-muted-foreground mt-2">{metric.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Trust Logos */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          <p className="text-sm text-muted-foreground uppercase tracking-widest mb-8 text-center">
            Trusted by innovative teams worldwide
          </p>

          <div className="overflow-hidden">
            <style>{`
              @keyframes logo-marquee {
                from { transform: translate3d(0, 0, 0); }
                to { transform: translate3d(-50%, 0, 0); }
              }
            `}</style>
            <div
              className="flex w-max gap-8 lg:gap-16 will-change-transform"
              style={{ animation: "logo-marquee 30s linear infinite" }}
            >
              {[...logos, ...logos].map((logo, index) => (
                <motion.div
                  key={`${logo}-${index}`}
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 0.5 } : {}}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3, delay: 0.5 + (index % logos.length) * 0.1 }}
                  className="shrink-0 text-xl lg:text-2xl font-semibold text-foreground/50 hover:text-foreground transition-colors cursor-default whitespace-nowrap"
                >
                  {logo}
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom gradient line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
    </section>
  )
}
