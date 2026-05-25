"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { 
  Brain, 
  MessageSquare, 
  Target, 
  Users, 
  FolderOpen, 
  BookOpen,
  BarChart3,
  Eye,
  Activity,
  Layers
} from "lucide-react"

const features = [
  {
    icon: Brain,
    title: "AI Brand Intelligence",
    description: "Leverage advanced AI to analyze your brand positioning and uncover hidden opportunities for growth."
  },
  {
    icon: MessageSquare,
    title: "Messaging Consistency Engine",
    description: "Ensure every piece of communication aligns with your brand voice and resonates with your audience."
  },
  {
    icon: Target,
    title: "Brand Relevance Scoring",
    description: "Get real-time insights into how relevant your brand is to your target market with proprietary scoring."
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description: "Unite your team around a single source of truth for brand communication and strategy."
  },
  {
    icon: FolderOpen,
    title: "Brand Asset Management",
    description: "Centralize and organize all your brand assets with intelligent tagging and instant access."
  },
  {
    icon: BookOpen,
    title: "Storytelling Architecture",
    description: "Build compelling narratives that connect emotionally and drive meaningful engagement."
  },
  {
    icon: BarChart3,
    title: "Strategic Reporting",
    description: "Generate executive-ready reports that showcase brand performance and strategic impact."
  },
  {
    icon: Eye,
    title: "Competitor Insights",
    description: "Monitor and analyze competitor positioning to stay ahead in your market landscape."
  },
  {
    icon: Activity,
    title: "Communication Analytics",
    description: "Track and measure the effectiveness of every brand communication across all channels."
  },
  {
    icon: Layers,
    title: "Multi-brand Workspace",
    description: "Manage multiple brands from a single dashboard with isolated workspaces and shared resources."
  },
]

export function FeaturesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} id="features" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] rounded-full bg-[#ad0101]/5 blur-[200px]" />
      
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <span className="inline-block text-sm font-medium text-[#ad0101] uppercase tracking-widest mb-4">
            Powerful Features
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold gradient-text mb-6">
            Everything you need to lead
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A comprehensive suite of tools designed to transform how your brand communicates and grows.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className={`group relative glass-card rounded-xl p-6 transition-all duration-300 hover:red-glow-subtle ${
                index < 2 ? 'lg:col-span-2' : index < 4 ? 'lg:col-span-1' : 'lg:col-span-1'
              } ${index === 2 ? 'lg:col-span-1' : ''}`}
            >
              {/* Hover gradient */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#ad0101]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-[#ad0101]/10 flex items-center justify-center mb-4 group-hover:bg-[#ad0101]/20 transition-colors">
                  <feature.icon className="w-6 h-6 text-[#ad0101]" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>

              {/* Glowing border on hover */}
              <div className="absolute inset-0 rounded-xl border border-[#ad0101]/0 group-hover:border-[#ad0101]/30 transition-colors duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
