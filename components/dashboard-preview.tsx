"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { 
  TrendingUp, 
  Users, 
  MessageSquare, 
  BarChart3, 
  Bell, 
  Settings,
  Search,
  ChevronDown,
  Plus,
  MoreHorizontal,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react"
import Image from "next/image"

export function DashboardPreview() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute top-0 right-0 w-[800px] h-[800px] rounded-full bg-[#ad0101]/5 blur-[200px]" />
      
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-sm font-medium text-[#ad0101] uppercase tracking-widest mb-4">
            Platform Preview
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold gradient-text mb-6">
            Command your brand intelligence
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A powerful dashboard that gives you complete visibility into your brand&apos;s performance, messaging consistency, and team collaboration.
          </p>
        </motion.div>

        {/* Dashboard Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.95 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          {/* Glow effect behind dashboard */}
          <div className="absolute inset-0 -m-8 bg-gradient-to-b from-[#ad0101]/10 via-[#ad0101]/5 to-transparent blur-3xl rounded-3xl" />
          
          {/* Main Dashboard Container */}
          <div className="relative glass-card rounded-2xl lg:rounded-3xl overflow-hidden border border-border/50">
            {/* Dashboard Header */}
            <div className="flex items-center justify-between p-4 lg:p-6 border-b border-border/50">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Image
                    src="/images/driven-logo.png"
                    alt="Driven"
                    width={80}
                    height={24}
                    className="h-5 w-auto"
                  />
                  <span className="text-sm font-semibold text-foreground hidden sm:block">OS</span>
                </div>
                <div className="hidden md:flex items-center gap-1 px-3 py-1.5 rounded-lg bg-secondary">
                  <Search className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Search...</span>
                  <kbd className="ml-8 px-2 py-0.5 rounded bg-background text-[10px] text-muted-foreground">⌘K</kbd>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button className="p-2 rounded-lg hover:bg-secondary transition-colors">
                  <Bell className="w-5 h-5 text-muted-foreground" />
                </button>
                <button className="p-2 rounded-lg hover:bg-secondary transition-colors">
                  <Settings className="w-5 h-5 text-muted-foreground" />
                </button>
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#ad0101] to-[#ff6666]" />
              </div>
            </div>

            {/* Dashboard Content */}
            <div className="grid lg:grid-cols-4 gap-4 lg:gap-6 p-4 lg:p-6">
              {/* Sidebar */}
              <div className="hidden lg:block space-y-2">
                {['Dashboard', 'Brand Audit', 'Messaging', 'Campaigns', 'Team', 'Assets'].map((item, i) => (
                  <div 
                    key={item}
                    className={`px-4 py-2.5 rounded-lg text-sm transition-colors ${
                      i === 0 ? 'bg-[#ad0101]/10 text-[#ad0101]' : 'text-muted-foreground hover:bg-secondary'
                    }`}
                  >
                    {item}
                  </div>
                ))}
              </div>

              {/* Main Content Area */}
              <div className="lg:col-span-3 space-y-6">
                {/* Stats Row */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { label: 'Brand Score', value: '94', change: '+12%', up: true, icon: TrendingUp },
                    { label: 'Active Users', value: '2,847', change: '+8%', up: true, icon: Users },
                    { label: 'Messages', value: '12.4k', change: '+23%', up: true, icon: MessageSquare },
                    { label: 'Consistency', value: '89%', change: '-2%', up: false, icon: BarChart3 },
                  ].map((stat) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, y: 20 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.5, delay: 0.4 }}
                      className="glass rounded-xl p-4"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <stat.icon className="w-5 h-5 text-muted-foreground" />
                        <div className={`flex items-center text-xs ${stat.up ? 'text-green-500' : 'text-red-500'}`}>
                          {stat.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                          {stat.change}
                        </div>
                      </div>
                      <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                      <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
                    </motion.div>
                  ))}
                </div>

                {/* Charts Row */}
                <div className="grid lg:grid-cols-2 gap-6">
                  {/* Chart 1 */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    className="glass rounded-xl p-5"
                  >
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <h4 className="text-sm font-medium text-foreground">Brand Relevance Trend</h4>
                        <p className="text-xs text-muted-foreground">Last 30 days</p>
                      </div>
                      <button className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-secondary text-xs text-muted-foreground">
                        Monthly <ChevronDown className="w-3 h-3" />
                      </button>
                    </div>
                    {/* Fake chart */}
                    <div className="h-32 flex items-end gap-1">
                      {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 88].map((height, i) => (
                        <motion.div
                          key={i}
                          initial={{ height: 0 }}
                          animate={isInView ? { height: `${height}%` } : {}}
                          transition={{ duration: 0.5, delay: 0.6 + i * 0.05 }}
                          className="flex-1 bg-gradient-to-t from-[#ad0101] to-[#ad0101]/30 rounded-t"
                        />
                      ))}
                    </div>
                  </motion.div>

                  {/* Recent Activity */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.6 }}
                    className="glass rounded-xl p-5"
                  >
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <h4 className="text-sm font-medium text-foreground">Recent Activity</h4>
                        <p className="text-xs text-muted-foreground">Team updates</p>
                      </div>
                      <button className="p-1 rounded hover:bg-secondary">
                        <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
                      </button>
                    </div>
                    <div className="space-y-4">
                      {[
                        { name: 'Sarah', action: 'Updated brand guidelines', time: '2m ago' },
                        { name: 'Mike', action: 'Completed messaging audit', time: '15m ago' },
                        { name: 'Emma', action: 'Added new campaign', time: '1h ago' },
                      ].map((activity, i) => (
                        <div key={i} className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#ad0101] to-[#ff6666] flex items-center justify-center text-xs font-medium text-white">
                            {activity.name[0]}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm text-foreground truncate">{activity.action}</p>
                            <p className="text-xs text-muted-foreground">{activity.name} · {activity.time}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </div>

                {/* Quick Actions */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.7 }}
                  className="flex flex-wrap gap-3"
                >
                  <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#ad0101] text-white text-sm hover:bg-[#8a0101] transition-colors">
                    <Plus className="w-4 h-4" />
                    New Campaign
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 rounded-lg glass text-sm text-foreground hover:bg-secondary/50 transition-colors">
                    Run Brand Audit
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 rounded-lg glass text-sm text-foreground hover:bg-secondary/50 transition-colors">
                    Export Report
                  </button>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
