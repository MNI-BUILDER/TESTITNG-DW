"use client"

import { useEffect, useState } from "react"
import { Activity, Upload, Download, Clock, Wifi, Zap } from "lucide-react"
import GlassCard from "@/components/glass-card"

export default function StatusTab() {
  const [isConnected] = useState(true)
  const [sessionTime, setSessionTime] = useState(0)
  const [ping, setPing] = useState(12)
  const [download, setDownload] = useState(45.2)
  const [upload, setUpload] = useState(23.8)
  const [waveformData, setWaveformData] = useState<number[]>([])

  // Session timer
  useEffect(() => {
    if (isConnected) {
      const interval = setInterval(() => {
        setSessionTime((prev) => prev + 1)
      }, 1000)
      return () => clearInterval(interval)
    }
  }, [isConnected])

  // Simulate fluctuating metrics
  useEffect(() => {
    const interval = setInterval(() => {
      setPing((prev) => Math.max(8, Math.min(20, prev + (Math.random() - 0.5) * 4)))
      setDownload((prev) => Math.max(30, Math.min(60, prev + (Math.random() - 0.5) * 10)))
      setUpload((prev) => Math.max(15, Math.min(35, prev + (Math.random() - 0.5) * 8)))
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const data = Array.from({ length: 40 }, () => 30 + Math.random() * 70)
    setWaveformData(data)

    const waveInterval = setInterval(() => {
      setWaveformData((prev) => {
        const newData = [...prev.slice(1), 30 + Math.random() * 70]
        return newData
      })
    }, 500)

    return () => clearInterval(waveInterval)
  }, [])

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600)
    const mins = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    return `${hrs.toString().padStart(2, "0")}:${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  return (
    <div className="px-4 pt-8 pb-4">
      <div className="text-center mb-8 relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-48 bg-green-500/20 rounded-full blur-3xl animate-pulse-glow" />
        <div className="relative flex items-center justify-center gap-3 mb-2">
          <Wifi className="w-8 h-8 text-green-400 animate-pulse" />
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold bg-gradient-to-r from-green-400 via-emerald-400 to-cyan-400 bg-clip-text text-transparent">
            Status
          </h2>
        </div>
        <p className="text-sm text-muted-foreground uppercase tracking-wider">Connection Monitoring</p>
      </div>

      <GlassCard className="mb-6">
        <div className="p-8">
          <div className="flex items-center justify-center mb-8">
            <div className="relative">
              <div className="absolute -inset-8 bg-gradient-to-r from-green-500 via-emerald-500 to-cyan-500 rounded-full blur-3xl opacity-60 animate-pulse-glow" />
              <div
                className={`relative w-32 h-32 rounded-full flex items-center justify-center border-4 ${
                  isConnected
                    ? "bg-gradient-to-br from-green-500 to-emerald-500 border-white/20"
                    : "bg-gradient-to-br from-red-500 to-rose-500 border-white/10"
                }`}
              >
                {/* Orbiting ring */}
                {isConnected && (
                  <div className="absolute inset-0 rounded-full border-2 border-dashed border-white/30 animate-rotate-slow" />
                )}
                <Activity className="w-16 h-16 drop-shadow-lg" />
              </div>
            </div>
          </div>

          <div className="text-center">
            <h3 className="text-3xl font-bold mb-2">{isConnected ? "Connected" : "Disconnected"}</h3>
            <p className="text-sm text-muted-foreground font-medium mb-4">
              {isConnected ? "Roblox - Singapore" : "Not connected to any server"}
            </p>
            {isConnected && (
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.8)]" />
                <span className="text-sm text-green-400 font-bold">SECURE CONNECTION</span>
              </div>
            )}
          </div>
        </div>
      </GlassCard>

      {isConnected && (
        <>
          {/* Session Timer */}
          <GlassCard className="mb-4">
            <div className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-primary/20 to-primary/10 border border-primary/20">
                    <Clock className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Session Time</p>
                    <p className="text-3xl font-bold font-mono tabular-nums">{formatTime(sessionTime)}</p>
                  </div>
                </div>
              </div>
            </div>
          </GlassCard>

          {/* Real-time Metrics Grid */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            {/* Ping */}
            <GlassCard>
              <div className="p-5 text-center">
                <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-br from-accent/20 to-accent/10 border border-accent/20 flex items-center justify-center">
                  <Activity className="w-6 h-6 text-accent" />
                </div>
                <div className="text-3xl font-bold text-accent mb-1 tabular-nums">{ping.toFixed(0)}</div>
                <div className="text-xs text-muted-foreground uppercase tracking-wide">Ping (ms)</div>
              </div>
            </GlassCard>

            {/* Download */}
            <GlassCard>
              <div className="p-5 text-center">
                <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-br from-green-500/20 to-green-500/10 border border-green-500/20 flex items-center justify-center">
                  <Download className="w-6 h-6 text-green-400" />
                </div>
                <div className="text-3xl font-bold text-green-400 mb-1 tabular-nums">{download.toFixed(1)}</div>
                <div className="text-xs text-muted-foreground uppercase tracking-wide">Mbps</div>
              </div>
            </GlassCard>

            {/* Upload */}
            <GlassCard>
              <div className="p-5 text-center">
                <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-br from-purple-500/20 to-purple-500/10 border border-purple-500/20 flex items-center justify-center">
                  <Upload className="w-6 h-6 text-purple-400" />
                </div>
                <div className="text-3xl font-bold text-purple-400 mb-1 tabular-nums">{upload.toFixed(1)}</div>
                <div className="text-xs text-muted-foreground uppercase tracking-wide">Mbps</div>
              </div>
            </GlassCard>
          </div>

          <GlassCard>
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Network Activity</p>
                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
                  <Zap className="w-3 h-3 text-primary animate-pulse" />
                  <span className="text-xs text-primary font-bold">LIVE</span>
                </div>
              </div>
              <div className="h-32 flex items-end justify-between gap-0.5">
                {waveformData.map((height, i) => (
                  <div
                    key={i}
                    className="flex-1 bg-gradient-to-t from-primary via-secondary to-accent rounded-t transition-all duration-500 ease-out"
                    style={{
                      height: `${height}%`,
                      opacity: 0.3 + (height / 100) * 0.7,
                    }}
                  />
                ))}
              </div>
            </div>
          </GlassCard>
        </>
      )}
    </div>
  )
}
