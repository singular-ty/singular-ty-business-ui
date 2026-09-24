"use client"

import { useState } from "react"
import { TechButton } from "@/components/ui/tech-button"
import { Badge } from "@/components/ui/badge"
import { StatusIndicator } from "@/components/ui/status-indicator"
import { ChevronDown, ChevronRight, Shield, Globe, Zap, Eye, Settings } from "lucide-react"
import type { FrameMetadata } from "@/types/signalframe"

interface ShadowRelayProps {
  frameId: string
  metadata: FrameMetadata
}

export function ShadowRelay({ frameId, metadata }: ShadowRelayProps) {
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    status: true,
    diagnostics: false,
    config: false,
    threats: false,
    profiles: false,
  })

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }))
  }

  const relayTypes = [
    { name: "VPN", status: "secure", latency: "45ms", country: "CH" },
    { name: "Tor", status: "secure", latency: "120ms", country: "DE" },
    { name: "ProxyChain", status: "warning", latency: "78ms", country: "NL" },
    { name: "Localhop", status: "secure", latency: "12ms", country: "US" },
    { name: "ObfsBridge", status: "secure", latency: "89ms", country: "SE" },
    { name: "MeshRelay", status: "compromised", latency: "156ms", country: "FR" },
  ]

  const threatFeeds = [
    { type: "Surveillance IPs", count: 1247, status: "active" },
    { type: "Adversary ASNs", count: 89, status: "active" },
    { type: "DNS Anomalies", count: 34, status: "warning" },
    { type: "Shodan Blacklist", count: 567, status: "active" },
  ]

  return (
    <div className="h-full overflow-y-auto bg-dark-100/20 border-l border-dark-300/30">
      <div className="p-3 border-b border-dark-300/30">
        <div className="font-mono text-xs uppercase tracking-wider text-dark-800 mb-1">SHADOWRELAY</div>
        <div className="text-xs text-dark-600">Anonymity & Relay Management</div>
      </div>

      <div className="p-3 space-y-3">
        {/* Relay Status Dashboard */}
        <div className="cyber-panel bg-dark-200/20 border border-dark-300/30 rounded-sm">
          <button
            onClick={() => toggleSection("status")}
            className="w-full flex items-center justify-between p-2 text-left"
          >
            <div className="flex items-center space-x-2">
              <Shield className="w-3 h-3 text-dark-700" />
              <span className="font-mono text-xs uppercase tracking-wider text-dark-800">Relay Status</span>
            </div>
            {expandedSections.status ? (
              <ChevronDown className="w-3 h-3 text-dark-600" />
            ) : (
              <ChevronRight className="w-3 h-3 text-dark-600" />
            )}
          </button>

          {expandedSections.status && (
            <div className="p-2 pt-0 space-y-2">
              {relayTypes.map((relay) => (
                <div key={relay.name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center space-x-2">
                    <StatusIndicator status={relay.status as "online" | "warning" | "offline"} size="sm" showPulse />
                    <span className="text-dark-800">{relay.name}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant="outline" className="text-xs">
                      {relay.country}
                    </Badge>
                    <span className="text-dark-600">{relay.latency}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Session Diagnostics */}
        <div className="cyber-panel bg-dark-200/20 border border-dark-300/30 rounded-sm">
          <button
            onClick={() => toggleSection("diagnostics")}
            className="w-full flex items-center justify-between p-2 text-left"
          >
            <div className="flex items-center space-x-2">
              <Zap className="w-3 h-3 text-dark-700" />
              <span className="font-mono text-xs uppercase tracking-wider text-dark-800">Diagnostics</span>
            </div>
            {expandedSections.diagnostics ? (
              <ChevronDown className="w-3 h-3 text-dark-600" />
            ) : (
              <ChevronRight className="w-3 h-3 text-dark-600" />
            )}
          </button>

          {expandedSections.diagnostics && (
            <div className="p-2 pt-0 space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-dark-600">IP Leak Test</span>
                <Badge variant="success" className="text-xs">
                  CLEAN
                </Badge>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-dark-600">DNS Leak Test</span>
                <Badge variant="success" className="text-xs">
                  CLEAN
                </Badge>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-dark-600">TLS Fingerprint</span>
                <Badge variant="warning" className="text-xs">
                  MISMATCH
                </Badge>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-dark-600">Risk Score</span>
                <Badge variant="info" className="text-xs">
                  LOW (2.3)
                </Badge>
              </div>
            </div>
          )}
        </div>

        {/* Config Panel */}
        <div className="cyber-panel bg-dark-200/20 border border-dark-300/30 rounded-sm">
          <button
            onClick={() => toggleSection("config")}
            className="w-full flex items-center justify-between p-2 text-left"
          >
            <div className="flex items-center space-x-2">
              <Settings className="w-3 h-3 text-dark-700" />
              <span className="font-mono text-xs uppercase tracking-wider text-dark-800">Config</span>
            </div>
            {expandedSections.config ? (
              <ChevronDown className="w-3 h-3 text-dark-600" />
            ) : (
              <ChevronRight className="w-3 h-3 text-dark-600" />
            )}
          </button>

          {expandedSections.config && (
            <div className="p-2 pt-0 space-y-2">
              <div className="space-y-1">
                <label className="text-xs text-dark-600">DNS Server</label>
                <select className="w-full bg-dark-300/30 border border-dark-400/30 rounded text-xs p-1 text-dark-800">
                  <option>DNSCrypt (Auto)</option>
                  <option>NextDNS</option>
                  <option>Quad9</option>
                  <option>Custom</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-xs text-dark-600">Exit Country</label>
                <select className="w-full bg-dark-300/30 border border-dark-400/30 rounded text-xs p-1 text-dark-800">
                  <option>Auto</option>
                  <option>Switzerland</option>
                  <option>Netherlands</option>
                  <option>Sweden</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-xs text-dark-600">Obfuscation</label>
                <select className="w-full bg-dark-300/30 border border-dark-400/30 rounded text-xs p-1 text-dark-800">
                  <option>obfs4</option>
                  <option>meek</option>
                  <option>shadow</option>
                  <option>disabled</option>
                </select>
              </div>
            </div>
          )}
        </div>

        {/* Threat Feed */}
        <div className="cyber-panel bg-dark-200/20 border border-dark-300/30 rounded-sm">
          <button
            onClick={() => toggleSection("threats")}
            className="w-full flex items-center justify-between p-2 text-left"
          >
            <div className="flex items-center space-x-2">
              <Eye className="w-3 h-3 text-dark-700" />
              <span className="font-mono text-xs uppercase tracking-wider text-dark-800">Threat Feed</span>
            </div>
            {expandedSections.threats ? (
              <ChevronDown className="w-3 h-3 text-dark-600" />
            ) : (
              <ChevronRight className="w-3 h-3 text-dark-600" />
            )}
          </button>

          {expandedSections.threats && (
            <div className="p-2 pt-0 space-y-2">
              {threatFeeds.map((feed) => (
                <div key={feed.type} className="flex items-center justify-between text-xs">
                  <span className="text-dark-800">{feed.type}</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-dark-600">{feed.count}</span>
                    <StatusIndicator status={feed.status as "online" | "warning" | "offline"} size="sm" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Stack Profiles */}
        <div className="cyber-panel bg-dark-200/20 border border-dark-300/30 rounded-sm">
          <button
            onClick={() => toggleSection("profiles")}
            className="w-full flex items-center justify-between p-2 text-left"
          >
            <div className="flex items-center space-x-2">
              <Globe className="w-3 h-3 text-dark-700" />
              <span className="font-mono text-xs uppercase tracking-wider text-dark-800">Profiles</span>
            </div>
            {expandedSections.profiles ? (
              <ChevronDown className="w-3 h-3 text-dark-600" />
            ) : (
              <ChevronRight className="w-3 h-3 text-dark-600" />
            )}
          </button>

          {expandedSections.profiles && (
            <div className="p-2 pt-0 space-y-2">
              <TechButton variant="outline" size="sm" className="w-full text-xs">
                Secure Comms
              </TechButton>
              <TechButton variant="outline" size="sm" className="w-full text-xs">
                Stealth Mode
              </TechButton>
              <TechButton variant="outline" size="sm" className="w-full text-xs">
                Speed Optimized
              </TechButton>
              <TechButton variant="primary" size="sm" className="w-full text-xs">
                Save Current
              </TechButton>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
