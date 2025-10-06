"use client"

import { motion } from "framer-motion"
import { ChevronDown, ChevronUp } from "lucide-react"
import { useAppSelector } from "@/lib/hooks"
import { cn } from "@/lib/utils"

export function MetricsSummary() {
  const conversions = useAppSelector((state) => state.dashboard.conversions)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className="bg-white rounded-lg border border-border p-6"
    >
      <button className="flex items-center gap-2 text-sm font-medium mb-6 hover:text-muted-foreground transition-colors">
        <ChevronDown className="w-4 h-4" />
        Total Summary
      </button>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-6">
        {conversions.map((metric, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: 0.1 * index }}
            className="flex flex-col gap-1"
          >
            <p className="text-xs text-muted-foreground">{metric.label}</p>
            <p className="text-2xl font-semibold">{metric.value}</p>
            <div className="flex items-center gap-1">
              {metric.isPositive !== undefined && (
                <>
                  {metric.isPositive ? (
                    <ChevronUp className="w-3 h-3 text-green-600" />
                  ) : (
                    <ChevronDown className="w-3 h-3 text-red-600" />
                  )}
                </>
              )}
              <p
                className={cn(
                  "text-xs",
                  metric.isPositive
                    ? "text-green-600"
                    : metric.percentage === "0%"
                      ? "text-muted-foreground"
                      : "text-red-600",
                )}
              >
                {metric.percentage}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
