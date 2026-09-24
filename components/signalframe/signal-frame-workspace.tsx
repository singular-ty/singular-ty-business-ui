"use client"

import { useState, useEffect, useRef } from "react"
import { useSignalFrame } from "@/hooks/useSignalFrame"
import { EnhancedFrameWindow } from "./enhanced-frame-window"
import { FrameTemplateMenu } from "./frame-template-menu"
import { ControlPanel } from "./control-panel"
import { FrameTabs } from "./frame-tabs"
import { TechButton } from "@/components/ui/tech-button"
import { Plus, Grid3x3, Grid } from "lucide-react"

export function SignalFrameWorkspace() {
  const [showTemplateMenu, setShowTemplateMenu] = useState(false)
  const [minimizedFrames, setMinimizedFrames] = useState<string[]>([])
  const [snapEnabled, setSnapEnabled] = useState(true)
  const [isInitialLoad, setIsInitialLoad] = useState(true)
  const workspaceRef = useRef<HTMLDivElement>(null)
  const [viewportInfo, setViewportInfo] = useState({
    width: 0,
    height: 0,
    deviceType: "desktop" as "mobile" | "tablet" | "desktop",
    pixelRatio: 1,
  })

  const {
    frames,
    activeFrameId,
    setActiveFrameId,
    createFrame,
    sendMessage,
    updateFrame,
    deleteFrame,
    clearAllFrames,
    exportFrames,
    mirrorFrame,
    forkFrame,
    muteFrame,
    revealFrame,
  } = useSignalFrame()

  // Responsive viewport detection with debounce
  useEffect(() => {
    let timeoutId: NodeJS.Timeout | null = null

    const updateViewport = () => {
      if (timeoutId) clearTimeout(timeoutId)

      timeoutId = setTimeout(() => {
        const width = window.innerWidth
        const height = window.innerHeight
        const pixelRatio = window.devicePixelRatio || 1

        let deviceType: "mobile" | "tablet" | "desktop" = "desktop"
        if (width < 768) deviceType = "mobile"
        else if (width < 1024) deviceType = "tablet"

        setViewportInfo({ width, height, deviceType, pixelRatio })

        // Ensure frames stay within viewport after resize
        frames.forEach((frame) => {
          const updatedPosition = {
            x: Math.min(frame.position.x, Math.max(0, width - 300)),
            y: Math.min(frame.position.y, Math.max(0, height - 200)),
          }

          if (updatedPosition.x !== frame.position.x || updatedPosition.y !== frame.position.y) {
            updateFrame(frame.id, { position: updatedPosition })
          }
        })
      }, 250)
    }

    updateViewport()
    window.addEventListener("resize", updateViewport)
    return () => {
      window.removeEventListener("resize", updateViewport)
      if (timeoutId) clearTimeout(timeoutId)
    }
  }, [frames, updateFrame])

  // Initial frame positioning
  useEffect(() => {
    if (isInitialLoad && frames.length > 0 && viewportInfo.width > 0) {
      // Arrange frames in a grid pattern
      const frameWidth = Math.min(500, viewportInfo.width * 0.8)
      const frameHeight = Math.min(400, viewportInfo.height * 0.7)
      const padding = 40
      const maxColumns = Math.floor((viewportInfo.width - padding) / (frameWidth + padding))

      frames.forEach((frame, index) => {
        const column = index % maxColumns
        const row = Math.floor(index / maxColumns)

        const xPos = padding + column * (frameWidth + padding)
        const yPos = padding + row * (frameHeight + padding)

        updateFrame(frame.id, {
          position: { x: xPos, y: yPos },
          size: { width: frameWidth, height: frameHeight },
        })
      })

      setIsInitialLoad(false)
    }
  }, [frames, isInitialLoad, viewportInfo.width, viewportInfo.height, updateFrame])

  const handleUpdateTitle = (frameId: string, title: string) => {
    updateFrame(frameId, { title })
  }

  const handleToggleInputMode = (frameId: string, mode: "filtered" | "raw") => {
    updateFrame(frameId, { inputMode: mode })
  }

  const handleCreateFromTemplate = (templateId: string) => {
    if (templateId === "custom") {
      createFrame("Custom Frame")
    } else {
      createFrame(undefined, templateId)
    }
    setShowTemplateMenu(false)
  }

  const handleMinimizeFrame = (frameId: string) => {
    setMinimizedFrames((prev) => [...prev, frameId])
  }

  const handleRestoreFrame = (frameId: string) => {
    setMinimizedFrames((prev) => prev.filter((id) => id !== frameId))
    setActiveFrameId(frameId)
  }

  const handleCloseFrame = (frameId: string) => {
    setMinimizedFrames((prev) => prev.filter((id) => id !== frameId))
    deleteFrame(frameId)
  }

  const handleToggleSnap = () => {
    setSnapEnabled(!snapEnabled)
  }

  const visibleFrames = frames.filter((frame) => !minimizedFrames.includes(frame.id))

  return (
    <div ref={workspaceRef} className="relative w-full h-full bg-black dot-bg overflow-hidden">
      {/* Frame Tabs */}
      <FrameTabs
        frames={frames}
        minimizedFrames={minimizedFrames}
        activeFrameId={activeFrameId}
        onActivateFrame={setActiveFrameId}
        onRestoreFrame={handleRestoreFrame}
        onCloseFrame={handleCloseFrame}
      />

      {/* Control Panel */}
      <ControlPanel
        frames={frames}
        viewportInfo={viewportInfo}
        snapEnabled={snapEnabled}
        onCreateFrame={() => createFrame()}
        onShowTemplateMenu={() => setShowTemplateMenu(true)}
        onExportFrames={exportFrames}
        onClearAllFrames={clearAllFrames}
        onToggleSnap={handleToggleSnap}
      />

      {/* Template Menu */}
      {showTemplateMenu && (
        <FrameTemplateMenu onSelect={handleCreateFromTemplate} onClose={() => setShowTemplateMenu(false)} />
      )}

      {/* Responsive Grid Background with snap indicators */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `
              linear-gradient(${snapEnabled ? "rgba(59, 130, 246, 0.15)" : "rgba(100, 116, 139, 0.1)"} 1px, transparent 1px),
              linear-gradient(90deg, ${snapEnabled ? "rgba(59, 130, 246, 0.15)" : "rgba(100, 116, 139, 0.1)"} 1px, transparent 1px)
            `,
            backgroundSize: viewportInfo.deviceType === "mobile" ? "16px 16px" : "24px 24px",
          }}
        />
      </div>

      {/* Snap Toggle Button */}
      <div className="absolute bottom-4 right-4 z-30">
        <TechButton
          onClick={handleToggleSnap}
          variant="outline"
          size="sm"
          className="bg-black/80 backdrop-blur-sm border-white/20"
          title={snapEnabled ? "Disable grid snap" : "Enable grid snap"}
        >
          {snapEnabled ? <Grid className="w-4 h-4" /> : <Grid3x3 className="w-4 h-4" />}
        </TechButton>
      </div>

      {/* Frame Windows */}
      <div className="relative h-full" style={{ paddingTop: minimizedFrames.length > 0 ? "60px" : "0" }}>
        {visibleFrames.map((frame) => (
          <EnhancedFrameWindow
            key={frame.id}
            frame={frame}
            isActive={activeFrameId === frame.id}
            onActivate={setActiveFrameId}
            onClose={handleCloseFrame}
            onUpdateTitle={handleUpdateTitle}
            onSendMessage={sendMessage}
            onToggleInputMode={handleToggleInputMode}
            onMirror={mirrorFrame}
            onFork={forkFrame}
            onMute={muteFrame}
            onReveal={revealFrame}
            onUpdateFrame={updateFrame}
            onMinimize={handleMinimizeFrame}
            snapEnabled={snapEnabled}
          />
        ))}

        {/* Enhanced Welcome State */}
        {frames.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="cyber-panel bg-black/80 backdrop-blur-sm border border-white/20 rounded-sm p-8 max-w-md">
                <div className="text-4xl mb-4 text-white/60">⚡</div>
                <div className="font-mono text-lg font-bold uppercase tracking-wider text-white/90 mb-2">
                  SIGNALFRAME READY
                </div>
                <div className="text-sm text-white/70 mb-4">
                  Multi-threaded conversational interface initialized.
                  <br />
                  Optimized for {viewportInfo.deviceType} viewport.
                </div>
                <div className="text-xs text-white/50 mb-6">
                  Resolution: {viewportInfo.width}×{viewportInfo.height} • Pixel Ratio: {viewportInfo.pixelRatio}x
                  <br />
                  Snap to Grid: {snapEnabled ? "ENABLED" : "DISABLED"}
                </div>
                <button
                  onClick={() => setShowTemplateMenu(true)}
                  className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-sm transition-colors font-mono text-sm uppercase tracking-wider mb-2"
                >
                  <Plus className="w-4 h-4 mr-2 inline" />
                  SELECT FRAME TEMPLATE
                </button>
                <button
                  onClick={() => createFrame("Command Frame")}
                  className="w-full px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-sm transition-colors font-mono text-sm uppercase tracking-wider"
                >
                  CREATE BLANK FRAME
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
