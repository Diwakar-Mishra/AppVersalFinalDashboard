"use client"

import { SidebarNav } from "@/components/sidebar-nav"
import { Header } from "@/components/header"
import { OnboardingBanner } from "@/components/onboarding-banner"
import { MetricsSummary } from "@/components/metrics-summary"
import { SpendChart } from "@/components/spend-chart"
import { KeywordsTable } from "@/components/keywords-table"
import { MobileMenu } from "@/components/mobile-menu"
import { motion } from "framer-motion"

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Desktop Sidebar - Always visible on desktop */}
      <div className="hidden lg:block">
        <SidebarNav />
      </div>

      {/* Mobile Menu - Only visible on mobile */}
      <div className="lg:hidden">
        <MobileMenu />
      </div>

      <div className="lg:ml-[42px]">
        <Header />

        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="p-4 lg:p-8 space-y-6"
        >
          <OnboardingBanner />
          <MetricsSummary />
          <SpendChart />
          <KeywordsTable />
        </motion.main>
      </div>
    </div>
  )
}
