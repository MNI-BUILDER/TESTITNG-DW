"use client"

import { useState } from "react"
import {
  Trash2,
  Sparkles,
  CheckCircle2,
  Zap,
  TrendingUp,
  FolderOpen,
  ImageIcon,
  Music,
  Video,
  File,
  HardDrive,
} from "lucide-react"
import GlassCard from "@/components/glass-card"

interface CacheCategory {
  id: string
  name: string
  icon: any
  size: number
  color: string
  items: number
}

export default function CleanerTab() {
  const [categories, setCategories] = useState<CacheCategory[]>([
    { id: "images", name: "Image Cache", icon: ImageIcon, size: 856, color: "text-blue-400", items: 1247 },
    { id: "videos", name: "Video Cache", icon: Video, size: 1243, color: "text-purple-400", items: 89 },
    { id: "audio", name: "Audio Cache", icon: Music, size: 324, color: "text-pink-400", items: 456 },
    { id: "temp", name: "Temp Files", icon: FolderOpen, size: 642, color: "text-yellow-400", items: 3421 },
    { id: "other", name: "Other Cache", icon: File, size: 387, color: "text-cyan-400", items: 892 },
  ])

  const [selectedCategories, setSelectedCategories] = useState<string[]>(categories.map((c) => c.id))
  const [isCleaning, setIsCleaning] = useState(false)
  const [isOptimizing, setIsOptimizing] = useState(false)
  const [cleaned, setCleaned] = useState(false)
  const [optimized, setOptimized] = useState(false)
  const [cleanProgress, setCleanProgress] = useState(0)
  const [optimizeProgress, setOptimizeProgress] = useState(0)

  const totalCache = categories.reduce((sum, cat) => sum + cat.size, 0)
  const selectedCache = categories
    .filter((cat) => selectedCategories.includes(cat.id))
    .reduce((sum, cat) => sum + cat.size, 0)

  const toggleCategory = (id: string) => {
    if (!isCleaning && !cleaned) {
      setSelectedCategories((prev) => (prev.includes(id) ? prev.filter((cid) => cid !== id) : [...prev, id]))
    }
  }

  const handleCleanCache = () => {
    setIsCleaning(true)
    setCleanProgress(0)

    const interval = setInterval(() => {
      setCleanProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsCleaning(false)
          setCleaned(true)
          setTimeout(() => setCleaned(false), 4000)
          return 100
        }
        return prev + 5
      })
    }, 100)
  }

  const handleOptimize = () => {
    setIsOptimizing(true)
    setOptimizeProgress(0)

    const interval = setInterval(() => {
      setOptimizeProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsOptimizing(false)
          setOptimized(true)
          setTimeout(() => setOptimized(false), 4000)
          return 100
        }
        return prev + 3
      })
    }, 100)
  }

  return (
    <div className="px-4 pt-8 pb-4">
      <div className="text-center mb-8 relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-56 h-56 bg-accent/20 rounded-full blur-3xl animate-pulse-glow" />
        <div className="relative flex items-center justify-center gap-3 mb-3">
          <div className="p-3 rounded-2xl bg-gradient-to-br from-accent/20 to-primary/20 border border-accent/30">
            <Sparkles className="w-8 h-8 text-accent animate-pulse" />
          </div>
          <h2 className="font-[family-name:var(--font-display)] text-4xl font-bold bg-gradient-to-r from-accent via-cyan-400 to-primary bg-clip-text text-transparent">
            System Cleaner
          </h2>
        </div>
        <p className="text-sm text-muted-foreground uppercase tracking-wider">Boost Performance & Free Space</p>
      </div>
      {/* </CHANGE> */}

      <GlassCard className="mb-6">
        <div className="p-6">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-gradient-to-br from-primary/30 to-secondary/30 border border-primary/40">
                <HardDrive className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-bold text-lg">Storage Status</h3>
                <p className="text-xs text-muted-foreground">Total cache detected</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                {totalCache.toFixed(1)}
              </div>
              <div className="text-xs text-muted-foreground font-semibold">MB</div>
            </div>
          </div>

          {/* Animated progress bar */}
          <div className="relative h-3 bg-white/5 rounded-full overflow-hidden border border-white/10">
            <div
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary via-secondary to-accent rounded-full transition-all duration-500"
              style={{ width: `${(totalCache / 5000) * 100}%` }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
            </div>
          </div>
          <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
            <span>Used: {totalCache.toFixed(1)} MB</span>
            <span>Device: 128 GB</span>
          </div>
        </div>
      </GlassCard>
      {/* </CHANGE> */}

      <GlassCard className="mb-6">
        <div className="p-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <Trash2 className="w-5 h-5 text-primary" />
              Cache Categories
            </h3>
            <button
              onClick={() =>
                setSelectedCategories(
                  selectedCategories.length === categories.length ? [] : categories.map((c) => c.id),
                )
              }
              disabled={isCleaning || cleaned}
              className="text-xs font-semibold text-accent hover:text-accent/80 transition-colors disabled:opacity-50"
            >
              {selectedCategories.length === categories.length ? "Deselect All" : "Select All"}
            </button>
          </div>

          <div className="space-y-3 mb-6">
            {categories.map((category) => {
              const Icon = category.icon
              const isSelected = selectedCategories.includes(category.id)

              return (
                <button
                  key={category.id}
                  onClick={() => toggleCategory(category.id)}
                  disabled={isCleaning || cleaned}
                  className={`w-full flex items-center justify-between p-4 rounded-xl transition-all duration-300 border-2 group ${
                    isSelected
                      ? "bg-gradient-to-br from-white/10 to-white/5 border-primary/40 hover:border-primary/60"
                      : "bg-white/5 border-white/5 hover:border-white/10"
                  } disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`p-2.5 rounded-lg bg-gradient-to-br from-white/10 to-white/5 border border-white/10 ${isSelected ? "scale-110" : "scale-100"} transition-transform duration-300`}
                    >
                      <Icon className={`w-5 h-5 ${category.color}`} />
                    </div>
                    <div className="text-left">
                      <div className="font-semibold text-sm mb-0.5">{category.name}</div>
                      <div className="text-xs text-muted-foreground">{category.items.toLocaleString()} files</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="text-right mr-2">
                      <div className="font-bold text-lg">{category.size}</div>
                      <div className="text-xs text-muted-foreground">MB</div>
                    </div>
                    <div
                      className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all duration-300 ${
                        isSelected ? "bg-primary border-primary" : "bg-transparent border-white/20"
                      }`}
                    >
                      {isSelected && <CheckCircle2 className="w-4 h-4 text-white" />}
                    </div>
                  </div>
                </button>
              )
            })}
          </div>

          <div className="mb-5 p-4 rounded-xl bg-gradient-to-br from-accent/10 to-primary/10 border border-accent/20">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-muted-foreground">Selected to clean:</span>
              <span className="text-2xl font-bold bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
                {selectedCache.toFixed(1)} MB
              </span>
            </div>
          </div>

          {isCleaning && (
            <div className="mb-5 animate-in fade-in duration-300">
              <div className="flex items-center justify-between mb-2 text-sm">
                <span className="text-muted-foreground font-semibold">Cleaning progress...</span>
                <span className="text-primary font-bold">{cleanProgress}%</span>
              </div>
              <div className="relative h-2.5 bg-white/5 rounded-full overflow-hidden border border-white/10">
                <div
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-300"
                  style={{ width: `${cleanProgress}%` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-shimmer" />
                </div>
              </div>
            </div>
          )}

          <button
            onClick={handleCleanCache}
            disabled={isCleaning || cleaned || selectedCategories.length === 0}
            className="w-full py-5 rounded-2xl font-bold text-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden group border-2"
            style={{
              background: cleaned
                ? "linear-gradient(135deg, rgb(34, 197, 94), rgb(16, 185, 129))"
                : "linear-gradient(135deg, rgba(99, 102, 241, 0.9), rgba(168, 85, 247, 0.9))",
              borderColor: cleaned ? "rgba(34, 197, 94, 0.4)" : "rgba(99, 102, 241, 0.4)",
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            <div className="relative flex items-center justify-center gap-3">
              {isCleaning ? (
                <>
                  <div className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin" />
                  Cleaning Cache...
                </>
              ) : cleaned ? (
                <>
                  <CheckCircle2 className="w-6 h-6" />
                  Cache Cleaned Successfully!
                </>
              ) : (
                <>
                  <Trash2 className="w-5 h-5" />
                  CLEAN SELECTED CACHE
                </>
              )}
            </div>
          </button>
        </div>
      </GlassCard>
      {/* </CHANGE> */}

      <GlassCard>
        <div className="p-6">
          <div className="flex items-start gap-4 mb-6">
            <div className="relative p-3 rounded-2xl bg-gradient-to-br from-secondary/30 to-pink-500/30 border border-secondary/40">
              <Sparkles className="w-7 h-7 text-secondary" />
              <div className="absolute -top-1 -right-1 p-1 bg-yellow-500 rounded-full">
                <Zap className="w-3 h-3 text-black" />
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold mb-1.5">Performance Booster</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Optimize RAM, close background apps, and boost gaming performance
              </p>
            </div>
          </div>

          {isOptimizing && (
            <div className="mb-5 p-4 rounded-xl bg-white/5 border border-white/10 animate-in fade-in duration-300">
              <div className="flex items-center justify-between mb-3 text-sm">
                <span className="text-muted-foreground font-semibold">Optimizing system...</span>
                <span className="text-secondary font-bold">{optimizeProgress}%</span>
              </div>
              <div className="relative h-2.5 bg-white/5 rounded-full overflow-hidden border border-white/10">
                <div
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-secondary to-pink-500 rounded-full transition-all duration-300"
                  style={{ width: `${optimizeProgress}%` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-shimmer" />
                </div>
              </div>
            </div>
          )}

          {optimized && (
            <div className="space-y-2.5 mb-6 animate-in fade-in duration-500">
              <div className="flex items-center justify-between p-3.5 rounded-xl bg-gradient-to-br from-green-500/15 to-green-500/5 border border-green-500/30">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-400" />
                  <span className="font-semibold text-sm">RAM Freed</span>
                </div>
                <span className="text-lg font-bold text-green-400">1.2 GB</span>
              </div>
              <div className="flex items-center justify-between p-3.5 rounded-xl bg-gradient-to-br from-green-500/15 to-green-500/5 border border-green-500/30">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-400" />
                  <span className="font-semibold text-sm">Apps Closed</span>
                </div>
                <span className="text-lg font-bold text-green-400">18 Apps</span>
              </div>
              <div className="flex items-center justify-between p-3.5 rounded-xl bg-gradient-to-br from-green-500/15 to-green-500/5 border border-green-500/30">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-400" />
                  <span className="font-semibold text-sm">Performance Boost</span>
                </div>
                <span className="text-lg font-bold text-green-400">+45%</span>
              </div>
            </div>
          )}

          <button
            onClick={handleOptimize}
            disabled={isOptimizing || optimized}
            className="w-full py-5 rounded-2xl font-bold text-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden group border-2"
            style={{
              background: optimized
                ? "linear-gradient(135deg, rgb(34, 197, 94), rgb(16, 185, 129))"
                : "linear-gradient(135deg, rgb(168, 85, 247), rgb(236, 72, 153))",
              borderColor: optimized ? "rgba(34, 197, 94, 0.4)" : "rgba(168, 85, 247, 0.4)",
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            <div className="relative flex items-center justify-center gap-3 tracking-wide">
              {isOptimizing ? (
                <>
                  <div className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin" />
                  Optimizing System...
                </>
              ) : optimized ? (
                <>
                  <TrendingUp className="w-6 h-6" />
                  Optimization Complete!
                </>
              ) : (
                <>
                  <Zap className="w-5 h-5" />
                  BOOST PERFORMANCE NOW
                </>
              )}
            </div>
          </button>
        </div>
      </GlassCard>
      {/* </CHANGE> */}
    </div>
  )
}
