"use client"

import { motion } from "framer-motion"
import { ArrowRight, Sparkles, TrendingUp, Users, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated Grid Background */}
      <div className="absolute inset-0 grid-bg opacity-50" />
      
      {/* Ambient Red Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-[#ad0101]/10 blur-[150px] animate-pulse-glow" />
      <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-[#ad0101]/5 blur-[100px] animate-pulse-glow" style={{ animationDelay: '1s' }} />
      
      {/* Floating Gradient Orbs */}
      <div className="absolute top-20 left-[10%] w-32 h-32 rounded-full bg-gradient-to-br from-[#ad0101]/20 to-transparent blur-2xl animate-float" />
      <div className="absolute bottom-40 right-[15%] w-48 h-48 rounded-full bg-gradient-to-br from-[#ad0101]/15 to-transparent blur-3xl animate-float-delayed" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Column - Text Content */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-[#ad0101]/20 mb-8"
            >
              <Sparkles className="w-4 h-4 text-[#ad0101]" />
              <span className="text-sm text-muted-foreground">Brand Communication OS</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6"
            >
              <span className="gradient-text">Making</span>
              <br />
              <span className="gradient-text-red">Relevance</span>
              <br />
              <span className="gradient-text">Common.</span>
            </motion.h1>

            {/* Subtext */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-lg sm:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-10 leading-relaxed"
            >
              Driven helps brands communicate their essence unlocking influence, growth, and profitability.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <Button 
                size="lg"
                className="bg-[#ad0101] hover:bg-[#8a0101] text-white text-base px-8 py-6 red-glow transition-all duration-300 hover:scale-105 group"
              >
                Start Free Audit
                <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="text-base px-8 py-6 border-border hover:bg-secondary/50 transition-all duration-300"
              >
                Explore Driven OS
              </Button>
            </motion.div>
          </div>

          {/* Right Column - Floating Dashboard Cards */}
          <div className="relative h-[500px] lg:h-[600px]">
            {/* Main Dashboard Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[380px] glass-card rounded-2xl p-6 animate-float"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#ad0101]/20 flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-[#ad0101]" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">Brand Score</p>
                    <p className="text-xs text-muted-foreground">Real-time analysis</p>
                  </div>
                </div>
                <span className="text-2xl font-bold text-[#ad0101]">94</span>
              </div>
              
              {/* Progress bars */}
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-muted-foreground">Messaging Clarity</span>
                    <span className="text-foreground">92%</span>
                  </div>
                  <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: "92%" }}
                      transition={{ duration: 1.5, delay: 0.8 }}
                      className="h-full bg-gradient-to-r from-[#ad0101] to-[#ff4444] rounded-full"
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-muted-foreground">Brand Relevance</span>
                    <span className="text-foreground">88%</span>
                  </div>
                  <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: "88%" }}
                      transition={{ duration: 1.5, delay: 1 }}
                      className="h-full bg-gradient-to-r from-[#ad0101] to-[#ff4444] rounded-full"
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-muted-foreground">Audience Alignment</span>
                    <span className="text-foreground">96%</span>
                  </div>
                  <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: "96%" }}
                      transition={{ duration: 1.5, delay: 1.2 }}
                      className="h-full bg-gradient-to-r from-[#ad0101] to-[#ff4444] rounded-full"
                    />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* AI Recommendations Card */}
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="absolute top-8 left-0 sm:left-4 w-[220px] glass-card rounded-xl p-4 animate-float-delayed"
            >
              <div className="flex items-center gap-2 mb-3">
                <Zap className="w-4 h-4 text-[#ad0101]" />
                <span className="text-xs font-medium text-foreground">AI Insights</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {"\"Strengthen emotional connection in your value proposition by 23%\""}
              </p>
            </motion.div>

            {/* Team Collaboration Card */}
            <motion.div
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="absolute bottom-20 right-0 sm:right-4 w-[200px] glass-card rounded-xl p-4 animate-float-delayed-2"
            >
              <div className="flex items-center gap-2 mb-3">
                <Users className="w-4 h-4 text-[#ad0101]" />
                <span className="text-xs font-medium text-foreground">Team Activity</span>
              </div>
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div 
                    key={i} 
                    className="w-8 h-8 rounded-full bg-gradient-to-br from-[#ad0101] to-[#ff6666] border-2 border-background flex items-center justify-center text-[10px] font-medium text-white"
                  >
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
                <div className="w-8 h-8 rounded-full bg-secondary border-2 border-background flex items-center justify-center text-[10px] text-muted-foreground">
                  +8
                </div>
              </div>
            </motion.div>

            {/* Metrics Card */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="absolute bottom-0 left-8 sm:left-16 glass-card rounded-xl p-4"
            >
              <div className="flex items-center gap-4">
                <div className="text-center">
                  <p className="text-lg font-bold text-[#ad0101]">+47%</p>
                  <p className="text-[10px] text-muted-foreground">Engagement</p>
                </div>
                <div className="w-px h-8 bg-border" />
                <div className="text-center">
                  <p className="text-lg font-bold text-foreground">2.4x</p>
                  <p className="text-[10px] text-muted-foreground">ROI</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-2"
        >
          <motion.div className="w-1 h-2 bg-muted-foreground rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  )
}
