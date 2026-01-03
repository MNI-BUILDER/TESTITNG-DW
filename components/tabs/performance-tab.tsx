"use client"

import { useEffect, useState } from "react"
import { Cpu, Gauge, HardDrive, Battery, MemoryStick, ThermometerSun, Zap, Activity } from "lucide-react"
import GlassCard from "@/components/glass-card"

export default function PerformanceTab() {
  const [cpuUsage, setCpuUsage] = useState(45)
  const [gpuUsage, setGpuUsage] = useState(32)
  const [ramUsage, setRamUsage] = useState(68)
  const [batteryLevel, setBatteryLevel] = useState(85)

  useEffect(() => {
    const interval = setInterval(() => {
      setCpuUsage((prev) => Math.max(20, Math.min(90, prev + (Math.random() - 0.5) * 10)))
      setGpuUsage((prev) => Math.max(15, Math.min(85, prev + (Math.random() - 0.5) * 8)))
      setRamUsage((prev) => Math.max(40, Math.min(95, prev + (Math.random() - 0.5) * 5)))
      setBatteryLevel((prev) => Math.max(60, Math.min(100, prev + (Math.random() - 0.5) * 2)))
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="px-4 pt-8 pb-4">
      <div className="text-center mb-8 relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-48 bg-secondary/20 rounded-full blur-3xl animate-pulse-glow" />
        <div className="relative flex items-center justify-center gap-3 mb-2">
          <Activity className="w-8 h-8 text-secondary animate-pulse" />
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            Performance
          </h2>
        </div>
        <p className="text-sm text-muted-foreground uppercase tracking-wider">Real-Time Device Metrics</p>
      </div>

      <div className="space-y-4">
        <GlassCard>
          <div className="p-6">
            <div className="flex items-start justify-between mb-5">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-gradient-to-br from-primary/20 to-primary/10 border border-primary/20">
                  <Cpu className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">CPU</h3>
                  <p className="text-xs text-muted-foreground font-medium">Snapdragon 8 Gen 3</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-primary tabular-nums">{cpuUsage.toFixed(0)}%</div>
                <div className="text-xs text-muted-foreground uppercase tracking-wide">Usage</div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="relative w-full h-3 bg-white/5 rounded-full overflow-hidden border border-white/10">
                <div
                  className="h-full bg-gradient-to-r from-primary via-accent to-primary transition-all duration-700 ease-out relative"
                  style={{ width: `${cpuUsage}%` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse" />
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
                  <ThermometerSun className="w-4 h-4 text-primary" />
                  <span className="text-primary font-bold tabular-nums">48°C</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Zap className="w-4 h-4" />
                  <span className="font-semibold">8 Cores</span>
                </div>
              </div>
            </div>
          </div>
        </GlassCard>

        <GlassCard>
          <div className="p-6">
            <div className="flex items-start justify-between mb-5">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-gradient-to-br from-secondary/20 to-secondary/10 border border-secondary/20">
                  <Gauge className="w-7 h-7 text-secondary" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">GPU</h3>
                  <p className="text-xs text-muted-foreground font-medium">Adreno 750</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-secondary tabular-nums">{gpuUsage.toFixed(0)}%</div>
                <div className="text-xs text-muted-foreground uppercase tracking-wide">Usage</div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="relative w-full h-3 bg-white/5 rounded-full overflow-hidden border border-white/10">
                <div
                  className="h-full bg-gradient-to-r from-secondary via-pink-500 to-secondary transition-all duration-700 ease-out relative"
                  style={{ width: `${gpuUsage}%` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse" />
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20">
                  <ThermometerSun className="w-4 h-4 text-secondary" />
                  <span className="text-secondary font-bold tabular-nums">42°C</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Activity className="w-4 h-4" />
                  <span className="font-semibold">900 MHz</span>
                </div>
              </div>
            </div>
          </div>
        </GlassCard>

        <GlassCard>
          <div className="p-6">
            <div className="flex items-start justify-between mb-5">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-gradient-to-br from-accent/20 to-accent/10 border border-accent/20">
                  <MemoryStick className="w-7 h-7 text-accent" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">RAM</h3>
                  <p className="text-xs text-muted-foreground font-medium tabular-nums">
                    {((ramUsage / 100) * 12).toFixed(1)} GB / 12 GB
                  </p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-accent tabular-nums">{ramUsage.toFixed(0)}%</div>
                <div className="text-xs text-muted-foreground uppercase tracking-wide">Used</div>
              </div>
            </div>

            <div className="relative w-full h-3 bg-white/5 rounded-full overflow-hidden border border-white/10">
              <div
                className="h-full bg-gradient-to-r from-accent via-cyan-400 to-accent transition-all duration-700 ease-out relative"
                style={{ width: `${ramUsage}%` }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse" />
              </div>
            </div>
          </div>
        </GlassCard>

        <GlassCard>
          <div className="p-6">
            <div className="flex items-start justify-between mb-5">
              <div className="flex items-center gap-4">
                <div className="relative p-3 rounded-xl bg-gradient-to-br from-green-500/20 to-green-500/10 border border-green-500/20">
                  <Battery className="w-7 h-7 text-green-400" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.8)]" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Battery</h3>
                  <p className="text-xs text-green-400 font-semibold flex items-center gap-1">
                    <Zap className="w-3 h-3" />
                    Charging
                  </p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-green-400 tabular-nums">{batteryLevel.toFixed(0)}%</div>
                <div className="text-xs text-muted-foreground">Health: 98%</div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="relative w-full h-3 bg-white/5 rounded-full overflow-hidden border border-white/10">
                <div
                  className="h-full bg-gradient-to-r from-green-500 via-emerald-400 to-green-500 transition-all duration-700 ease-out relative"
                  style={{ width: `${batteryLevel}%` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse" />
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20">
                  <ThermometerSun className="w-4 h-4 text-green-400" />
                  <span className="text-green-400 font-bold tabular-nums">34°C</span>
                </div>
                <div className="text-muted-foreground font-semibold">5000 mAh</div>
              </div>
            </div>
          </div>
        </GlassCard>

        <GlassCard>
          <div className="p-6">
            <div className="flex items-start justify-between mb-5">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500/20 to-purple-500/10 border border-purple-500/20">
                  <HardDrive className="w-7 h-7 text-purple-400" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Storage</h3>
                  <p className="text-xs text-muted-foreground font-medium tabular-nums">156 GB / 256 GB</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-purple-400 tabular-nums">61%</div>
                <div className="text-xs text-muted-foreground">Cache: 2.4 GB</div>
              </div>
            </div>

            <div className="relative w-full h-3 bg-white/5 rounded-full overflow-hidden border border-white/10">
              <div className="h-full bg-gradient-to-r from-purple-500 via-violet-400 to-purple-500 w-[61%] transition-all duration-700 ease-out relative">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse" />
              </div>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  )
}
