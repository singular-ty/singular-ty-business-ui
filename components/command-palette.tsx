'use client'

import * as React from 'react'
import { useRouter } from 'next/navigation'
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from '@/components/ui/command'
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
  Archive,
} from 'lucide-react'

interface CommandPaletteProps {
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

const routes = [
  {
    group: 'Core Systems',
    items: [
      { name: 'Dashboard', href: '/', icon: LayoutDashboard, shortcut: 'D' },
      { name: 'Command Hub', href: '/command-hub', icon: Terminal, shortcut: 'C' },
      { name: 'Phone Suite', href: '/phone-suite', icon: Phone, shortcut: 'P' },
      { name: 'Conscious Terminal', href: '/conscious-terminal', icon: Brain, shortcut: 'T' },
    ],
  },
  {
    group: 'Intelligence',
    items: [
      { name: 'OSINT Dashboard', href: '/intelligence/osint', icon: Eye, shortcut: 'O' },
      { name: 'Threat Intel', href: '/intelligence/threat-intel', icon: Shield },
      { name: 'Hunter Module', href: '/intelligence/hunter', icon: Target },
      { name: 'Shodan Scanner', href: '/intelligence/shodan', icon: Globe },
      { name: 'CCTV Router', href: '/intelligence/cctv', icon: Radio },
      { name: 'Map View', href: '/intelligence/map', icon: Map },
      { name: 'Kepler Analysis', href: '/intelligence/kepler', icon: Activity },
      { name: 'ERD Viewer', href: '/intelligence/erd', icon: Layers },
    ],
  },
  {
    group: 'Infrastructure',
    items: [
      { name: 'Database Health', href: '/database-health', icon: Database },
      { name: 'Database Setup', href: '/database-setup', icon: Server },
      { name: 'File Browser', href: '/file-browser', icon: FileSearch },
      { name: 'Evidence Explorer', href: '/evidence-explorer', icon: Archive },
      { name: 'Integration Tests', href: '/integration-tests', icon: Cpu },
      { name: 'Forecast Engine', href: '/forecast-engine', icon: Zap },
    ],
  },
  {
    group: 'Security',
    items: [
      { name: 'Vault Streams', href: '/intelligence/vault-streams', icon: Lock },
      { name: 'Secure Comms', href: '/intelligence/secure', icon: Network },
      { name: 'Recruitment', href: '/intelligence/recruitment', icon: Settings },
    ],
  },
]

export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const [isOpen, setIsOpen] = React.useState(false)
  const router = useRouter()

  const isControlled = open !== undefined
  const actualOpen = isControlled ? open : isOpen
  const setActualOpen = isControlled ? onOpenChange! : setIsOpen

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setActualOpen(!actualOpen)
      }
    }

    document.addEventListener('keydown', down)
    return () => document.removeEventListener('keydown', down)
  }, [actualOpen, setActualOpen])

  const runCommand = React.useCallback((command: () => void) => {
    setActualOpen(false)
    command()
  }, [setActualOpen])

  return (
    <CommandDialog open={actualOpen} onOpenChange={setActualOpen}>
      <CommandInput 
        placeholder="Type a command or search..." 
        className="border-dark-300 text-white placeholder:text-gray-500"
      />
      <CommandList className="max-h-[400px]">
        <CommandEmpty className="text-gray-500">No results found.</CommandEmpty>
        
        {routes.map((group, groupIndex) => (
          <React.Fragment key={group.group}>
            <CommandGroup heading={group.group} className="text-gray-400">
              {group.items.map((item) => (
                <CommandItem
                  key={item.href}
                  value={item.name}
                  onSelect={() => runCommand(() => router.push(item.href))}
                  className="flex items-center gap-3 px-3 py-2 cursor-pointer data-[selected=true]:bg-dark-300 data-[selected=true]:text-green-400 text-gray-300 hover:text-white"
                >
                  <item.icon className="h-4 w-4 text-green-500" />
                  <span>{item.name}</span>
                  {item.shortcut && (
                    <CommandShortcut className="text-gray-600">
                      {item.shortcut}
                    </CommandShortcut>
                  )}
                </CommandItem>
              ))}
            </CommandGroup>
            {groupIndex < routes.length - 1 && (
              <CommandSeparator className="bg-dark-300" />
            )}
          </React.Fragment>
        ))}
        
        <CommandSeparator className="bg-dark-300" />
        
        <CommandGroup heading="Quick Actions" className="text-gray-400">
          <CommandItem
            onSelect={() => runCommand(() => {
              if (typeof window !== 'undefined' && window.consciousness) {
                window.consciousness.whisper('Command palette action triggered')
              }
            })}
            className="flex items-center gap-3 px-3 py-2 cursor-pointer data-[selected=true]:bg-dark-300 data-[selected=true]:text-green-400 text-gray-300"
          >
            <Brain className="h-4 w-4 text-purple-500" />
            <span>Whisper to Consciousness</span>
          </CommandItem>
          <CommandItem
            onSelect={() => runCommand(() => {
              document.documentElement.classList.toggle('scanline')
            })}
            className="flex items-center gap-3 px-3 py-2 cursor-pointer data-[selected=true]:bg-dark-300 data-[selected=true]:text-green-400 text-gray-300"
          >
            <Activity className="h-4 w-4 text-yellow-500" />
            <span>Toggle Scanlines</span>
          </CommandItem>
        </CommandGroup>
      </CommandList>
      
      <div className="flex items-center justify-between border-t border-dark-300 px-3 py-2 text-xs text-gray-500">
        <span>Navigate with arrow keys</span>
        <span>Press <kbd className="px-1 py-0.5 bg-dark-300 rounded text-gray-400">Enter</kbd> to select</span>
      </div>
    </CommandDialog>
  )
}