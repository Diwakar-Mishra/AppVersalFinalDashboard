"use client"

import { motion } from "framer-motion"
import { Users, BarChart3, Target, Settings, Search, TrendingUp, Clock, DollarSign, Info } from "lucide-react"
import { cn } from "@/lib/utils"
import { useState } from "react"

const navItems = [
  { icon: Users, label: "Accounts", active: false },
  { icon: BarChart3, label: "Analytics", active: false },
  { icon: Target, label: "Hand", active: true },
  { icon: Search, label: "Search", active: false },
  { icon: Clock, label: "Clock", active: false },
  { icon: TrendingUp, label: "Lightning", active: false },
  { icon: DollarSign, label: "Refresh", active: false },
]

export function SidebarNav() {
  const [activeIndex, setActiveIndex] = useState(2)

  return (
    <motion.aside
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="fixed left-0 top-0 z-40 h-screen w-[42px] bg-[#FF5C00] flex flex-col items-center py-3 shadow-lg"
    >
      {/* Logo */}
      <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center mb-3 shadow-sm">
        <div className="w-5 h-5 rounded-full bg-[#FF5C00]" />
      </div>

      {/* Navigation Items */}
      <nav className="flex flex-col gap-0.5 w-full items-center flex-1 overflow-y-auto">
        {navItems.map((item, index) => (
          <motion.button
            key={item.label}
            onClick={() => setActiveIndex(index)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={cn(
              "w-9 h-9 rounded-md flex items-center justify-center transition-colors relative",
              activeIndex === index ? "bg-white/20 text-white" : "text-white/70 hover:bg-white/10 hover:text-white",
            )}
            title={item.label}
          >
            <item.icon className="w-4 h-4" />
            {activeIndex === index && (
              <motion.div
                layoutId="activeIndicator"
                className="absolute left-0 w-1 h-7 bg-white rounded-r-full"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
          </motion.button>
        ))}
      </nav>

      {/* Bottom Icons */}
      <div className="flex flex-col gap-0.5 items-center">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-9 h-9 rounded-md flex items-center justify-center text-white/70 hover:bg-white/10 hover:text-white transition-colors"
        >
          <Settings className="w-4 h-4" />
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-9 h-9 rounded-md flex items-center justify-center text-white/70 hover:bg-white/10 hover:text-white transition-colors"
        >
          <Info className="w-4 h-4" />
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white hover:bg-white/30 transition-colors"
        >
          <Users className="w-4 h-4" />
        </motion.button>
      </div>
    </motion.aside>
  )
}
