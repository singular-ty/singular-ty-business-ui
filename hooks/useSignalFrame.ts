"use client"

import { useState, useCallback, useEffect } from "react"
import type { Frame, Message } from "@/types/signalframe"
import { getTemplateById, createFrameFromTemplate } from "@/lib/frame-templates"

const STORAGE_KEY = "signalframe_data"

export function useSignalFrame() {
  const [frames, setFrames] = useState<Frame[]>([])
  const [activeFrameId, setActiveFrameId] = useState<string | null>(null)

  // Load frames from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const data = JSON.parse(saved)
        setFrames(data.frames || [])
        setActiveFrameId(data.activeFrameId || null)
      }
    } catch (error) {
      console.error("Failed to load frames from storage:", error)
    }
  }, [])

  // Save frames to localStorage whenever they change
  useEffect(() => {
    try {
      const data = {
        frames,
        activeFrameId,
        timestamp: Date.now(),
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    } catch (error) {
      console.error("Failed to save frames to storage:", error)
    }
  }, [frames, activeFrameId])

  const createFrame = useCallback(
    (title?: string, templateId?: string) => {
      const frameCount = frames.length
      let frameData: Partial<Frame>

      if (templateId && templateId !== "custom") {
        const template = getTemplateById(templateId)
        if (template) {
          frameData = createFrameFromTemplate(template, title)
        } else {
          frameData = { title: title || `Frame ${frameCount + 1}`, messages: [] }
        }
      } else {
        frameData = { title: title || `Frame ${frameCount + 1}`, messages: [] }
      }

      const newFrame: Frame = {
        id: `frame-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        position: {
          x: 100 + frameCount * 50,
          y: 100 + frameCount * 50,
        },
        size: frameData.size || { width: 600, height: 400 },
        inputMode: frameData.inputMode || "filtered",
        isActive: false,
        isMinimized: false,
        theme: {
          name: "default",
          primary: "#3b82f6",
          background: "#1a1a1a",
          messageUser: "#2563eb",
          messageAI: "#059669",
          toolbar: "#374151",
          metadata: "#6b7280",
        },
        metadata: {
          sourcePingCount: 0,
          syncState: "synced",
          mirrorStatus: "none",
          timestampDrift: 0,
          lastActivity: new Date(),
          memoryUsage: 0,
          connectionQuality: "excellent",
          ...frameData.metadata,
        },
        ...frameData,
      }

      setFrames((prev) => [...prev, newFrame])
      setActiveFrameId(newFrame.id)
      return newFrame.id
    },
    [frames.length],
  )

  const sendMessage = useCallback((frameId: string, content: string) => {
    const userMessage: Message = {
      id: `msg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      content,
      sender: "user",
      timestamp: new Date(),
      type: "text",
      metadata: {
        tokens: content.split(" ").length * 1.3,
        processingTime: 0,
      },
    }

    // Enhanced AI response simulation
    const responses = [
      `Processing your request: "${content}". Analysis complete.`,
      `Command executed successfully. ${Math.floor(Math.random() * 100)} results found.`,
      `**System Response**\n\nYour query has been processed through the secure relay network.\n\n\`\`\`json\n{\n  "status": "success",\n  "data": "encrypted_payload",\n  "timestamp": "${new Date().toISOString()}"\n}\n\`\`\``,
      `🔍 **Analysis Results**\n\nTarget: \`${content}\`\nStatus: **SECURE**\nThreat Level: LOW\n\n> All systems operational`,
    ]

    const aiMessage: Message = {
      id: `msg-${Date.now() + 1}-${Math.random().toString(36).substr(2, 9)}`,
      content: responses[Math.floor(Math.random() * responses.length)],
      sender: "ai",
      timestamp: new Date(Date.now() + Math.random() * 2000 + 500),
      type: "text",
      metadata: {
        tokens: 25 + Math.floor(Math.random() * 50),
        processingTime: 150 + Math.floor(Math.random() * 300),
      },
    }

    setFrames((prev) =>
      prev.map((frame) =>
        frame.id === frameId
          ? {
              ...frame,
              messages: [...frame.messages, userMessage, aiMessage],
              metadata: {
                ...frame.metadata,
                sourcePingCount: frame.metadata.sourcePingCount + 1,
              },
            }
          : frame,
      ),
    )
  }, [])

  const updateFrame = useCallback((frameId: string, updates: Partial<Frame>) => {
    setFrames((prev) => prev.map((frame) => (frame.id === frameId ? { ...frame, ...updates } : frame)))
  }, [])

  const deleteFrame = useCallback((frameId: string) => {
    setFrames((prev) => prev.filter((frame) => frame.id !== frameId))
    setActiveFrameId((prev) => (prev === frameId ? null : prev))
  }, [])

  const clearAllFrames = useCallback(() => {
    setFrames([])
    setActiveFrameId(null)
  }, [])

  const exportFrames = useCallback(() => {
    const data = {
      frames,
      activeFrameId,
      exportedAt: new Date().toISOString(),
      version: "1.0.0",
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `signalframe-export-${Date.now()}.json`
    a.click()
    URL.revokeObjectURL(url)
  }, [frames, activeFrameId])

  const mirrorFrame = useCallback((frameId: string) => {
    console.log("Mirror frame:", frameId)
    // Placeholder for mirror functionality
  }, [])

  const forkFrame = useCallback(
    (frameId: string) => {
      const sourceFrame = frames.find((frame) => frame.id === frameId)
      if (sourceFrame) {
        const forkedFrame: Frame = {
          ...sourceFrame,
          id: `frame-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          title: `${sourceFrame.title} (Fork)`,
          position: {
            x: sourceFrame.position.x + 50,
            y: sourceFrame.position.y + 50,
          },
        }
        setFrames((prev) => [...prev, forkedFrame])
        setActiveFrameId(forkedFrame.id)
      }
    },
    [frames],
  )

  const muteFrame = useCallback((frameId: string) => {
    console.log("Mute frame:", frameId)
    // Placeholder for mute functionality
  }, [])

  const revealFrame = useCallback((frameId: string) => {
    console.log("Reveal frame:", frameId)
    // Placeholder for reveal functionality
  }, [])

  return {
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
  }
}
