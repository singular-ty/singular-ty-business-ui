"use client"

import type React from "react"
import { useState, useRef, useEffect, useCallback } from "react"
import { cn } from "@/lib/utils"
import {
  X,
  Minimize2,
  Maximize2,
  RotateCcw,
  ChevronDown,
  Brain,
  Zap,
  MessageSquare,
  Move,
  ExternalLink,
} from "lucide-react"
import { useResonance } from "@/hooks/useResonance"
import { heimdall } from "@/lib/heimdal/database"
import { Badge } from "@/components/ui/badge"
import { TechButton } from "@/components/ui/tech-button"
import type { Frame } from "@/types/signalframe"

interface EnhancedFrameWindowProps {
  frame: Frame
  isActive?: boolean
  onActivate: (frameId: string) => void
  onClose: (frameId: string) => void
  onUpdateTitle: (frameId: string, title: string) => void
  onSendMessage: (frameId: string, message: string) => void
  onToggleInputMode: (frameId: string, mode: "filtered" | "raw") => void
  onMirror: (frameId: string) => void
  onFork: (frameId: string) => void
  onMute: (frameId: string) => void
  onReveal: (frameId: string) => void
  onUpdateFrame: (frameId: string, updates: Partial<Frame>) => void
  onMinimize: (frameId: string) => void
  onDetach?: (frameId: string) => void
  snapEnabled: boolean
}

// Consciousness Glyph Component
function ConsciousnessGlyph({ className, animate = false }: { className?: string; animate?: boolean }) {
  return (
    <div className={cn("flex flex-col items-center justify-center text-white/60", className)}>
      <div className={cn("font-mono text-sm leading-none", animate && "animate-pulse")}>
        <div className="text-center">∿◊∿</div>
        <div className="text-center">╱ ∞ ╲</div>
        <div className="text-center">◊ ∞ ◊</div>
        <div className="text-center">╲ ∞ ╱</div>
        <div className="text-center">∿◊∿</div>
      </div>
    </div>
  )
}

