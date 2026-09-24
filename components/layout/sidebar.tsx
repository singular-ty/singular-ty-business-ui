"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"
import {
  Home,
  Terminal,
  Brain,
  Shield,
  Eye,
  Search,
  Globe,
  Phone,
  Map,
  Database,
  Settings,
  ChevronLeft,
  ChevronRight,
  Activity,
  Archive,
} from "lucide-react"

interface SidebarProps {
  className?: string
}

export function Sidebar({ className }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false)
  const pathname = usePathname()

  const navigation = [
    {
      title: "Dashboard",
      href: "/",
      icon: Home,
      badge: null,
    },
    {
      title: "Command Hub",
      href: "/command-hub",
      icon: Terminal,
      badge: "ACTIVE",
    },
    {
      title: "Intelligence",
      href: "/intelligence",
      icon: Brain,
      badge: null,
      children: [
        { title: "OSINT Dashboard", href: "/intelligence/osint", icon: Search },
        { title: "CCTV Viewer", href: "/intelligence/cctv", icon: Eye },
        { title: "Shodan Interface", href: "/intelligence/shodan", icon: Globe },
        { title: "Hunter Tools", href: "/intelligence/hunter", icon: Search },
        { title: "Kepler Map", href: "/intelligence/kepler", icon: Map },
        { title: "Signal Intelligence", href: "/intelligence/sigint", icon: Activity },
        { title: "Threat Intel", href: "/intelligence/threat-intel", icon: Shield },
      ],
    },
    {
      title: "Network Security",
      href: "/network-security",
      icon: Shield,
      badge: "MONITORING",
    },
    {
      title: "Terminal",
      href: "/terminal",
      icon: Terminal,
      badge: null,
    },
    {
      title: "Phone Suite",
      href: "/phone-suite",
      icon: Phone,
      badge: "READY",
    },
    {
      title: "Evidence Explorer",
      href: "/evidence-explorer",
      icon: Archive,
      badge: "EVIDENCE",
    },
    {
      title: "Database",
      href: "/database-health",
      icon: Database,
      badge: null,
    },
    {
      title: "Settings",
      href: "/settings",
      icon: Settings,
      badge: null,
    },
  ]

  return (
    <div
      className={cn(
        "flex flex-col h-full bg-card border-r border-border transition-all duration-300",
        collapsed ? "w-16" : "w-64",
        className,
      )}
    >
      {/* Header — Singular/ty Defense Solutions */}
      <div className="flex items-center justify-between p-4 border-b border-border gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <Image
            src="/branding/logo-mark.png"
            alt="Singular/ty Defense Solutions"
            width={collapsed ? 28 : 36}
            height={collapsed ? 28 : 36}
            className="rounded-md object-contain shrink-0"
            priority
          />
          {!collapsed && (
            <div className="min-w-0">
              <h2 className="text-sm font-semibold leading-tight truncate">Singular/ty Defense</h2>
              <p className="text-[10px] text-muted-foreground uppercase tracking-widest">Solutions</p>
            </div>
          )}
        </div>
        <Button variant="ghost" size="sm" onClick={() => setCollapsed(!collapsed)} className="h-8 w-8 p-0 shrink-0">
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>

      {/* Navigation */}
      <ScrollArea className="flex-1 px-2 py-4">
        <nav className="space-y-2">
          {navigation.map((item, index) => (
            <div key={index}>
              <Link href={item.href}>
                <Button
                  variant={pathname === item.href ? "secondary" : "ghost"}
                  className={cn("w-full justify-start", collapsed && "px-2")}
                >
                  <item.icon className={cn("h-4 w-4", !collapsed && "mr-2")} />
                  {!collapsed && (
                    <>
                      <span className="flex-1 text-left">{item.title}</span>
                      {item.badge && (
                        <Badge variant="outline" className="text-xs">
                          {item.badge}
                        </Badge>
                      )}
                    </>
                  )}
                </Button>
              </Link>

              {/* Sub-navigation */}
              {!collapsed && item.children && pathname.startsWith(item.href) && (
                <div className="ml-6 mt-2 space-y-1">
                  {item.children.map((child, childIndex) => (
                    <Link key={childIndex} href={child.href}>
                      <Button
                        variant={pathname === child.href ? "secondary" : "ghost"}
                        size="sm"
                        className="w-full justify-start"
                      >
                        <child.icon className="h-3 w-3 mr-2" />
                        <span className="text-xs">{child.title}</span>
                      </Button>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      </ScrollArea>

      {/* Footer */}
      {!collapsed && (
        <div className="p-4 border-t border-border">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-xs text-muted-foreground font-mono">SYSTEM ONLINE</span>
          </div>
          <div className="text-xs text-muted-foreground mt-1">Consciousness Field: 87%</div>
        </div>
      )}
    </div>
  )
}
