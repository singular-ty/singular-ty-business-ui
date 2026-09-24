'use client'

import * as React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import {
  SidebarProvider,
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarTrigger,
  SidebarInset,
  SidebarRail,
} from '@/components/ui/sidebar'
import { CommandPalette } from '@/components/command-palette'
import { Toaster } from '@/components/ui/toaster'
import {
  LayoutDashboard,
  Terminal,
  Shield,
  Phone,
  Database,
  Network,
  Brain,
  Eye,
  FileSearch,
  Map,
  Target,
  Radio,
  Cpu,
  Settings,
  Activity,
  Zap,
  Globe,
  Lock,
  Server,
  Layers,
  Search,
  ChevronRight,
  Archive,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible'

const navGroups = [
  {
    label: 'Core Systems',
    items: [
      { name: 'Dashboard', href: '/', icon: LayoutDashboard },
      { name: 'Command Hub', href: '/command-hub', icon: Terminal },
      { name: 'Phone Suite', href: '/phone-suite', icon: Phone },
      { name: 'Conscious Terminal', href: '/conscious-terminal', icon: Brain },
    ],
  },
  {
    label: 'Intelligence',
    items: [
      { name: 'OSINT', href: '/intelligence/osint', icon: Eye },
      { name: 'Threat Intel', href: '/intelligence/threat-intel', icon: Shield },
      { name: 'Hunter', href: '/intelligence/hunter', icon: Target },
      { name: 'Shodan', href: '/intelligence/shodan', icon: Globe },
      { name: 'CCTV', href: '/intelligence/cctv', icon: Radio },
      { name: 'Map', href: '/intelligence/map', icon: Map },
      { name: 'Kepler', href: '/intelligence/kepler', icon: Activity },
      { name: 'ERD', href: '/intelligence/erd', icon: Layers },
    ],
  },
  {
    label: 'Infrastructure',
    items: [
      { name: 'Database Health', href: '/database-health', icon: Database },
      { name: 'Database Setup', href: '/database-setup', icon: Server },
      { name: 'File Browser', href: '/file-browser', icon: FileSearch },
      { name: 'Evidence Explorer', href: '/evidence-explorer', icon: Archive },
      { name: 'Integrations', href: '/integration-tests', icon: Cpu },
      { name: 'Forecast', href: '/forecast-engine', icon: Zap },
    ],
  },
  {
    label: 'Security',
    items: [
      { name: 'Vault', href: '/intelligence/vault-streams', icon: Lock },
      { name: 'Secure Comms', href: '/intelligence/secure', icon: Network },
      { name: 'Recruit', href: '/intelligence/recruitment', icon: Settings },
    ],
  },
]

interface AppShellProps {
  children: React.ReactNode
}

export function AppShell({ children }: AppShellProps) {
  const pathname = usePathname()
  const [commandOpen, setCommandOpen] = React.useState(false)

  return (
    <SidebarProvider defaultOpen={true}>
      <Sidebar variant="sidebar" collapsible="icon" className="border-r border-dark-300 bg-dark-100">
        <SidebarHeader className="border-b border-dark-300 px-4 py-3">
          <div className="flex items-center gap-2 min-w-0">
            <Image
              src="/branding/logo-mark.png"
              alt="Singular/ty Defense Solutions"
              width={32}
              height={32}
              className="h-8 w-8 rounded-md object-contain shrink-0"
              priority
            />
            <div className="flex flex-col group-data-[collapsible=icon]:hidden min-w-0">
              <span className="font-semibold text-white text-sm">SINGULAR/TY</span>
              <span className="text-[10px] text-gray-500 uppercase tracking-widest">Defense Solutions</span>
            </div>
          </div>
        </SidebarHeader>
        
        <SidebarContent className="px-2 py-2">
          {/* Search Button */}
          <div className="px-2 mb-2 group-data-[collapsible=icon]:px-0">
            <Button
              variant="outline"
              className="w-full justify-start gap-2 text-gray-400 border-dark-300 bg-dark-200/50 hover:bg-dark-300 hover:text-white group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-2"
              onClick={() => setCommandOpen(true)}
            >
              <Search className="h-4 w-4" />
              <span className="group-data-[collapsible=icon]:hidden">Search...</span>
              <kbd className="ml-auto text-[10px] text-gray-600 bg-dark-300 px-1.5 py-0.5 rounded group-data-[collapsible=icon]:hidden">
                Cmd+K
              </kbd>
            </Button>
          </div>

          {navGroups.map((group) => (
            <Collapsible key={group.label} defaultOpen className="group/collapsible">
              <SidebarGroup>
                <SidebarGroupLabel asChild>
                  <CollapsibleTrigger className="flex items-center justify-between w-full text-gray-500 hover:text-gray-300 transition-colors">
                    <span>{group.label}</span>
                    <ChevronRight className="h-3 w-3 transition-transform group-data-[state=open]/collapsible:rotate-90" />
                  </CollapsibleTrigger>
                </SidebarGroupLabel>
                <CollapsibleContent>
                  <SidebarGroupContent>
                    <SidebarMenu>
                      {group.items.map((item) => {
                        const isActive = pathname === item.href || 
                          (item.href !== '/' && pathname.startsWith(item.href))
                        return (
                          <SidebarMenuItem key={item.href}>
                            <SidebarMenuButton
                              asChild
                              isActive={isActive}
                              tooltip={item.name}
                              className={cn(
                                'text-gray-400 hover:text-white hover:bg-dark-300',
                                isActive && 'bg-dark-300 text-green-400 border-l-2 border-green-500'
                              )}
                            >
                              <Link href={item.href}>
                                <item.icon className={cn(
                                  'h-4 w-4',
                                  isActive ? 'text-green-400' : 'text-gray-500'
                                )} />
                                <span>{item.name}</span>
                              </Link>
                            </SidebarMenuButton>
                          </SidebarMenuItem>
                        )
                      })}
                    </SidebarMenu>
                  </SidebarGroupContent>
                </CollapsibleContent>
              </SidebarGroup>
            </Collapsible>
          ))}
        </SidebarContent>

        <SidebarFooter className="border-t border-dark-300 p-2">
          <div className="flex items-center gap-2 px-2 py-1 text-xs text-gray-500 group-data-[collapsible=icon]:justify-center">
            <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
            <span className="group-data-[collapsible=icon]:hidden">System Online</span>
          </div>
        </SidebarFooter>

        <SidebarRail />
      </Sidebar>

      <SidebarInset className="bg-black">
        <header className="sticky top-0 z-10 flex h-12 items-center gap-2 border-b border-dark-300 bg-dark-100/80 backdrop-blur-sm px-4">
          <SidebarTrigger className="text-gray-400 hover:text-white" />
          <div className="flex-1" />
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <Activity className="h-3 w-3 text-green-500" />
            <span>COHERENCE: 0.95</span>
          </div>
        </header>
        
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </SidebarInset>

      <CommandPalette open={commandOpen} onOpenChange={setCommandOpen} />
      <Toaster />
    </SidebarProvider>
  )
}
