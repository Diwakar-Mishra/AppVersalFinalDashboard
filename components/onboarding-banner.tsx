"use client"

import { motion, AnimatePresence } from "framer-motion"
import { X, ExternalLink, Play } from "lucide-react"
import { useAppSelector, useAppDispatch } from "@/lib/hooks"
import { dismissOnboarding } from "@/lib/features/dashboard-slice"

export function OnboardingBanner() {
  const showOnboarding = useAppSelector((state) => state.dashboard.showOnboarding)
  const dispatch = useAppDispatch()

  return (
    <AnimatePresence>
      {showOnboarding && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4 }}
          className="bg-white rounded-lg border border-border p-4 lg:p-6 mb-6"
        >
          <div className="flex flex-col lg:flex-row items-start justify-between gap-4 lg:gap-6">
            <div className="flex-1 w-full">
              <h2 className="text-lg lg:text-xl font-semibold mb-2">Evaluate performance of your ads on all levels</h2>
              <p className="text-sm text-muted-foreground mb-4">
                Ads Manager is your actionable full-funnel view on both Apple Search Ads stats and post-install metrics
                to take educated actions & accelerate ROAS.
              </p>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4">
                <button className="flex items-center gap-2 text-sm text-[#FF5C00] hover:text-[#FF5C00]/80 transition-colors">
                  <ExternalLink className="w-4 h-4" />
                  How to read the metrics
                </button>
                <button
                  onClick={() => dispatch(dismissOnboarding())}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Skip
                </button>
              </div>
            </div>

            {/* Video Guide Card */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="relative w-full lg:w-72 h-40 bg-gradient-to-br from-[#FF5C00] to-[#FF8C00] rounded-lg overflow-hidden cursor-pointer flex-shrink-0"
            >
              <div className="absolute inset-0 bg-[url('/abstract-geometric-pattern.png')] opacity-20" />
              <div className="relative h-full flex flex-col justify-between p-4">
                <span className="text-xs text-white/90">A Video Guide</span>
                <div className="flex items-center justify-between">
                  <h3 className="text-white font-semibold text-base lg:text-lg">
                    AppStorys aquire
                    <br />
                    apple ads
                  </h3>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-12 h-12 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/40 transition-colors"
                  >
                    <Play className="w-5 h-5 ml-1" fill="currentColor" />
                  </motion.button>
                </div>
              </div>
            </motion.div>

            <button
              onClick={() => dispatch(dismissOnboarding())}
              className="absolute top-4 right-4 lg:relative lg:top-0 lg:right-0 text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
