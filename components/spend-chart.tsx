"use client"

import { motion } from "framer-motion"
import { ChevronDown, Plus } from "lucide-react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { useAppSelector } from "@/lib/hooks"

export function SpendChart() {
  const chartData = useAppSelector((state) => state.dashboard.chartData)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.3 }}
      className="bg-white rounded-lg border border-border p-6"
    >
      <button className="flex items-center gap-2 text-sm font-medium mb-6 hover:text-muted-foreground transition-colors">
        <ChevronDown className="w-4 h-4" />
        Chart
      </button>

      <div className="flex items-center gap-4 mb-6">
        <button className="flex items-center gap-2 px-3 py-1.5 rounded-md border border-border hover:bg-muted transition-colors">
          <Plus className="w-4 h-4" />
        </button>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-[#FF5C00] rounded-sm" />
          <span className="text-sm text-muted-foreground">Spend</span>
        </div>
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
            <XAxis dataKey="date" tick={{ fontSize: 12, fill: "#999" }} axisLine={false} tickLine={false} />
            <YAxis
              tick={{ fontSize: 12, fill: "#999" }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(value) => `$${value}`}
              ticks={[430, 776, 1124]}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #e5e5e5",
                borderRadius: "8px",
                padding: "8px 12px",
              }}
              formatter={(value: number) => [`$${value}`, "Spend"]}
              labelStyle={{ color: "#666", fontSize: "12px" }}
            />
            <Line
              type="monotone"
              dataKey="spend"
              stroke="#FF5C00"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 6, fill: "#FF5C00" }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  )
}
