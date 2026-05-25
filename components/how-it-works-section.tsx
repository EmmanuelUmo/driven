"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { 
  ClipboardCheck, 
  BarChart3, 
  Search, 
  Lightbulb, 
  Users, 
  Rocket
} from "lucide-react"

const steps = [
  {
    number: "01",
    icon: ClipboardCheck,
    title: "Take the Audit",
    description: "Complete our AI-powered brand assessment to establish your baseline metrics and identify areas for improvement."
  },
  {
    number: "02",
    icon: BarChart3,
    title: "Analyze Brand Relevance",
    description: "Receive detailed insights into how your brand resonates with your target audience across all touchpoints."
  },
  {
    number: "03",
    icon: Search,
    title: "Discover Messaging Gaps",
    description: "Identify inconsistencies and missed opportunities in your brand communication strategy."
  },
  {
    number: "04",
    icon: Lightbulb,
    title: "Build Strategic Clarity",
    description: "Develop a comprehensive brand framework that aligns your team and strengthens your market position."
  },
  {
    number: "05",
    icon: Users,
    title: "Align Team Communication",
    description: "Empower your team with tools and workflows to maintain brand consistency across all channels."
  },
  {
    number: "06",
    icon: Rocket,
    title: "Scale Influence",
    description: "Watch your brand impact grow as you execute with clarity, consistency, and strategic precision."
  },
]

export function HowItWorksSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-[#0a0a0a] to-background" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-[#ad0101]/5 blur-[200px]" />
      
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <span className="inline-block text-sm font-medium text-[#ad0101] uppercase tracking-widest mb-4">
            How It Works
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold gradient-text mb-6">
            From audit to influence
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A proven process that transforms brands from scattered to strategic in six powerful steps.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line */}
          <div className="absolute top-0 bottom-0 left-1/2 w-px bg-gradient-to-b from-transparent via-[#ad0101]/30 to-transparent hidden lg:block" />
          
          <div className="space-y-12 lg:space-y-0">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative lg:grid lg:grid-cols-2 lg:gap-16 items-center ${
                  index % 2 === 0 ? '' : 'lg:text-right'
                }`}
              >
                {/* Content */}
                <div className={`${index % 2 === 0 ? 'lg:pr-16' : 'lg:pl-16 lg:order-2'}`}>
                  <div className={`glass-card rounded-2xl p-8 ${index % 2 === 0 ? '' : 'lg:ml-auto'} max-w-lg group hover:red-glow-subtle transition-all duration-500`}>
                    {/* Step number */}
                    <span className="text-5xl font-bold text-[#ad0101]/20 mb-4 block">{step.number}</span>
                    
                    <div className={`flex items-center gap-4 mb-4 ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
                      <div className="w-12 h-12 rounded-xl bg-[#ad0101]/10 flex items-center justify-center group-hover:bg-[#ad0101]/20 transition-colors">
                        <step.icon className="w-6 h-6 text-[#ad0101]" />
                      </div>
                      <h3 className="text-xl font-bold text-foreground">{step.title}</h3>
                    </div>
                    
                    <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                  </div>
                </div>

                {/* Center dot for timeline (desktop) */}
                <div className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : {}}
                    transition={{ duration: 0.3, delay: index * 0.1 + 0.2 }}
                    className="w-4 h-4 rounded-full bg-[#ad0101] red-glow-subtle"
                  />
                </div>

                {/* Empty space for alternating layout */}
                <div className={`hidden lg:block ${index % 2 === 0 ? 'lg:order-2' : ''}`} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
