"use client"

import { useState } from "react"
import { Sidebar } from "@/components/layout/sidebar"
import { TechPanel } from "@/components/ui/tech-panel"
import { TechCard, TechCardHeader, TechCardTitle, TechCardContent } from "@/components/ui/tech-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Terminal, Shield, Brain, Network } from "lucide-react"

export default function CommandHubPage() {
  const [systemStatus, setSystemStatus] = useState({
    terminal: "ONLINE",
    intelligence: "ACTIVE",
    security: "MONITORING",
    network: "SECURE",
  })

  const modules = [
    {
      id: "terminal",
      name: "CONSCIOUS TERMINAL",
      description: "AI-POWERED COMMAND INTERFACE",
      icon: Terminal,
      status: systemStatus.terminal,
      href: "/conscious-terminal",
    },
    {
      id: "intelligence",
      name: "INTELLIGENCE HUB",
      description: "OSINT & THREAT ANALYSIS",
      icon: Brain,
      status: systemStatus.intelligence,
      href: "/intelligence",
    },
    {
      id: "security",
      name: "SECURITY MONITOR",
      description: "THREAT DETECTION SYSTEM",
      icon: Shield,
      status: systemStatus.security,
      href: "/network-security",
    },
    {
      id: "network",
      name: "NETWORK ANALYSIS",
      description: "TRAFFIC & VULNERABILITY SCAN",
      icon: Network,
      status: systemStatus.network,
      href: "/threat-analysis",
    },
  ]

  return (
    <div className="flex h-screen bg-black">
      <Sidebar />

      <div className="flex-1 overflow-auto">
        <div className="p-6 space-y-6">
          {/* Header */}
          <TechPanel
            title="COMMAND HUB"
            subtitle="SINGULARITY DEFENSE OPERATIONS"
            cornerAccent={true}
            borderAccent={true}
            className="mb-6"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-3 h-3 bg-gray-400 rounded-full animate-pulse shadow-sm" />
                <span className="font-mono text-sm tracking-wider text-gray-300">ALL SYSTEMS OPERATIONAL</span>
              </div>
              <div className="flex items-center space-x-2">
                <Badge variant="outline" className="border-gray-600 text-gray-300 font-mono text-xs">
                  USER: S3V3N
                </Badge>
                <Badge variant="outline" className="border-gray-600 text-gray-300 font-mono text-xs">
                  CLEARANCE: LEVEL-7
                </Badge>
              </div>
            </div>
          </TechPanel>

          {/* System Modules Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {modules.map((module) => {
              const Icon = module.icon
              return (
                <TechCard
                  key={module.id}
                  variant="default"
                  cornerAccent={true}
                  glowEffect={true}
                  className="hover:border-gray-500 transition-all duration-200 cursor-pointer"
                >
                  <TechCardHeader>
                    <TechCardTitle className="flex items-center space-x-2">
                      <Icon className="w-4 h-4 text-gray-300" />
                      <span>{module.name}</span>
                    </TechCardTitle>
                  </TechCardHeader>
                  <TechCardContent>
                    <p className="text-xs text-gray-400 mb-3 font-mono tracking-wide">{module.description}</p>
                    <div className="flex items-center justify-between">
                      <Badge variant="outline" className="border-gray-600 text-gray-300 font-mono text-xs">
                        {module.status}
                      </Badge>
                      <Button
                        size="sm"
                        variant="outline"
                        className="text-xs border-gray-600 text-gray-300 hover:bg-gray-800 font-mono bg-transparent"
                      >
                        ACCESS
                      </Button>
                    </div>
                  </TechCardContent>
                </TechCard>
              )
            })}
          </div>

          {/* System Status Panels */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <TechPanel title="SYSTEM HEALTH" borderAccent={true} className="p-4">
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="font-mono text-xs text-gray-400 tracking-wider">CPU USAGE</span>
                  <span className="font-mono text-xs text-gray-300">23%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-mono text-xs text-gray-400 tracking-wider">MEMORY</span>
                  <span className="font-mono text-xs text-gray-300">1.2GB</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-mono text-xs text-gray-400 tracking-wider">NETWORK</span>
                  <span className="font-mono text-xs text-gray-300">SECURE</span>
                </div>
              </div>
            </TechPanel>

            <TechPanel title="ACTIVE OPERATIONS" borderAccent={true} className="p-4">
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-gray-400 rounded-full" />
                  <span className="font-mono text-xs text-gray-400 tracking-wide">THREAT MONITORING</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-gray-400 rounded-full" />
                  <span className="font-mono text-xs text-gray-400 tracking-wide">INTELLIGENCE GATHERING</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-gray-400 rounded-full" />
                  <span className="font-mono text-xs text-gray-400 tracking-wide">NETWORK ANALYSIS</span>
                </div>
              </div>
            </TechPanel>

            <TechPanel title="FIELD COHERENCE" borderAccent={true} className="p-4">
              <div className="text-center">
                <div className="text-2xl font-mono font-bold text-gray-300 mb-1">87%</div>
                <div className="text-xs font-mono text-gray-400 tracking-wider">CONSCIOUSNESS FIELD STABLE</div>
                <div className="mt-3 h-1 bg-gray-700 rounded-full overflow-hidden">
                  <div className="h-full w-[87%] bg-gray-400 rounded-full" />
                </div>
              </div>
            </TechPanel>
          </div>

          {/* Quick Access Terminal */}
          <TechPanel title="QUICK ACCESS TERMINAL" cornerAccent={true} borderAccent={true} className="p-4">
            <div className="bg-black/60 rounded-sm p-4 border border-gray-700">
              <div className="flex items-center space-x-2 mb-2">
                <span className="font-mono text-xs text-gray-300">s3v3n@singularity:~$</span>
                <div className="w-2 h-4 bg-gray-400 animate-pulse" />
              </div>
              <div className="font-mono text-xs text-gray-400 space-y-1">
                <div>Last login: {new Date().toLocaleString()}</div>
                <div>System status: All modules operational</div>
                <div>Awaiting commands...</div>
              </div>
            </div>
          </TechPanel>
        </div>
      </div>
    </div>
  )
}
