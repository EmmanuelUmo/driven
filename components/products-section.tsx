"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef, useState } from "react"
import { 
  Lightbulb, 
  BarChart3, 
  Target, 
  FileText, 
  Users2, 
  Workflow,
  ArrowRight,
  Sparkles,
  Layers,
  MessageSquare
} from "lucide-react"
import { Button } from "@/components/ui/button"

const products = [
  {
    id: "insight",
    name: "Driven Insight",
    tagline: "AI-powered brand audit platform",
    description: "Uncover your brand's true position with intelligent analysis that reveals messaging gaps, relevance scores, and actionable recommendations.",
    icon: Lightbulb,
    features: [
      { icon: BarChart3, label: "Brand clarity score" },
      { icon: Target, label: "Relevance analysis" },
      { icon: Sparkles, label: "AI recommendations" },
      { icon: FileText, label: "Downloadable reports" },
    ],
    gradient: "from-[#ad0101]/20 via-[#ad0101]/10 to-transparent",
  },
  {
    id: "framework",
    name: "Driven Framework",
    tagline: "Strategic brand transformation system",
    description: "Transform your brand strategy with comprehensive frameworks, positioning systems, and AI-guided worksheets that build lasting relevance.",
    icon: Layers,
    features: [
      { icon: Target, label: "Brand essence framework" },
      { icon: MessageSquare, label: "Messaging architecture" },
      { icon: Workflow, label: "Positioning systems" },
      { icon: FileText, label: "Templates & playbooks" },
    ],
    gradient: "from-[#ad0101]/15 via-[#ad0101]/5 to-transparent",
  },
  {
    id: "os",
    name: "Driven OS",
    tagline: "Brand communication CRM",
    description: "Centralize your brand communication with a powerful operating system that ensures consistency, collaboration, and scalable influence.",
    icon: Workflow,
    features: [
      { icon: MessageSquare, label: "Campaign messaging" },
      { icon: Layers, label: "Brand assets" },
      { icon: Users2, label: "Team collaboration" },
      { icon: Workflow, label: "Communication workflows" },
    ],
    gradient: "from-[#ad0101]/10 via-[#ad0101]/5 to-transparent",
  },
]

export function ProductsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [hoveredProduct, setHoveredProduct] = useState<string | null>(null)

  return (
    <section ref={ref} id="products" className="relative py-32 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute top-1/2 left-0 w-[600px] h-[600px] -translate-y-1/2 -translate-x-1/2 rounded-full bg-[#ad0101]/5 blur-[150px]" />
      
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <span className="inline-block text-sm font-medium text-[#ad0101] uppercase tracking-widest mb-4">
            Product Ecosystem
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold gradient-text mb-6">
            One ecosystem. Infinite clarity.
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Three powerful products working together to transform how your brand communicates, connects, and grows.
          </p>
        </motion.div>

        {/* Product Cards */}
        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              onMouseEnter={() => setHoveredProduct(product.id)}
              onMouseLeave={() => setHoveredProduct(null)}
              className="group relative"
            >
              <div className={`relative glass-card rounded-2xl p-8 h-full transition-all duration-500 ${
                hoveredProduct === product.id ? 'red-glow-subtle scale-[1.02]' : ''
              }`}>
                {/* Gradient overlay */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${product.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                
                <div className="relative z-10">
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-xl bg-[#ad0101]/10 flex items-center justify-center mb-6 group-hover:bg-[#ad0101]/20 transition-colors">
                    <product.icon className="w-7 h-7 text-[#ad0101]" />
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold text-foreground mb-2">{product.name}</h3>
                  <p className="text-sm text-[#ad0101] font-medium mb-4">{product.tagline}</p>
                  <p className="text-muted-foreground leading-relaxed mb-8">{product.description}</p>

                  {/* Features */}
                  <div className="space-y-3 mb-8">
                    {product.features.map((feature, i) => (
                      <motion.div
                        key={feature.label}
                        initial={{ opacity: 0, x: -10 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.4, delay: 0.3 + index * 0.1 + i * 0.05 }}
                        className="flex items-center gap-3 text-sm"
                      >
                        <feature.icon className="w-4 h-4 text-muted-foreground" />
                        <span className="text-muted-foreground">{feature.label}</span>
                      </motion.div>
                    ))}
                  </div>

                  {/* CTA */}
                  <Button 
                    variant="ghost" 
                    className="p-0 h-auto text-[#ad0101] hover:text-[#ff4444] hover:bg-transparent group/btn"
                  >
                    Learn more
                    <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
