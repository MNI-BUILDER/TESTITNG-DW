"use client"

import { ChevronRight, Info, Shield, FileText, ScrollText, Rocket, Zap, Code } from "lucide-react"
import GlassCard from "@/components/glass-card"

export default function SettingsTab() {
  const settingsItems = [
    {
      icon: Info,
      label: "App Version",
      value: "1.0.0",
      color: "text-primary",
      bgColor: "from-primary/20 to-primary/10",
      borderColor: "border-primary/20",
    },
    {
      icon: Code,
      label: "Build Number",
      value: "2025.01.04",
      color: "text-accent",
      bgColor: "from-accent/20 to-accent/10",
      borderColor: "border-accent/20",
    },
    {
      icon: Shield,
      label: "VPN Engine",
      value: "VPNService Ready",
      color: "text-secondary",
      bgColor: "from-secondary/20 to-secondary/10",
      borderColor: "border-secondary/20",
    },
  ]

  const linkItems = [
    {
      icon: FileText,
      label: "Privacy Policy",
      color: "text-green-400",
      bgColor: "from-green-500/20 to-green-500/10",
      borderColor: "border-green-500/20",
    },
    {
      icon: ScrollText,
      label: "Terms of Service",
      color: "text-blue-400",
      bgColor: "from-blue-500/20 to-blue-500/10",
      borderColor: "border-blue-500/20",
    },
    {
      icon: Info,
      label: "About Gamersberg Boost",
      color: "text-purple-400",
      bgColor: "from-purple-500/20 to-purple-500/10",
      borderColor: "border-purple-500/20",
    },
  ]

  return (
    <div className="px-4 pt-8 pb-4">
      <div className="text-center mb-8 relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-48 bg-primary/20 rounded-full blur-3xl animate-pulse-glow" />
        <div className="relative flex items-center justify-center gap-3 mb-2">
          <Shield className="w-8 h-8 text-primary animate-pulse" />
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            Settings
          </h2>
        </div>
        <p className="text-sm text-muted-foreground uppercase tracking-wider">App Configuration</p>
      </div>

      {/* App Info */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-4 px-2">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider">App Information</h3>
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        </div>
        <GlassCard>
          <div className="divide-y divide-white/5">
            {settingsItems.map((item, index) => {
              const Icon = item.icon
              return (
                <div
                  key={index}
                  className="p-5 flex items-center justify-between hover:bg-white/5 transition-all duration-300"
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${item.bgColor} border ${item.borderColor}`}>
                      <Icon className={`w-6 h-6 ${item.color}`} />
                    </div>
                    <span className="font-semibold text-base">{item.label}</span>
                  </div>
                  <span className="text-sm text-muted-foreground font-mono font-semibold">{item.value}</span>
                </div>
              )
            })}
          </div>
        </GlassCard>
      </div>

      {/* Links */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-4 px-2">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Legal & About</h3>
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        </div>
        <GlassCard>
          <div className="divide-y divide-white/5">
            {linkItems.map((item, index) => {
              const Icon = item.icon
              return (
                <button
                  key={index}
                  className="w-full p-5 flex items-center justify-between hover:bg-white/5 transition-all duration-300 group"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`p-3 rounded-xl bg-gradient-to-br ${item.bgColor} border ${item.borderColor} group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon className={`w-6 h-6 ${item.color}`} />
                    </div>
                    <span className="font-semibold text-base">{item.label}</span>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:translate-x-1 transition-transform duration-300" />
                </button>
              )
            })}
          </div>
        </GlassCard>
      </div>

      {/* App Logo & Credits */}
      <div className="mt-12 text-center relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 bg-gradient-to-r from-primary via-secondary to-accent rounded-full blur-3xl opacity-40 animate-pulse-glow" />
        <div className="relative">
          <div className="w-24 h-24 mx-auto mb-4 rounded-3xl bg-gradient-to-br from-primary via-secondary to-accent flex items-center justify-center border-4 border-white/10 shadow-2xl">
            <div className="flex items-center gap-1">
              <Rocket className="w-8 h-8 text-white" />
              <Zap className="w-6 h-6 text-yellow-400" />
            </div>
          </div>
          <h3 className="font-[family-name:var(--font-display)] text-xl font-bold mb-1 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Gamersberg Boost
          </h3>
          <p className="text-sm text-muted-foreground font-semibold">© 2025 All Rights Reserved</p>
          <p className="text-xs text-muted-foreground/60 mt-2 italic">Built for Gamers, by Gamers</p>

          <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.8)]" />
            <span className="text-xs text-green-400 font-bold uppercase tracking-wide">System Operational</span>
          </div>
        </div>
      </div>
    </div>
  )
}
