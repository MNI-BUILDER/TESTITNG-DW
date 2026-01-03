"use client"

import { useState } from "react"
import { ChevronDown, Zap, Sparkles } from "lucide-react"
import GlassCard from "@/components/glass-card"

type ConnectionState = "disconnected" | "connecting" | "connected"

const servers = [
  { id: "1", name: "Singapore", game: "Roblox", ping: 12, flag: "🇸🇬", players: "45K" },
  { id: "2", name: "India", game: "Roblox", ping: 45, flag: "🇮🇳", players: "32K" },
  { id: "3", name: "Germany", game: "Roblox", ping: 89, flag: "🇩🇪", players: "28K" },
  { id: "4", name: "USA East", game: "Roblox", ping: 120, flag: "🇺🇸", players: "51K" },
  { id: "5", name: "Japan", game: "Roblox", ping: 67, flag: "🇯🇵", players: "39K" },
  { id: "6", name: "Australia", game: "Roblox", ping: 102, flag: "🇦🇺", players: "19K" },
]

export default function HomeTab() {
  const [connectionState, setConnectionState] = useState<ConnectionState>("disconnected")
  const [selectedServer, setSelectedServer] = useState(servers[0])
  const [showServerList, setShowServerList] = useState(false)

  const handleConnect = () => {
    if (connectionState === "disconnected") {
      setConnectionState("connecting")
      setTimeout(() => setConnectionState("connected"), 2000)
    } else if (connectionState === "connected") {
      setConnectionState("disconnected")
    }
  }

  const getButtonText = () => {
    switch (connectionState) {
      case "connecting":
        return "CONNECTING..."
      case "connected":
        return "DISCONNECT"
      default:
        return "BOOST"
    }
  }

  return (
    <div className="px-4 pt-8 pb-4">
      <div className="text-center mb-8 relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-primary/20 rounded-full blur-3xl animate-pulse-glow" />
        <div className="relative">
          <div className="flex items-center justify-center mb-3">
            <img
              src="/logo.png"
              alt="Gamersberg Boost Logo"
              className="w-20 h-20 object-contain drop-shadow-[0_0_20px_rgba(99,102,241,0.6)]"
            />
          </div>
          <div className="flex items-center justify-center gap-2 mb-2">
            <h1 className="font-[family-name:var(--font-display)] text-4xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Gamersberg Booster
            </h1>
          </div>
          <p className="text-muted-foreground text-sm font-medium tracking-wider uppercase">Roblox Network Booster</p>
          <div className="mt-2 inline-flex items-center gap-2 px-4 py-1 rounded-full bg-primary/10 border border-primary/20">
            <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
            <span className="text-xs text-green-400 font-semibold">PREMIUM ACTIVE</span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center mb-10 relative">
        {/* Outer rotating ring */}
        <div className="absolute w-72 h-72 rounded-full border-2 border-dashed border-primary/30 animate-rotate-slow" />
        <div
          className="absolute w-72 h-72 rounded-full border border-secondary/20"
          style={{ animation: "rotate-slow 30s linear infinite reverse" }}
        />

        <button onClick={handleConnect} disabled={connectionState === "connecting"} className="relative group z-10">
          {/* Multi-layer glow rings */}
          <div
            className={`absolute -inset-8 rounded-full transition-all duration-1000 ${
              connectionState === "connected"
                ? "bg-gradient-to-r from-primary via-secondary to-accent blur-3xl opacity-80 animate-pulse-glow"
                : connectionState === "connecting"
                  ? "bg-gradient-to-r from-primary to-secondary blur-2xl opacity-60 animate-pulse"
                  : "bg-gradient-to-r from-primary/20 to-secondary/20 blur-2xl opacity-0 group-hover:opacity-50"
            }`}
          />

          <div
            className={`absolute -inset-4 rounded-full transition-all duration-700 ${
              connectionState === "connected"
                ? "bg-gradient-to-r from-secondary to-accent blur-xl opacity-60"
                : "bg-gradient-to-r from-primary/30 to-secondary/30 blur-xl opacity-0 group-hover:opacity-40"
            }`}
          />

          {/* Main button with inner shadow and shine effect */}
          <div
            className={`relative w-64 h-64 rounded-full flex items-center justify-center transition-all duration-300 border-4 ${
              connectionState === "connected"
                ? "bg-gradient-to-br from-primary via-secondary to-accent border-white/20 shadow-[inset_0_0_60px_rgba(255,255,255,0.1)]"
                : connectionState === "connecting"
                  ? "bg-gradient-to-br from-primary/70 via-secondary/70 to-accent/70 border-white/10 animate-pulse"
                  : "bg-gradient-to-br from-primary/40 via-secondary/40 to-accent/40 border-white/5 group-hover:from-primary/60 group-hover:via-secondary/60 group-hover:to-accent/60 group-hover:border-white/10"
            }`}
          >
            {/* Shine overlay */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            {/* Inner content */}
            <div className="text-center relative z-10">
              {connectionState === "connecting" ? (
                <div className="relative">
                  <div className="w-16 h-16 mx-auto mb-4 border-4 border-white/20 border-t-white rounded-full animate-spin" />
                  <Sparkles className="w-12 h-12 mx-auto mb-3 text-white/80 absolute top-2 left-1/2 -translate-x-1/2" />
                </div>
              ) : (
                <Zap className="w-16 h-16 mx-auto mb-4 drop-shadow-[0_0_20px_rgba(255,255,255,0.5)]" />
              )}
              <div className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-wider">
                {getButtonText()}
              </div>
              {connectionState === "connected" && (
                <div className="mt-2 text-xs text-white/70 font-medium">Tap to disconnect</div>
              )}
            </div>

            {/* Orbiting particles */}
            {connectionState === "connected" && (
              <>
                <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-white rounded-full animate-particle-float opacity-80" />
                <div
                  className="absolute top-3/4 right-1/4 w-2 h-2 bg-accent rounded-full opacity-70"
                  style={{ animation: "particle-float 5s ease-in-out infinite 1s" }}
                />
                <div
                  className="absolute top-1/2 right-1/4 w-2.5 h-2.5 bg-secondary rounded-full opacity-60"
                  style={{ animation: "particle-float 7s ease-in-out infinite 2s" }}
                />
              </>
            )}
          </div>
        </button>
      </div>

      <GlassCard className="mb-6">
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-primary/20">
                <Sparkles className="w-4 h-4 text-primary" />
              </div>
              <span className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                Selected Server
              </span>
            </div>
            {connectionState === "connected" && (
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
                <span className="text-xs text-green-400 font-bold">ONLINE</span>
              </div>
            )}
          </div>

          <button
            onClick={() => setShowServerList(!showServerList)}
            disabled={connectionState === "connected"}
            className="w-full flex items-center justify-between p-5 rounded-2xl bg-gradient-to-br from-white/5 to-white/[0.02] hover:from-white/10 hover:to-white/5 transition-all duration-300 border border-white/5 hover:border-white/10 disabled:opacity-50 disabled:cursor-not-allowed group"
          >
            <div className="flex items-center gap-4">
              <div className="text-5xl drop-shadow-lg">{selectedServer.flag}</div>
              <div className="text-left">
                <div className="font-bold text-lg mb-1">
                  {selectedServer.game} - {selectedServer.name}
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                    <span className="text-accent font-semibold">{selectedServer.ping}ms</span>
                  </div>
                  <div className="text-muted-foreground">•</div>
                  <div className="text-muted-foreground">{selectedServer.players} players</div>
                </div>
              </div>
            </div>
            <ChevronDown
              className={`w-6 h-6 transition-transform duration-300 ${showServerList ? "rotate-180" : ""} group-hover:scale-110`}
            />
          </button>

          {showServerList && connectionState === "disconnected" && (
            <div className="mt-4 space-y-2 animate-in fade-in duration-300">
              {servers.map((server) => (
                <button
                  key={server.id}
                  onClick={() => {
                    setSelectedServer(server)
                    setShowServerList(false)
                  }}
                  className="w-full flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-200 border border-white/5 hover:border-primary/30 group"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-3xl group-hover:scale-110 transition-transform duration-200">
                      {server.flag}
                    </span>
                    <div className="text-left">
                      <div className="font-semibold text-sm mb-1">
                        {server.game} - {server.name}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span>{server.players} online</span>
                      </div>
                    </div>
                  </div>
                  <div
                    className={`px-3 py-1.5 rounded-full text-sm font-bold border ${
                      server.ping < 30
                        ? "bg-green-500/10 text-green-400 border-green-500/20"
                        : server.ping < 80
                          ? "bg-yellow-500/10 text-yellow-400 border-yellow-500/20"
                          : "bg-red-500/10 text-red-400 border-red-500/20"
                    }`}
                  >
                    {server.ping}ms
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </GlassCard>

      {connectionState === "connected" && (
        <GlassCard>
          <div className="p-5">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-xs text-muted-foreground mb-1 uppercase tracking-wide">Latency</div>
                <div className="text-2xl font-bold text-accent">{selectedServer.ping}ms</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground mb-1 uppercase tracking-wide">Boost</div>
                <div className="text-2xl font-bold text-green-400">+85%</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground mb-1 uppercase tracking-wide">Status</div>
                <div className="text-2xl font-bold text-primary">★★★★★</div>
              </div>
            </div>
          </div>
        </GlassCard>
      )}
    </div>
  )
}
