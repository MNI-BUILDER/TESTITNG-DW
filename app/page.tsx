"use client"

import { useState } from "react"
import { Home, Activity, Wifi, Sparkles, Settings } from "lucide-react"
import HomeTab from "@/components/tabs/home-tab"
import PerformanceTab from "@/components/tabs/performance-tab"
import StatusTab from "@/components/tabs/status-tab"
import CleanerTab from "@/components/tabs/cleaner-tab"
import SettingsTab from "@/components/tabs/settings-tab"
import NebulaBackground from "@/components/nebula-background"
import ParticleField from "@/components/particle-field"

type Tab = "home" | "performance" | "status" | "cleaner" | "settings"

export default function Page() {
  const [activeTab, setActiveTab] = useState<Tab>("home")

  const tabs = [
    { id: "home" as Tab, icon: Home, label: "Boost" },
    { id: "performance" as Tab, icon: Activity, label: "Performance" },
    { id: "status" as Tab, icon: Wifi, label: "Status" },
    { id: "cleaner" as Tab, icon: Sparkles, label: "Cleaner" },
    { id: "settings" as Tab, icon: Settings, label: "Settings" },
  ]

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <NebulaBackground />
      <ParticleField />

      {/* Mobile container */}
      <div className="relative z-10 max-w-md mx-auto min-h-screen flex flex-col">
        {/* Content area with padding for bottom nav */}
        <main className="flex-1 pb-24 overflow-y-auto">
          {activeTab === "home" && <HomeTab />}
          {activeTab === "performance" && <PerformanceTab />}
          {activeTab === "status" && <StatusTab />}
          {activeTab === "cleaner" && <CleanerTab />}
          {activeTab === "settings" && <SettingsTab />}
        </main>

        <nav className="fixed bottom-0 left-0 right-0 z-50">
          <div className="max-w-md mx-auto">
            <div className="glass-effect border-t border-white/10 px-2 py-3 backdrop-blur-2xl bg-background/60">
              <div className="flex items-center justify-around">
                {tabs.map((tab) => {
                  const isActive = activeTab === tab.id
                  const Icon = tab.icon

                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex flex-col items-center gap-1.5 px-4 py-2.5 rounded-2xl transition-all duration-300 relative ${
                        isActive ? "text-white" : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {/* Active background glow */}
                      {isActive && (
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl border border-primary/30" />
                      )}

                      <div className="relative">
                        <Icon
                          className={`w-6 h-6 transition-all duration-300 ${isActive ? "scale-110" : "scale-100"}`}
                        />
                        {isActive && (
                          <>
                            <div className="absolute inset-0 bg-primary blur-xl opacity-60 animate-pulse-glow" />
                            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary rounded-full shadow-[0_0_10px_rgba(99,102,241,0.8)]" />
                          </>
                        )}
                      </div>
                      <span className={`text-xs font-medium relative z-10 ${isActive ? "font-bold text-primary" : ""}`}>
                        {tab.label}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </nav>
      </div>
    </div>
  )
}
