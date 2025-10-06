"use client"

import { motion } from "framer-motion"
import { Calendar } from "lucide-react"
import { useAppSelector } from "@/lib/hooks"
import { cn } from "@/lib/utils"

const tabs = [
  "Accounts",
  "Apps",
  "Campaigns",
  "Ad groups",
  "Ad group settings",
  "Keywords",
  "Search terms",
  "Negative keywords",
  "Ads",
  "CPP",
]

export function Header() {
  const dateRange = useAppSelector((state) => state.dashboard.dateRange)

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-white border-b border-border sticky top-0 z-30"
    >
      <div className="px-4 lg:px-6 py-4">
        <h1 className="text-lg lg:text-xl font-semibold mb-4">All ad accounts</h1>

        {/* Tabs */}
        <div className="flex items-center gap-4 lg:gap-6 overflow-x-auto scrollbar-hide">
          {tabs.map((tab) => (
            <button
              key={tab}
              className={cn(
                "text-xs lg:text-sm whitespace-nowrap pb-3 border-b-2 transition-colors flex-shrink-0",
                tab === "Keywords"
                  ? "border-[#FF5C00] text-foreground font-medium"
                  : "border-transparent text-muted-foreground hover:text-foreground",
              )}
            >
              {tab}
            </button>
          ))}

          {/* Date Range */}
          <div className="ml-auto flex items-center gap-2 text-sm text-muted-foreground whitespace-nowrap flex-shrink-0">
            <Calendar className="w-4 h-4" />
            <span className="hidden sm:inline text-xs">Last 7 Days</span>
            <span className="font-medium text-foreground text-xs lg:text-sm">
              {dateRange.start} - {dateRange.end}
            </span>
          </div>
        </div>
      </div>
    </motion.header>
  )
}
