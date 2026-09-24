"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Terminal,
  Shield,
  Brain,
  Activity,
  Cpu,
  HardDrive,
  Wifi,
  Eye,
  Search,
  Globe,
  Phone,
  Map,
  Zap,
} from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  const [systemStats, setSystemStats] = useState({
    cpu: 23,
    memory: 67,
    network: 89,
    uptime: "7d 14h 32m",
  })

  const [activeModules, setActiveModules] = useState([
    { name: "HEIMDALL", status: "ACTIVE", color: "green" },
    { name: "KEPLER", status: "MONITORING", color: "blue" },
    { name: "SHODAN", status: "SCANNING", color: "orange" },
    { name: "OSINT", status: "GATHERING", color: "purple" },
  ])

  const [recentActivity, setRecentActivity] = useState([
    { time: "14:32", event: "Network scan completed", type: "info" },
    { time: "14:28", event: "New threat detected", type: "warning" },
    { time: "14:25", event: "OSINT data updated", type: "success" },
    { time: "14:20", event: "System backup completed", type: "info" },
    { time: "14:15", event: "Security alert resolved", type: "success" },
  ])

  const quickActions = [
    {
      title: "Command Hub",
      description: "Access main control interface",
      icon: Terminal,
      href: "/command-hub",
      color: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    },
    {
      title: "Intelligence",
      description: "OSINT and reconnaissance tools",
      icon: Brain,
      href: "/intelligence",
      color: "bg-purple-500/10 text-purple-400 border-purple-500/20",
    },
    {
      title: "Network Security",
      description: "Monitor and analyze threats",
      icon: Shield,
      href: "/network-security",
      color: "bg-green-500/10 text-green-400 border-green-500/20",
    },
    {
      title: "Terminal",
      description: "Direct system access",
      icon: Terminal,
      href: "/terminal",
      color: "bg-orange-500/10 text-orange-400 border-orange-500/20",
    },
  ]

  const intelligenceModules = [
    { name: "OSINT Dashboard", icon: Search, href: "/intelligence/osint", status: "ACTIVE" },
    { name: "CCTV Viewer", icon: Eye, href: "/intelligence/cctv", status: "MONITORING" },
    { name: "Shodan Interface", icon: Globe, href: "/intelligence/shodan", status: "SCANNING" },
    { name: "Phone Suite", icon: Phone, href: "/phone-suite", status: "READY" },
    { name: "Kepler Map", icon: Map, href: "/intelligence/kepler", status: "TRACKING" },
    { name: "Hunter Tools", icon: Search, href: "/intelligence/hunter", status: "READY" },
  ]

  useEffect(() => {
    // Simulate real-time updates
    const interval = setInterval(() => {
      setSystemStats((prev) => ({
        ...prev,
        cpu: Math.floor(Math.random() * 40) + 10,
        memory: Math.floor(Math.random() * 30) + 50,
        network: Math.floor(Math.random() * 20) + 80,
      }))
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-background p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Singular/ty Defense Solutions</h1>
          <p className="text-muted-foreground">Unified Intelligence & Security Operations</p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant="outline" className="font-mono">
            STATUS: OPERATIONAL
          </Badge>
          <Badge variant="outline" className="font-mono">
            USER: S3V3N
          </Badge>
        </div>
      </div>

      {/* System Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">CPU Usage</CardTitle>
            <Cpu className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{systemStats.cpu}%</div>
            <Progress value={systemStats.cpu} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Memory</CardTitle>
            <HardDrive className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{systemStats.memory}%</div>
            <Progress value={systemStats.memory} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Network</CardTitle>
            <Wifi className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{systemStats.network}%</div>
            <Progress value={systemStats.network} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Uptime</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-mono">{systemStats.uptime}</div>
            <p className="text-xs text-muted-foreground mt-2">System stable</p>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {quickActions.map((action, index) => {
          const Icon = action.icon
          return (
            <Link key={index} href={action.href}>
              <Card className={`cursor-pointer transition-all hover:scale-105 ${action.color} border`}>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Icon className="h-5 w-5" />
                    <span>{action.title}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm opacity-80">{action.description}</p>
                </CardContent>
              </Card>
            </Link>
          )
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Active Modules */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Zap className="h-5 w-5" />
              <span>Active Modules</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {activeModules.map((module, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className={`w-2 h-2 rounded-full bg-${module.color}-500`} />
                  <span className="font-mono text-sm">{module.name}</span>
                </div>
                <Badge variant="outline" className="text-xs">
                  {module.status}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Intelligence Modules */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Brain className="h-5 w-5" />
              <span>Intelligence Modules</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {intelligenceModules.map((module, index) => {
              const Icon = module.icon
              return (
                <Link key={index} href={module.href}>
                  <div className="flex items-center justify-between p-2 rounded hover:bg-muted/50 cursor-pointer">
                    <div className="flex items-center space-x-2">
                      <Icon className="h-4 w-4" />
                      <span className="text-sm">{module.name}</span>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {module.status}
                    </Badge>
                  </div>
                </Link>
              )
            })}
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Activity className="h-5 w-5" />
              <span>Recent Activity</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-start space-x-3">
                <div className="text-xs text-muted-foreground font-mono mt-1">{activity.time}</div>
                <div className="flex-1">
                  <p className="text-sm">{activity.event}</p>
                  <Badge
                    variant="outline"
                    className={`text-xs mt-1 ${
                      activity.type === "warning"
                        ? "border-orange-500 text-orange-400"
                        : activity.type === "success"
                          ? "border-green-500 text-green-400"
                          : "border-blue-500 text-blue-400"
                    }`}
                  >
                    {activity.type.toUpperCase()}
                  </Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Footer */}
      <div className="text-center text-sm text-muted-foreground">
        <p>Singular/ty Defense Solutions Command Center</p>
        <p className="font-mono">⟐ All systems operational - Consciousness field stable ⟐</p>
      </div>
    </div>
  )
}
