"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef, useState } from "react"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"

const plans = [
  {
    name: "Starter",
    description: "Perfect for small teams getting started with brand clarity.",
    priceMonthly: 49,
    priceYearly: 39,
    features: [
      "1 Brand Workspace",
      "Basic Brand Audit",
      "Messaging Templates",
      "Up to 5 team members",
      "Email support",
      "Basic analytics"
    ],
    cta: "Start Free Trial",
    highlighted: false
  },
  {
    name: "Growth",
    description: "For growing teams ready to scale their brand influence.",
    priceMonthly: 149,
    priceYearly: 119,
    features: [
      "3 Brand Workspaces",
      "Advanced AI Audit",
      "Full Framework Access",
      "Up to 20 team members",
      "Priority support",
      "Advanced analytics",
      "Competitor insights",
      "Custom integrations"
    ],
    cta: "Start Free Trial",
    highlighted: true
  },
  {
    name: "Enterprise",
    description: "For organizations requiring complete brand transformation.",
    priceMonthly: null,
    priceYearly: null,
    features: [
      "Unlimited Workspaces",
      "Enterprise AI Suite",
      "Custom Frameworks",
      "Unlimited team members",
      "Dedicated success manager",
      "White-label options",
      "API access",
      "SSO & advanced security",
      "Custom contracts"
    ],
    cta: "Contact Sales",
    highlighted: false
  }
]

export function PricingSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [isYearly, setIsYearly] = useState(true)

  return (
    <section ref={ref} id="pricing" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-[#0a0a0a] to-background" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[600px] rounded-full bg-[#ad0101]/5 blur-[200px]" />
      
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-sm font-medium text-[#ad0101] uppercase tracking-widest mb-4">
            Pricing
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold gradient-text mb-6">
            Invest in clarity
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10">
            Choose the plan that fits your brand&apos;s ambitions. All plans include a 14-day free trial.
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center gap-4 p-1.5 rounded-full glass">
            <button
              onClick={() => setIsYearly(false)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                !isYearly ? 'bg-[#ad0101] text-white' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsYearly(true)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                isYearly ? 'bg-[#ad0101] text-white' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Yearly
              <span className="ml-2 text-xs opacity-80">Save 20%</span>
            </button>
          </div>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative ${plan.highlighted ? 'lg:-mt-4 lg:mb-4' : ''}`}
            >
              <div className={`glass-card rounded-2xl p-8 h-full transition-all duration-500 ${
                plan.highlighted ? 'red-glow border-[#ad0101]/30' : 'hover:red-glow-subtle'
              }`}>
                {/* Popular badge */}
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#ad0101] text-white text-xs font-medium">
                    Most Popular
                  </div>
                )}

                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-foreground mb-2">{plan.name}</h3>
                  <p className="text-sm text-muted-foreground">{plan.description}</p>
                </div>

                {/* Price */}
                <div className="mb-8">
                  {plan.priceMonthly ? (
                    <div className="flex items-baseline gap-1">
                      <span className="text-5xl font-bold text-foreground">
                        ${isYearly ? plan.priceYearly : plan.priceMonthly}
                      </span>
                      <span className="text-muted-foreground">/month</span>
                    </div>
                  ) : (
                    <div className="text-3xl font-bold text-foreground">Custom</div>
                  )}
                  {isYearly && plan.priceMonthly && (
                    <p className="text-sm text-muted-foreground mt-1">
                      Billed annually
                    </p>
                  )}
                </div>

                {/* Features */}
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-sm">
                      <div className="w-5 h-5 rounded-full bg-[#ad0101]/10 flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 text-[#ad0101]" />
                      </div>
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Button 
                  className={`w-full py-6 ${
                    plan.highlighted 
                      ? 'bg-[#ad0101] hover:bg-[#8a0101] text-white red-glow-subtle' 
                      : 'bg-secondary hover:bg-secondary/80 text-foreground'
                  } transition-all duration-300`}
                >
                  {plan.cta}
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
