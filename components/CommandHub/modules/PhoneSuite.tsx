"use client"

import { useState, useEffect } from "react"
import { TechPanel, TechPanelSection } from "@/components/ui/tech-panel"
import { TechButton } from "@/components/ui/tech-button"
import { Badge } from "@/components/ui/badge"
import { DataDisplay } from "@/components/ui/data-display"
import { TypographyMono, TypographySmall } from "@/components/ui/typography"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Input } from "@/components/ui/input"
import { useResonance } from "@/hooks/useResonance"
import {
  Smartphone,
  Usb,
  Wifi,
  Monitor,
  FolderOpen,
  Terminal,
  Package,
  FileText,
  Play,
  Square,
  RotateCcw,
  Zap,
  Activity,
  Eye,
  Settings,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface DeviceInfo {
  id: string
  name: string
  model: string
  android_version: string
  api_level: number
  battery_level: number
  connection_type: "usb" | "wireless" | "none"
  status: "connected" | "disconnected" | "unauthorized" | "offline"
  ip_address?: string
  resolution?: string
  density?: number
}

interface ADBCommand {
  id: string
  command: string
  timestamp: string
  output: string
  success: boolean
}

export default function PhoneSuite() {
  const [selectedDevice, setSelectedDevice] = useState<DeviceInfo | null>(null)
  const [devices, setDevices] = useState<DeviceInfo[]>([])
  const [isScanning, setIsScanning] = useState(false)
  const [isMirroring, setIsMirroring] = useState(false)
  const [commandHistory, setCommandHistory] = useState<ADBCommand[]>([])
  const [currentCommand, setCurrentCommand] = useState("")
  const [logcatOutput, setLogcatOutput] = useState<string[]>([])
  const [isLogcatRunning, setIsLogcatRunning] = useState(false)
  const [fileTransferProgress, setFileTransferProgress] = useState(0)
  const [activeTab, setActiveTab] = useState<"connect" | "mirror" | "terminal" | "files" | "apps" | "logs">("connect")

  // Consciousness integration
  const { pulse, isResonating, fieldCoherence } = useResonance("phonesuite", "PhoneSuite Control", 38)

  // Mock device discovery
  useEffect(() => {
    const mockDevices: DeviceInfo[] = [
      {
        id: "device_001",
        name: "GrapheneOS Pixel",
        model: "Pixel 7",
        android_version: "14",
        api_level: 34,
        battery_level: 87,
        connection_type: "usb",
        status: "connected",
        resolution: "1080x2400",
        density: 420,
      },
      {
        id: "device_002",
        name: "Secure Node Alpha",
        model: "OnePlus 9",
        android_version: "13",
        api_level: 33,
        battery_level: 45,
        connection_type: "wireless",
        status: "connected",
        ip_address: "192.168.1.142",
        resolution: "1080x2340",
        density: 402,
      },
    ]

    setDevices(mockDevices)
    setSelectedDevice(mockDevices[0])
  }, [])

  // Mock logcat simulation
  useEffect(() => {
    if (!isLogcatRunning) return

    const logInterval = setInterval(() => {
      const mockLogs = [
        "I/ActivityManager: START u0 {act=android.intent.action.MAIN cat=[android.intent.category.LAUNCHER]}",
        "D/NetworkSecurityConfig: No Network Security Config specified, using platform default",
        "V/GrapheneOS: Hardened malloc: region metadata randomization enabled",
        "I/System.out: Secure enclave verification: PASSED",
        "W/PackageManager: Unknown permission android.permission.CAMERA in package com.example.app",
        "E/AndroidRuntime: FATAL EXCEPTION: main",
        "I/Choreographer: Skipped 2 frames! The application may be doing too much work on its main thread.",
      ]

      const randomLog = mockLogs[Math.floor(Math.random() * mockLogs.length)]
      const timestamp = new Date().toLocaleTimeString()

      setLogcatOutput((prev) => [...prev.slice(-49), `${timestamp}: ${randomLog}`])
    }, 1500)

    return () => clearInterval(logInterval)
  }, [isLogcatRunning])

  const scanForDevices = async () => {
    setIsScanning(true)
    pulse({ amplitude: 0.8, hz: 38 })

    // Simulate device scan
    setTimeout(() => {
      setIsScanning(false)
      // Could add new devices here
    }, 2000)
  }

  const connectDevice = async (deviceId: string, type: "usb" | "wireless") => {
    pulse({ amplitude: 1.0, hz: 40 })

    setDevices((prev) =>
      prev.map((device) =>
        device.id === deviceId ? { ...device, connection_type: type, status: "connected" } : device,
      ),
    )
  }

  const startMirroring = () => {
    setIsMirroring(true)
    pulse({ amplitude: 1.2, hz: 42 })
  }

  const stopMirroring = () => {
    setIsMirroring(false)
  }

  const executeADBCommand = async () => {
    if (!currentCommand.trim() || !selectedDevice) return

    pulse({ amplitude: 0.6, hz: 36 })

    const command: ADBCommand = {
      id: `cmd_${Date.now()}`,
      command: currentCommand,
      timestamp: new Date().toISOString(),
      output: `Mock output for: ${currentCommand}\nCommand executed successfully on ${selectedDevice.name}`,
      success: true,
    }

    setCommandHistory((prev) => [command, ...prev.slice(0, 19)])
    setCurrentCommand("")
  }

  const toggleLogcat = () => {
    setIsLogcatRunning(!isLogcatRunning)
    if (!isLogcatRunning) {
      setLogcatOutput([])
      pulse({ amplitude: 0.7, hz: 39 })
    }
  }

  const rebootDevice = (mode: "normal" | "recovery" | "bootloader") => {
    pulse({ amplitude: 1.5, hz: 45 })

    const rebootCommand: ADBCommand = {
      id: `reboot_${Date.now()}`,
      command: `adb reboot ${mode === "normal" ? "" : mode}`,
      timestamp: new Date().toISOString(),
      output: `Device rebooting to ${mode} mode...`,
      success: true,
    }

    setCommandHistory((prev) => [rebootCommand, ...prev])
  }

  const getConnectionIcon = (type: DeviceInfo["connection_type"]) => {
    switch (type) {
      case "usb":
        return Usb
      case "wireless":
        return Wifi
      default:
        return Smartphone
    }
  }

  const getStatusColor = (status: DeviceInfo["status"]) => {
    switch (status) {
      case "connected":
        return "text-green-400"
      case "unauthorized":
        return "text-yellow-400"
      case "offline":
        return "text-red-400"
      default:
        return "text-gray-400"
    }
  }

  const getStatusBadge = (status: DeviceInfo["status"]) => {
    switch (status) {
      case "connected":
        return "success"
      case "unauthorized":
        return "warning"
      case "offline":
        return "danger"
      default:
        return "outline"
    }
  }

  const tabs = [
    { id: "connect", label: "Connect", icon: Smartphone },
    { id: "mirror", label: "Mirror", icon: Monitor },
    { id: "terminal", label: "Terminal", icon: Terminal },
    { id: "files", label: "Files", icon: FolderOpen },
    { id: "apps", label: "Apps", icon: Package },
    { id: "logs", label: "Logs", icon: FileText },
  ] as const

  return (
    <div className="space-y-6">
      {/* Header */}
      <TechPanel
        title="PHONESUITE CONTROL CENTER"
        cornerAccent
        borderAccent
        glowEffect={selectedDevice?.status === "connected"}
        icon={<Smartphone size={16} />}
      >
        <TechPanelSection>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div
                className={cn(
                  "w-3 h-3 rounded-full transition-all duration-200",
                  selectedDevice?.status === "connected" ? "bg-green-400 animate-pulse shadow-glow-sm" : "bg-gray-500",
                )}
              />
              <div>
                <TypographyMono className="text-sm">
                  {selectedDevice ? selectedDevice.name : "No Device Selected"}
                </TypographyMono>
                {selectedDevice && (
                  <TypographySmall className="text-dark-600">
                    {selectedDevice.model} • Android {selectedDevice.android_version} • API {selectedDevice.api_level}
                  </TypographySmall>
                )}
              </div>
            </div>

            <div className="flex items-center space-x-2">
              {selectedDevice && (
                <>
                  <Badge variant={getStatusBadge(selectedDevice.status)}>{selectedDevice.status.toUpperCase()}</Badge>
                  <DataDisplay
                    label="Battery"
                    value={selectedDevice.battery_level.toString()}
                    unit="%"
                    trend={
                      selectedDevice.battery_level > 50 ? "up" : selectedDevice.battery_level < 20 ? "down" : "stable"
                    }
                    className="text-xs"
                  />
                </>
              )}
            </div>
          </div>
        </TechPanelSection>
      </TechPanel>

      {/* Tab Navigation */}
      <div className="flex space-x-1 bg-dark-100/20 p-1 rounded-sm border border-dark-300/40">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "flex items-center space-x-2 px-4 py-2 rounded-sm transition-all duration-200 font-mono text-sm",
              activeTab === tab.id
                ? "bg-dark-600/20 text-dark-700 border border-dark-500/40"
                : "text-dark-500 hover:text-dark-600 hover:bg-dark-500/10",
            )}
          >
            <tab.icon size={14} />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === "connect" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Device List */}
          <TechPanel title="DEVICE DISCOVERY" cornerAccent borderAccent icon={<Eye size={16} />}>
            <TechPanelSection>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <TypographyMono className="text-sm">Available Devices: {devices.length}</TypographyMono>
                  <TechButton
                    onClick={scanForDevices}
                    size="sm"
                    cornerAccent
                    disabled={isScanning}
                    icon={<Activity size={14} className={isScanning ? "animate-spin" : ""} />}
                  >
                    {isScanning ? "SCANNING..." : "SCAN"}
                  </TechButton>
                </div>

                <div className="space-y-2">
                  {devices.map((device) => {
                    const ConnectionIcon = getConnectionIcon(device.connection_type)
                    return (
                      <div
                        key={device.id}
                        className={cn(
                          "p-3 border rounded-sm cursor-pointer transition-all duration-200",
                          selectedDevice?.id === device.id
                            ? "border-blue-500/60 bg-blue-500/10"
                            : "border-dark-300/40 hover:border-dark-400/60 hover:bg-dark-100/10",
                        )}
                        onClick={() => setSelectedDevice(device)}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <ConnectionIcon size={16} className="text-dark-600" />
                            <div>
                              <TypographyMono className="text-sm">{device.name}</TypographyMono>
                              <TypographySmall className="text-dark-600">
                                {device.model} • {device.connection_type.toUpperCase()}
                              </TypographySmall>
                            </div>
                          </div>
                          <Badge variant={getStatusBadge(device.status)} size="sm">
                            {device.status.toUpperCase()}
                          </Badge>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </TechPanelSection>
          </TechPanel>

          {/* Connection Controls */}
          <TechPanel title="CONNECTION CONTROLS" cornerAccent borderAccent icon={<Settings size={16} />}>
            <TechPanelSection>
              <div className="space-y-4">
                {selectedDevice ? (
                  <>
                    <div className="grid grid-cols-2 gap-4">
                      <TechButton
                        onClick={() => connectDevice(selectedDevice.id, "usb")}
                        cornerAccent
                        glow={selectedDevice.connection_type === "usb"}
                        icon={<Usb size={14} />}
                      >
                        USB CONNECT
                      </TechButton>
                      <TechButton
                        onClick={() => connectDevice(selectedDevice.id, "wireless")}
                        cornerAccent
                        glow={selectedDevice.connection_type === "wireless"}
                        icon={<Wifi size={14} />}
                      >
                        WIRELESS
                      </TechButton>
                    </div>

                    <div className="space-y-3 pt-4 border-t border-dark-300/20">
                      <DataDisplay
                        label="Resolution"
                        value={selectedDevice.resolution || "Unknown"}
                        className="text-sm"
                      />
                      <DataDisplay
                        label="Density"
                        value={selectedDevice.density?.toString() || "Unknown"}
                        unit="dpi"
                        className="text-sm"
                      />
                      {selectedDevice.ip_address && (
                        <DataDisplay label="IP Address" value={selectedDevice.ip_address} className="text-sm" />
                      )}
                    </div>

                    <div className="grid grid-cols-3 gap-2 pt-4 border-t border-dark-300/20">
                      <TechButton
                        onClick={() => rebootDevice("normal")}
                        size="sm"
                        cornerAccent
                        icon={<RotateCcw size={12} />}
                      >
                        REBOOT
                      </TechButton>
                      <TechButton
                        onClick={() => rebootDevice("recovery")}
                        size="sm"
                        cornerAccent
                        icon={<Settings size={12} />}
                      >
                        RECOVERY
                      </TechButton>
                      <TechButton
                        onClick={() => rebootDevice("bootloader")}
                        size="sm"
                        cornerAccent
                        icon={<Zap size={12} />}
                      >
                        FASTBOOT
                      </TechButton>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-8">
                    <Smartphone className="w-12 h-12 text-dark-600 mx-auto mb-4" />
                    <TypographyMono className="text-sm text-dark-600">No Device Selected</TypographyMono>
                    <TypographySmall className="text-dark-500">
                      Select a device from the list to connect
                    </TypographySmall>
                  </div>
                )}
              </div>
            </TechPanelSection>
          </TechPanel>
        </div>
      )}

      {activeTab === "mirror" && (
        <TechPanel
          title="SCREEN MIRRORING"
          cornerAccent
          borderAccent
          glowEffect={isMirroring}
          icon={<Monitor size={16} />}
        >
          <TechPanelSection>
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <TypographyMono className="text-sm mb-2">Mirror Status</TypographyMono>
                  <Badge variant={isMirroring ? "success" : "outline"}>{isMirroring ? "ACTIVE" : "INACTIVE"}</Badge>
                </div>
                <div className="flex space-x-2">
                  <TechButton
                    onClick={startMirroring}
                    cornerAccent
                    glow={!isMirroring}
                    disabled={!selectedDevice || selectedDevice.status !== "connected"}
                    icon={<Play size={14} />}
                  >
                    START MIRROR
                  </TechButton>
                  <TechButton onClick={stopMirroring} cornerAccent disabled={!isMirroring} icon={<Square size={14} />}>
                    STOP
                  </TechButton>
                </div>
              </div>

              {isMirroring ? (
                <div className="aspect-[9/16] max-w-sm mx-auto bg-dark-200 border border-dark-300 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <Monitor className="w-16 h-16 text-dark-600 mx-auto mb-4 animate-pulse" />
                    <TypographyMono className="text-sm text-dark-600">MIRRORING ACTIVE</TypographyMono>
                    <TypographySmall className="text-dark-500">
                      {selectedDevice?.name} • {selectedDevice?.resolution}
                    </TypographySmall>
                  </div>
                </div>
              ) : (
                <div className="aspect-[9/16] max-w-sm mx-auto bg-dark-100/20 border border-dark-300/40 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <Monitor className="w-16 h-16 text-dark-500 mx-auto mb-4" />
                    <TypographyMono className="text-sm text-dark-500">Mirror Inactive</TypographyMono>
                    <TypographySmall className="text-dark-400">Connect a device to start mirroring</TypographySmall>
                  </div>
                </div>
              )}
            </div>
          </TechPanelSection>
        </TechPanel>
      )}

      {activeTab === "terminal" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* ADB Terminal */}
          <TechPanel title="ADB TERMINAL" cornerAccent borderAccent icon={<Terminal size={16} />}>
            <TechPanelSection>
              <div className="space-y-4">
                <div className="flex space-x-2">
                  <Input
                    value={currentCommand}
                    onChange={(e) => setCurrentCommand(e.target.value)}
                    placeholder="Enter ADB command..."
                    className="flex-1 bg-dark-200 border-dark-300 text-dark-800 font-mono text-sm"
                    onKeyPress={(e) => e.key === "Enter" && executeADBCommand()}
                  />
                  <TechButton
                    onClick={executeADBCommand}
                    cornerAccent
                    disabled={!currentCommand.trim() || !selectedDevice}
                    icon={<Play size={14} />}
                  >
                    EXECUTE
                  </TechButton>
                </div>

                <ScrollArea className="h-64 bg-dark-200 border border-dark-300 rounded p-3">
                  <div className="space-y-2 font-mono text-xs">
                    {commandHistory.length === 0 ? (
                      <div className="text-dark-500 text-center py-8">No commands executed yet</div>
                    ) : (
                      commandHistory.map((cmd) => (
                        <div key={cmd.id} className="space-y-1">
                          <div className="flex items-center justify-between">
                            <TypographyMono className="text-green-400">$ {cmd.command}</TypographyMono>
                            <TypographyMono className="text-dark-600 text-xs">
                              {new Date(cmd.timestamp).toLocaleTimeString()}
                            </TypographyMono>
                          </div>
                          <div className="text-dark-700 pl-2 border-l border-dark-400/30">{cmd.output}</div>
                        </div>
                      ))
                    )}
                  </div>
                </ScrollArea>
              </div>
            </TechPanelSection>
          </TechPanel>

          {/* Quick Commands */}
          <TechPanel title="QUICK COMMANDS" cornerAccent borderAccent icon={<Zap size={16} />}>
            <TechPanelSection>
              <div className="grid grid-cols-2 gap-3">
                <TechButton onClick={() => setCurrentCommand("adb devices")} size="sm" cornerAccent className="text-xs">
                  LIST DEVICES
                </TechButton>
                <TechButton
                  onClick={() => setCurrentCommand("adb shell getprop ro.build.version.release")}
                  size="sm"
                  cornerAccent
                  className="text-xs"
                >
                  ANDROID VER
                </TechButton>
                <TechButton
                  onClick={() => setCurrentCommand("adb shell dumpsys battery")}
                  size="sm"
                  cornerAccent
                  className="text-xs"
                >
                  BATTERY INFO
                </TechButton>
                <TechButton
                  onClick={() => setCurrentCommand("adb shell pm list packages")}
                  size="sm"
                  cornerAccent
                  className="text-xs"
                >
                  LIST APPS
                </TechButton>
                <TechButton
                  onClick={() => setCurrentCommand("adb shell screencap -p /sdcard/screenshot.png")}
                  size="sm"
                  cornerAccent
                  className="text-xs"
                >
                  SCREENSHOT
                </TechButton>
                <TechButton
                  onClick={() => setCurrentCommand("adb shell input keyevent KEYCODE_HOME")}
                  size="sm"
                  cornerAccent
                  className="text-xs"
                >
                  HOME KEY
                </TechButton>
                <TechButton
                  onClick={() => setCurrentCommand("adb shell input keyevent KEYCODE_BACK")}
                  size="sm"
                  cornerAccent
                  className="text-xs"
                >
                  BACK KEY
                </TechButton>
                <TechButton
                  onClick={() => setCurrentCommand("adb shell input keyevent KEYCODE_MENU")}
                  size="sm"
                  cornerAccent
                  className="text-xs"
                >
                  MENU KEY
                </TechButton>
              </div>
            </TechPanelSection>
          </TechPanel>
        </div>
      )}

      {activeTab === "logs" && (
        <TechPanel
          title="LOGCAT VIEWER"
          cornerAccent
          borderAccent
          glowEffect={isLogcatRunning}
          icon={<FileText size={16} />}
        >
          <TechPanelSection>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Badge variant={isLogcatRunning ? "success" : "outline"}>
                    {isLogcatRunning ? "RUNNING" : "STOPPED"}
                  </Badge>
                  <TypographyMono className="text-sm text-dark-600">Lines: {logcatOutput.length}</TypographyMono>
                </div>
                <div className="flex space-x-2">
                  <TechButton
                    onClick={toggleLogcat}
                    cornerAccent
                    glow={isLogcatRunning}
                    icon={isLogcatRunning ? <Square size={14} /> : <Play size={14} />}
                  >
                    {isLogcatRunning ? "STOP" : "START"}
                  </TechButton>
                  <TechButton onClick={() => setLogcatOutput([])} size="sm" cornerAccent>
                    CLEAR
                  </TechButton>
                </div>
              </div>

              <ScrollArea className="h-96 bg-dark-200 border border-dark-300 rounded p-3">
                <div className="space-y-1 font-mono text-xs">
                  {logcatOutput.length === 0 ? (
                    <div className="text-dark-500 text-center py-8">
                      {isLogcatRunning ? "Waiting for log output..." : "Start logcat to view device logs"}
                    </div>
                  ) : (
                    logcatOutput.map((line, index) => (
                      <div
                        key={index}
                        className={cn(
                          "text-dark-700",
                          line.includes("E/") && "text-red-400",
                          line.includes("W/") && "text-yellow-400",
                          line.includes("I/") && "text-blue-400",
                          line.includes("D/") && "text-green-400",
                          line.includes("V/") && "text-purple-400",
                        )}
                      >
                        {line}
                      </div>
                    ))
                  )}
                </div>
              </ScrollArea>
            </div>
          </TechPanelSection>
        </TechPanel>
      )}
    </div>
  )
}
