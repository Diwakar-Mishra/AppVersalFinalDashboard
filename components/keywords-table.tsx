"use client"

import { motion } from "framer-motion"
import { ChevronDown, Plus, Filter, Columns3, Download, X, TrendingUp, Shield, Circle } from "lucide-react"
import { useAppSelector, useAppDispatch } from "@/lib/hooks"
import { toggleKeywordStatus, setDeliveryStatusFilter } from "@/lib/features/dashboard-slice"
import { useState } from "react"
import { cn } from "@/lib/utils"

export function KeywordsTable() {
  const keywords = useAppSelector((state) => state.dashboard.keywords)
  const filters = useAppSelector((state) => state.dashboard.filters)
  const dispatch = useAppDispatch()
  const [selectedRows, setSelectedRows] = useState<string[]>([])

  const toggleRow = (id: string) => {
    setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]))
  }

  const toggleAll = () => {
    setSelectedRows((prev) => (prev.length === keywords.length ? [] : keywords.map((k) => k.id)))
  }

  const clearFilter = () => {
    dispatch(setDeliveryStatusFilter([]))
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.4 }}
      className="bg-white rounded-lg border border-border overflow-hidden"
    >
      {/* Table Actions */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 px-4 lg:px-6 py-4 border-b border-border">
        <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto">
          <button className="flex items-center gap-2 px-3 py-1.5 rounded-md border border-border hover:bg-muted transition-colors text-sm whitespace-nowrap">
            <Plus className="w-4 h-4" />
            Actions
            <ChevronDown className="w-4 h-4" />
          </button>
          <button className="flex items-center gap-2 px-3 py-1.5 rounded-md border border-border hover:bg-muted transition-colors text-sm whitespace-nowrap">
            Rules
            <ChevronDown className="w-4 h-4" />
          </button>
          <button className="flex items-center gap-2 px-3 py-1.5 rounded-md border border-border hover:bg-muted transition-colors text-sm whitespace-nowrap">
            Quick Edit
            <ChevronDown className="w-4 h-4" />
          </button>
          <button className="flex items-center gap-2 px-3 py-1.5 rounded-md border border-border hover:bg-muted transition-colors text-sm whitespace-nowrap">
            Labels
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button className="px-3 py-1.5 rounded-md border border-border hover:bg-muted transition-colors text-sm whitespace-nowrap">
            Filters
          </button>
          <button className="px-3 py-1.5 rounded-md border border-border hover:bg-muted transition-colors text-sm">
            <Columns3 className="w-4 h-4" />
            <span className="hidden sm:inline ml-2">Columns</span>
          </button>
          <button className="px-3 py-1.5 rounded-md border border-border hover:bg-muted transition-colors text-sm">
            <Download className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Active Filters */}
      {filters.deliveryStatus.length > 0 && (
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 px-4 lg:px-6 py-3 bg-muted/50 border-b border-border">
          <div className="flex items-center gap-2 flex-wrap">
            <Filter className="w-4 h-4 text-muted-foreground" />
            <div className="flex items-center gap-2 px-2 py-1 bg-muted rounded-md text-sm">
              <span>Delivery Status: Running</span>
              <button onClick={clearFilter} className="hover:text-foreground transition-colors">
                <X className="w-3 h-3" />
              </button>
            </div>
            <button className="flex items-center gap-1 px-2 py-1 rounded-md hover:bg-muted transition-colors text-sm">
              <Plus className="w-3 h-3" />
              Add Filter
            </button>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <button className="text-sm text-[#FF5C00] hover:text-[#FF5C00]/80 transition-colors">Save</button>
            <button className="text-sm text-muted-foreground hover:text-foreground transition-colors">Clear</button>
          </div>
        </div>
      )}

      {/* Selection Info */}
      <div className="px-4 lg:px-6 py-3 border-b border-border">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-sm text-muted-foreground">
          <span>
            Selected {selectedRows.length} of {keywords.length}
          </span>
          <button className="text-[#FF5C00] hover:text-[#FF5C00]/80 transition-colors">
            Select all {keywords.length} keywords
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[800px]">
          <thead className="bg-muted/30">
            <tr>
              <th className="px-4 lg:px-6 py-3 text-left">
                <input
                  type="checkbox"
                  checked={selectedRows.length === keywords.length}
                  onChange={toggleAll}
                  className="rounded border-border"
                />
              </th>
              <th className="px-4 lg:px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Status
              </th>
              <th className="px-4 lg:px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Keyword
              </th>
              <th className="px-4 lg:px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                CPT bid
              </th>
              <th className="px-4 lg:px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Keyword type
              </th>
              <th className="px-4 lg:px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Protection
              </th>
              <th className="px-4 lg:px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Delivery status
              </th>
              <th className="px-4 lg:px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Ad group name
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-border">
            {keywords.map((keyword, index) => (
              <motion.tr
                key={keyword.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.05 * index }}
                className="hover:bg-muted/30 transition-colors"
              >
                <td className="px-4 lg:px-6 py-4">
                  <input
                    type="checkbox"
                    checked={selectedRows.includes(keyword.id)}
                    onChange={() => toggleRow(keyword.id)}
                    className="rounded border-border"
                  />
                </td>
                <td className="px-4 lg:px-6 py-4">
                  <button
                    onClick={() => dispatch(toggleKeywordStatus(keyword.id))}
                    className={cn(
                      "w-10 h-5 rounded-full transition-colors relative",
                      keyword.status ? "bg-[#FF5C00]" : "bg-gray-300",
                    )}
                  >
                    <motion.div
                      layout
                      className="absolute top-0.5 w-4 h-4 bg-white rounded-full shadow-sm"
                      animate={{ left: keyword.status ? "22px" : "2px" }}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                  </button>
                </td>
                <td className="px-4 lg:px-6 py-4 text-sm">{keyword.keyword}</td>
                <td className="px-4 lg:px-6 py-4 text-sm">
                  <div className="flex items-center gap-1">
                    ${keyword.cptBid.toFixed(2)}
                    <TrendingUp className="w-3 h-3 text-muted-foreground" />
                  </div>
                </td>
                <td className="px-4 lg:px-6 py-4">
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded bg-muted text-xs font-medium">
                    {keyword.type}
                  </span>
                </td>
                <td className="px-4 lg:px-6 py-4">
                  <Shield className="w-5 h-5 text-red-500" />
                </td>
                <td className="px-4 lg:px-6 py-4">
                  <div className="flex items-center gap-2">
                    <Circle className="w-2 h-2 fill-[#FF5C00] text-[#FF5C00]" />
                    <span className="text-sm">{keyword.deliveryStatus}</span>
                  </div>
                </td>
                <td className="px-4 lg:px-6 py-4 text-sm">{keyword.adGroupName}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  )
}