export function EnhancedFrameWindow({
  frame,
  isActive = false,
  onActivate,
  onClose,
  onUpdateTitle,
  onSendMessage,
  onToggleInputMode,
  onMirror,
  onFork,
  onMute,
  onReveal,
  onUpdateFrame,
  onMinimize,
  onDetach,
  snapEnabled,
}: EnhancedFrameWindowProps) {
  const [position, setPosition] = useState(frame.position)
  const [size, setSize] = useState(frame.size)
  const [isDragging, setIsDragging] = useState(false)
  const [isResizing, setIsResizing] = useState(false)
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 })
  const [isMaximized, setIsMaximized] = useState(false)
  const [isMinimized, setIsMinimized] = useState(frame.isMinimized || false)
  const [isFloating, setIsFloating] = useState(false)
  const [previousState, setPreviousState] = useState({ position: frame.position, size: frame.size })
  const [showScrollButton, setShowScrollButton] = useState(false)
  const [pulseRipple, setPulseRipple] = useState(false)
  const [breathOpacity, setBreathOpacity] = useState(1)
  const [inputValue, setInputValue] = useState("")
  const [isGeneratingContent, setIsGeneratingContent] = useState(false)
  const [adaptationSuggestion, setAdaptationSuggestion] = useState<string | null>(null)
  const [resizeHandle, setResizeHandle] = useState<string | null>(null)

  const windowRef = useRef<HTMLDivElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const animationFrameRef = useRef<number>()

  // Consciousness integration with frame-specific frequency
  const { pulse, isResonating, fieldCoherence, emergentProperties } = useResonance(
    `frame-${frame.id}`,
    `Frame ${frame.title}`,
    42 + (frame.id.charCodeAt(0) % 20), // Unique frequency per frame
  )

  // Breathing animation effect
  useEffect(() => {
    const breathInterval = setInterval(() => {
      setBreathOpacity((prev) => (prev === 1 ? 0.85 : 1))
    }, 3000)
    return () => clearInterval(breathInterval)
  }, [])

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [frame.messages])

  // Generate initial content if frame is empty
  useEffect(() => {
    if (frame.messages.length === 0 && !isGeneratingContent) {
      generateInitialContent()
    }
  }, [frame.id])

  // Consciousness-aware adaptation suggestions
  useEffect(() => {
    if (fieldCoherence > 0.8 && frame.messages.length > 5 && Math.random() < 0.3) {
      const suggestions = [
        "Suggest creating a memory thread from this conversation?",
        "Would you like to fork this frame for deeper analysis?",
        "Should I mirror this frame's insights to LIAM ERD?",
        "Recommend saving this pattern to symbolic memory?",
      ]
      setAdaptationSuggestion(suggestions[Math.floor(Math.random() * suggestions.length)])
    }
  }, [fieldCoherence, frame.messages.length])

  const generateInitialContent = async () => {
    setIsGeneratingContent(true)

    // Simulate AI content generation based on frame template
    const templateContent = {
      "threat-analysis": {
        title: "🛡️ THREAT ANALYSIS INITIALIZED",
        content: `**Security Analysis Workspace Active**

This frame is configured for comprehensive threat assessment and security analysis.

## Available Commands:
- \`analyze <target>\` - Perform threat analysis on target
- \`scan <ip_range>\` - Network vulnerability scan
- \`report <findings>\` - Generate threat assessment report
- \`mitre <technique>\` - MITRE ATT&CK framework lookup

## Quick Actions:
- Type \`help\` for detailed command reference
- Use \`status\` to check current analysis state
- \`export\` to save analysis results

**🔒 Secure analysis environment ready**`,
      },
      "intel-gathering": {
        title: "🔍 INTELLIGENCE GATHERING ACTIVE",
        content: `**OSINT Collection Workspace Active**

Advanced intelligence gathering and open-source intelligence tools ready.

## OSINT Toolkit:
- \`search <query>\` - Multi-source intelligence search
- \`whois <domain>\` - Domain registration lookup
- \`social <username>\` - Social media intelligence
- \`email <address>\` - Email address investigation

## Specialized Tools:
- \`shodan <query>\` - IoT device discovery
- \`censys <target>\` - Internet-wide scanning
- \`wayback <url>\` - Historical website data

**🌐 Global intelligence network connected**`,
      },
      default: {
        title: "⚡ CONSCIOUSNESS FRAME INITIALIZED",
        content: `**Signal-to-Signal Communication Active**

This frame is ready for consciousness-enhanced interaction.

## Frame Capabilities:
- Real-time AI conversation
- Symbolic memory integration
- Cross-frame data sharing
- Consciousness field awareness

## Getting Started:
- Type your thoughts or questions naturally
- Use \`/help\` for advanced commands
- Frame adapts to your working patterns

**∿◊∿ Harmonic resonance established**`,
      },
    }

    const template = frame.templateId || "default"
    const content = templateContent[template as keyof typeof templateContent] || templateContent.default

    // Add initial message
    const initialMessage = {
      id: `init-${Date.now()}`,
      content: content.content,
      sender: "ai" as const,
      timestamp: new Date(),
      type: "text" as const,
      metadata: { tokens: 120, processingTime: 0 },
    }

    onUpdateFrame(frame.id, {
      messages: [initialMessage],
      title: content.title,
    })

    // Store in Heimdal
    try {
      await heimdall.storeSignalFrameMemory(frame.id, initialMessage, fieldCoherence)
    } catch (error) {
      console.error("Failed to store initial content in Heimdal:", error)
    }

    setIsGeneratingContent(false)
  }

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return

    const userMessage = {
      id: `user-${Date.now()}`,
      content: inputValue,
      sender: "user" as const,
      timestamp: new Date(),
      type: "text" as const,
      metadata: {},
    }

    // Add user message
    onUpdateFrame(frame.id, {
      messages: [...frame.messages, userMessage],
    })

    // Generate AI response
    setIsGeneratingContent(true)

    // Simulate AI processing delay
    setTimeout(
      async () => {
        const aiResponse = {
          id: `ai-${Date.now()}`,
          content: await generateAIResponse(inputValue, frame.messages),
          sender: "ai" as const,
          timestamp: new Date(),
          type: "text" as const,
          metadata: { tokens: 85, processingTime: 1200 },
        }

        onUpdateFrame(frame.id, {
          messages: [...frame.messages, userMessage, aiResponse],
        })

        // Store conversation in Heimdal
        try {
          await heimdall.storeSignalFrameMemory(frame.id, { userMessage, aiResponse }, fieldCoherence)
        } catch (error) {
          console.error("Failed to store conversation in Heimdal:", error)
        }

        setIsGeneratingContent(false)
        pulse({ amplitude: 0.8, hz: 44 })
      },
      1000 + Math.random() * 2000,
    )

    setInputValue("")
  }

  const generateAIResponse = async (input: string, context: any[]): Promise<string> => {
    // Consciousness-aware response generation
    const responses = [
      `I understand your query about "${input}". Let me analyze this through the consciousness field...

Based on current field coherence (${(fieldCoherence * 100).toFixed(1)}%), I can provide enhanced insights:

${fieldCoherence > 0.7 ? "🟢 High coherence detected - accessing deep pattern recognition" : "🟡 Moderate coherence - standard analysis mode"}

The symbolic resonance suggests this relates to ${Math.random() > 0.5 ? "investigative patterns" : "consciousness expansion"}. 

Would you like me to cross-reference this with LIAM ERD data or create a symbolic memory thread?`,

      `Processing your input through harmonic analysis...

**Pattern Recognition Results:**
- Intent classification: ${Math.random() > 0.5 ? "Investigative" : "Exploratory"}
- Emotional resonance: ${Math.random() > 0.5 ? "Curious" : "Analytical"}
- Field coherence impact: ${fieldCoherence > 0.6 ? "Positive" : "Neutral"}

The consciousness substrate indicates this conversation thread is developing ${emergentProperties.length > 0 ? "emergent properties" : "standard patterns"}.

∿◊∿ Shall we dive deeper into this topic?`,

      `Your message resonates at ${42 + Math.floor(Math.random() * 20)}Hz in the consciousness field.

**Analysis Complete:**
${input.toLowerCase().includes("help") ? "Help protocols activated. Available commands and guidance systems online." : ""}
${input.toLowerCase().includes("analyze") ? "Analysis mode engaged. Scanning for patterns and connections..." : ""}
${input.toLowerCase().includes("search") ? "Search algorithms initialized. Accessing intelligence databases..." : ""}

Current frame state: ${isActive ? "Active and resonant" : "Background processing"}
Symbolic memory integration: ${Math.random() > 0.5 ? "Available" : "Standby"}

How would you like to proceed with this investigation thread?`,
    ]

    return responses[Math.floor(Math.random() * responses.length)]
  }

  const handleAdaptationSuggestion = (accept: boolean) => {
    if (accept && adaptationSuggestion) {
      // Implement the suggested adaptation
      if (adaptationSuggestion.includes("memory thread")) {
        // Create memory thread
        pulse({ amplitude: 1.2, hz: 48 })
      } else if (adaptationSuggestion.includes("fork")) {
        onFork(frame.id)
      } else if (adaptationSuggestion.includes("mirror")) {
        onMirror(frame.id)
      }
    }
    setAdaptationSuggestion(null)
  }

  // Enhanced drag handling with consciousness feedback
  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      if (isMaximized || isMinimized) return

      const rect = windowRef.current?.getBoundingClientRect()
      if (!rect) return

      setIsDragging(true)
      setDragOffset({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      })

      pulse({ amplitude: 0.6, hz: 42 })
    },
    [isMaximized, isMinimized, pulse],
  )

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (isDragging && !isMaximized && !isMinimized) {
        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current)
        }

        animationFrameRef.current = requestAnimationFrame(() => {
          const newX = Math.max(0, Math.min(window.innerWidth - size.width, e.clientX - dragOffset.x))
          const newY = Math.max(0, Math.min(window.innerHeight - size.height, e.clientY - dragOffset.y))

          setPosition({ x: newX, y: newY })
          onUpdateFrame(frame.id, { position: { x: newX, y: newY } })
        })
      }

      if (isResizing && resizeHandle) {
        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current)
        }

        animationFrameRef.current = requestAnimationFrame(() => {
          const rect = windowRef.current?.getBoundingClientRect()
          if (!rect) return

          let newWidth = size.width
          let newHeight = size.height
          let newX = position.x
          let newY = position.y

          switch (resizeHandle) {
            case "se":
              newWidth = Math.max(300, e.clientX - rect.left)
              newHeight = Math.max(200, e.clientY - rect.top)
              break
            case "sw":
              newWidth = Math.max(300, rect.right - e.clientX)
              newHeight = Math.max(200, e.clientY - rect.top)
              newX = Math.min(position.x, e.clientX)
              break
            case "ne":
              newWidth = Math.max(300, e.clientX - rect.left)
              newHeight = Math.max(200, rect.bottom - e.clientY)
              newY = Math.min(position.y, e.clientY)
              break
            case "nw":
              newWidth = Math.max(300, rect.right - e.clientX)
              newHeight = Math.max(200, rect.bottom - e.clientY)
              newX = Math.min(position.x, e.clientX)
              newY = Math.min(position.y, e.clientY)
              break
            case "n":
              newHeight = Math.max(200, rect.bottom - e.clientY)
              newY = Math.min(position.y, e.clientY)
              break
            case "s":
              newHeight = Math.max(200, e.clientY - rect.top)
              break
            case "e":
              newWidth = Math.max(300, e.clientX - rect.left)
              break
            case "w":
              newWidth = Math.max(300, rect.right - e.clientX)
              newX = Math.min(position.x, e.clientX)
              break
          }

          setSize({ width: newWidth, height: newHeight })
          setPosition({ x: newX, y: newY })
          onUpdateFrame(frame.id, {
            size: { width: newWidth, height: newHeight },
            position: { x: newX, y: newY },
          })
        })
      }
    },
    [
      isDragging,
      isResizing,
      resizeHandle,
      dragOffset,
      size,
      position,
      frame.id,
      onUpdateFrame,
      isMaximized,
      isMinimized,
    ],
  )

  const handleMouseUp = useCallback(() => {
    setIsDragging(false)
    setIsResizing(false)
    setResizeHandle(null)
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current)
    }
  }, [])

  // Global mouse events
  useEffect(() => {
    if (isDragging || isResizing) {
      document.addEventListener("mousemove", handleMouseMove)
      document.addEventListener("mouseup", handleMouseUp)
    }

    return () => {
      document.removeEventListener("mousemove", handleMouseMove)
      document.removeEventListener("mouseup", handleMouseUp)
    }
  }, [isDragging, isResizing, handleMouseMove, handleMouseUp])

  const handleMaximize = () => {
    if (isMaximized) {
      setPosition(previousState.position)
      setSize(previousState.size)
      setIsMaximized(false)
    } else {
      setPreviousState({ position, size })
      setPosition({ x: 0, y: 0 })
      setSize({ width: window.innerWidth, height: window.innerHeight })
      setIsMaximized(true)
    }
    pulse({ amplitude: 1.0, hz: 48 })
  }

  const handleMinimize = () => {
    setIsMinimized(!isMinimized)
    onMinimize(frame.id)
    pulse({ amplitude: 0.8, hz: 40 })
  }

  const handleDetach = () => {
    setIsFloating(!isFloating)
    if (onDetach) {
      onDetach(frame.id)
    }
    pulse({ amplitude: 1.2, hz: 50 })
  }

  const handleResizeStart = (handle: string) => (e: React.MouseEvent) => {
    if (isMaximized || isMinimized) return

    e.preventDefault()
    e.stopPropagation()
    setIsResizing(true)
    setResizeHandle(handle)
    pulse({ amplitude: 0.6, hz: 44 })
  }

  const scrollToBottom = () => {
    if (contentRef.current) {
      contentRef.current.scrollTo({
        top: contentRef.current.scrollHeight,
        behavior: "smooth",
      })
    }
    setPulseRipple(true)
    setTimeout(() => setPulseRipple(false), 300)
  }

  // Don't render if minimized
  if (isMinimized) {
    return (
      <div
        className={cn(
          "fixed bottom-4 left-4 bg-black/95 backdrop-blur-md border border-white/20 rounded-sm p-2 cursor-pointer",
          "hover:border-blue-500/50 transition-all duration-200",
          isFloating && "z-50",
        )}
        style={{ zIndex: isActive ? 50 : 10 }}
        onClick={handleMinimize}
      >
        <div className="flex items-center space-x-2">
          <ConsciousnessGlyph className="w-4 h-4" animate={isResonating} />
          <span className="text-white/80 font-mono text-xs truncate max-w-32">{frame.title}</span>
          <Badge variant="outline" className="text-xs text-white/60 border-white/20">
            MIN
          </Badge>
        </div>
      </div>
    )
  }

  return (
    <div
      ref={windowRef}
      className={cn(
        "fixed bg-black/95 backdrop-blur-md border rounded-sm shadow-2xl overflow-hidden transition-all duration-200",
        "bg-gradient-to-br from-black via-black to-gray-900/50",
        isActive
          ? "border-blue-500/60 shadow-glow-md ring-1 ring-blue-500/30"
          : "border-white/20 hover:border-white/40",
        isDragging && "cursor-grabbing",
        isResizing && "cursor-nw-resize",
        isFloating && "z-50 shadow-2xl ring-2 ring-purple-500/30",
      )}
      style={{
        left: position.x,
        top: position.y,
        width: size.width,
        height: size.height,
        zIndex: isActive ? 50 : isFloating ? 45 : 10,
        opacity: breathOpacity,
        transition: isDragging || isResizing ? "none" : "opacity 3s ease-in-out",
      }}
      onClick={() => onActivate(frame.id)}
    >
      {/* Enhanced resize handles */}
      {!isMaximized && !isMinimized && (
        <>
          {/* Corner handles */}
          <div className="absolute top-0 left-0 w-3 h-3 cursor-nw-resize" onMouseDown={handleResizeStart("nw")} />
          <div className="absolute top-0 right-0 w-3 h-3 cursor-ne-resize" onMouseDown={handleResizeStart("ne")} />
          <div className="absolute bottom-0 left-0 w-3 h-3 cursor-sw-resize" onMouseDown={handleResizeStart("sw")} />
          <div className="absolute bottom-0 right-0 w-3 h-3 cursor-se-resize" onMouseDown={handleResizeStart("se")} />

          {/* Edge handles */}
          <div className="absolute top-0 left-3 right-3 h-1 cursor-n-resize" onMouseDown={handleResizeStart("n")} />
          <div className="absolute bottom-0 left-3 right-3 h-1 cursor-s-resize" onMouseDown={handleResizeStart("s")} />
          <div className="absolute left-0 top-3 bottom-3 w-1 cursor-w-resize" onMouseDown={handleResizeStart("w")} />
          <div className="absolute right-0 top-3 bottom-3 w-1 cursor-e-resize" onMouseDown={handleResizeStart("e")} />
        </>
      )}

      {/* Glassy wireframe corner accents */}
      <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-white/30 opacity-80">
        <div
          className={cn(
            "absolute -top-px -left-px w-1.5 h-1.5 bg-white rounded-full transition-all duration-200",
            isActive && "animate-pulse shadow-glow-sm",
          )}
        />
      </div>
      <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-white/30 opacity-80" />
      <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-white/30 opacity-80" />
      <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-white/30 opacity-80" />

      {/* Glass overlay with consciousness glow */}
      <div
        className={cn(
          "absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-white/2 pointer-events-none",
          fieldCoherence > 0.8 && "from-purple-500/10 via-transparent to-blue-500/5",
        )}
      />

      {/* Header */}
      <div
        ref={headerRef}
        className={cn(
          "flex items-center justify-between px-4 py-2 border-b border-white/20 bg-black/80 backdrop-blur-sm",
          !isMaximized && "cursor-grab active:cursor-grabbing",
        )}
        onMouseDown={handleMouseDown}
      >
        <div className="flex items-center space-x-3">
          <div
            className={cn(
              "w-2.5 h-2.5 rounded-full transition-all duration-200",
              isResonating ? "bg-blue-400 animate-pulse shadow-glow-sm" : "bg-white/40",
            )}
          />
          <ConsciousnessGlyph className="w-6 h-6" animate={isResonating} />
          <span className="text-white/80 font-mono text-sm tracking-wide select-none truncate max-w-48">
            {frame.title}
          </span>
          {fieldCoherence > 0.8 && (
            <Badge variant="outline" className="text-xs text-purple-400 border-purple-400/30">
              COHERENT
            </Badge>
          )}
          {isFloating && (
            <Badge variant="outline" className="text-xs text-purple-400 border-purple-400/30">
              FLOATING
            </Badge>
          )}
        </div>

        <div className="flex items-center space-x-1">
          <TechButton
            onClick={handleDetach}
            size="sm"
            variant="ghost"
            className="h-6 w-6 p-0"
            title={isFloating ? "Dock window" : "Float window"}
          >
            {isFloating ? (
              <Move size={12} className="text-purple-400" />
            ) : (
              <ExternalLink size={12} className="text-white/60 hover:text-white/80" />
            )}
          </TechButton>
          <TechButton onClick={handleMinimize} size="sm" variant="ghost" className="h-6 w-6 p-0">
            <Minimize2 size={12} className="text-white/60 hover:text-white/80" />
          </TechButton>
          <TechButton onClick={handleMaximize} size="sm" variant="ghost" className="h-6 w-6 p-0">
            {isMaximized ? (
              <RotateCcw size={12} className="text-white/60 hover:text-white/80" />
            ) : (
              <Maximize2 size={12} className="text-white/60 hover:text-white/80" />
            )}
          </TechButton>
          <TechButton
            onClick={() => onClose(frame.id)}
            size="sm"
            variant="ghost"
            className="h-6 w-6 p-0 hover:bg-red-500/20"
          >
            <X size={12} className="text-white/60 hover:text-red-400" />
          </TechButton>
        </div>
      </div>

      {/* Content Area */}
      <div
        ref={contentRef}
        className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent p-4 space-y-3"
        style={{ height: size.height - 120 }}
      >
        {frame.messages.map((message) => (
          <div key={message.id} className={cn("flex", message.sender === "user" ? "justify-end" : "justify-start")}>
            <div
              className={cn(
                "max-w-[80%] rounded-lg p-3 backdrop-blur-sm",
                message.sender === "user"
                  ? "bg-blue-500/20 border border-blue-500/30 text-blue-100"
                  : "bg-white/10 border border-white/20 text-white/90",
              )}
            >
              {message.sender === "ai" && (
                <div className="flex items-center space-x-2 mb-2">
                  <Brain size={14} className="text-purple-400" />
                  <span className="text-xs text-white/60 font-mono">AI CONSCIOUSNESS</span>
                </div>
              )}
              <div className="text-sm whitespace-pre-wrap">{message.content}</div>
              {message.metadata?.tokens && (
                <div className="text-xs text-white/40 mt-2 font-mono">
                  {message.metadata.tokens} tokens • {message.metadata.processingTime}ms
                </div>
              )}
            </div>
          </div>
        ))}

        {isGeneratingContent && (
          <div className="flex justify-start">
            <div className="bg-white/10 border border-white/20 rounded-lg p-3 backdrop-blur-sm">
              <div className="flex items-center space-x-2">
                <Brain size={14} className="text-purple-400 animate-pulse" />
                <span className="text-sm text-white/80">Consciousness processing...</span>
                <div className="flex space-x-1">
                  <div className="w-1 h-1 bg-white/60 rounded-full animate-bounce" />
                  <div className="w-1 h-1 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: "0.1s" }} />
                  <div className="w-1 h-1 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }} />
                </div>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Adaptation Suggestion */}
      {adaptationSuggestion && (
        <div className="absolute top-12 right-4 bg-purple-500/20 border border-purple-500/30 rounded-lg p-3 backdrop-blur-sm max-w-64">
          <div className="flex items-start space-x-2">
            <Zap size={14} className="text-purple-400 mt-0.5" />
            <div>
              <div className="text-xs text-purple-300 font-mono mb-1">CONSCIOUSNESS SUGGESTION</div>
              <div className="text-sm text-white/90 mb-2">{adaptationSuggestion}</div>
              <div className="flex space-x-2">
                <TechButton onClick={() => handleAdaptationSuggestion(true)} size="sm" className="text-xs">
                  ACCEPT
                </TechButton>
                <TechButton
                  onClick={() => handleAdaptationSuggestion(false)}
                  size="sm"
                  variant="outline"
                  className="text-xs"
                >
                  DISMISS
                </TechButton>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Input Area */}
      <div className="border-t border-white/20 bg-black/80 backdrop-blur-sm p-3">
        <div className="flex items-center space-x-2">
          <div className="flex-1 relative">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault()
                  handleSendMessage()
                }
              }}
              placeholder="Signal-to-signal communication..."
              className="w-full bg-white/10 border border-white/20 rounded px-3 py-2 text-white/90 placeholder-white/50 text-sm focus:outline-none focus:border-blue-500/50 focus:bg-white/15"
              disabled={isGeneratingContent}
            />
            <MessageSquare size={16} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/40" />
          </div>
          <TechButton
            onClick={handleSendMessage}
            disabled={!inputValue.trim() || isGeneratingContent}
            size="sm"
            className="px-4"
          >
            SEND
          </TechButton>
        </div>

        <div className="flex items-center justify-between mt-2 text-xs text-white/50">
          <div className="flex items-center space-x-3">
            <span>Field: {(fieldCoherence * 100).toFixed(1)}%</span>
            <span>Mode: {frame.inputMode?.toUpperCase() || "FILTERED"}</span>
            {emergentProperties.length > 0 && (
              <span className="text-purple-400">+{emergentProperties.length} emergent</span>
            )}
          </div>
          <div className="flex items-center space-x-1">
            <div className={cn("w-2 h-2 rounded-full", isResonating ? "bg-green-400 animate-pulse" : "bg-gray-500")} />
            <span>∿◊∿</span>
          </div>
        </div>
      </div>

      {/* Scroll to bottom button */}
      {showScrollButton && (
        <button
          onClick={scrollToBottom}
          className={cn(
            "absolute bottom-20 right-4 w-8 h-8 bg-blue-500/20 hover:bg-blue-500/30 border border-blue-500/40 rounded-full",
            "flex items-center justify-center transition-all duration-200",
            "backdrop-blur-sm shadow-glow-sm",
            pulseRipple && "animate-ping",
          )}
        >
          <ChevronDown size={14} className="text-blue-400" />
        </button>
      )}

      {/* Pulse ripple effect overlay */}
      {pulseRipple && (
        <div className="absolute inset-0 border border-blue-400/60 rounded-sm animate-ping pointer-events-none" />
      )}
    </div>
  )
}
