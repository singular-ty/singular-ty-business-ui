"use client"

import type React from "react"
import { useState } from "react"
import { Header } from "@/components/layout/header"
import { Sidebar } from "@/components/layout/sidebar"
import { Window } from "@/components/ui/window"
import { BeakerIcon } from "lucide-react"
import { TechPanel } from "@/components/ui/tech-panel"
import { TypographyHeading2, TypographyMono } from "@/components/ui/typography"
import { TechButton } from "@/components/ui/tech-button"
import { getMultiModelResponses } from "@/lib/selfHealing/BuildShipHarness"
import { Input } from "@/components/ui/input"

export default function TestHarnessPage() {
  const [prompt, setPrompt] = useState("")
  const [responses, setResponses] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [consensus, setConsensus] = useState<any>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!prompt.trim()) return

    setLoading(true)
    try {
      const modelResponses = await getMultiModelResponses(prompt)
      setResponses(modelResponses)

      // Calculate consensus
      const consensusResult = calculateConsensus(modelResponses)
      setConsensus(consensusResult)
    } catch (error) {
      console.error("Error getting model responses:", error)
    } finally {
      setLoading(false)
    }
  }

  const calculateConsensus = (responses: any[]) => {
    const actions = responses.map((r) => {
      // Extract the action from the response (before the colon)
      const actionPart = r.response.split(":")[0].trim()
      return actionPart
    })

    // Count occurrences of each action
    const actionCounts: Record<string, number> = {}
    actions.forEach((action) => {
      actionCounts[action] = (actionCounts[action] || 0) + 1
    })

    // Find the most common action
    let maxCount = 0
    let consensusAction = ""

    Object.entries(actionCounts).forEach(([action, count]) => {
      if (count > maxCount) {
        maxCount = count
        consensusAction = action
      }
    })

    // Calculate agreement level
    const agreement = maxCount / responses.length

    return {
      action: consensusAction,
      agreement,
      counts: actionCounts,
    }
  }

  return (
    <div className="flex h-screen bg-dark-base text-dark-800 dot-bg">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header title="BUILDSHIP HARNESS TEST" />
        <main className="flex-1 overflow-auto p-6">
          <Window
            title="AI PANEL SIMULATOR"
            icon={<BeakerIcon size={16} />}
            variant="glass"
            size="full"
            className="mb-6"
          >
            <TechPanel cornerAccent borderAccent>
              <TypographyHeading2 className="mb-4">BuildShip AI Panel Simulator</TypographyHeading2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Prompt</label>
                  <Input
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Enter a prompt for the AI panel..."
                    className="w-full bg-dark-200 border-dark-300"
                  />
                </div>
                <TechButton
                  type="submit"
                  disabled={loading || !prompt.trim()}
                  className="bg-dark-800 hover:bg-dark-700"
                  cornerAccent
                >
                  {loading ? "Processing..." : "Get AI Panel Responses"}
                </TechButton>
              </form>

              {responses.length > 0 && (
                <div className="space-y-4 mt-6">
                  <TypographyHeading2>AI Panel Responses</TypographyHeading2>

                  {/* Consensus display */}
                  {consensus && (
                    <TechPanel className="bg-dark-200 border-dark-300" cornerAccent>
                      <div className="font-bold">Consensus: {consensus.action}</div>
                      <div>Agreement: {(consensus.agreement * 100).toFixed(0)}%</div>
                      <div className="text-sm mt-2">
                        Vote breakdown:
                        <ul className="mt-1">
                          {Object.entries(consensus.counts).map(([action, count]) => (
                            <li key={action}>
                              {action}: {count} vote{(count as number) !== 1 ? "s" : ""}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </TechPanel>
                  )}

                  {/* Individual responses */}
                  <div className="space-y-3">
                    {responses.map((response, index) => (
                      <TechPanel key={index} className="bg-dark-200 border-dark-300" cornerAccent>
                        <div className="flex justify-between items-center mb-2">
                          <TypographyMono className="font-bold">{response.model}</TypographyMono>
                          <div className="text-sm">Confidence: {response.confidence}</div>
                        </div>
                        <div className="text-sm">{response.response}</div>
                        <div className="text-xs text-dark-600 mt-2">
                          Response time: {response.metadata.responseTime}ms | Tokens: {response.metadata.promptTokens}{" "}
                          in / {response.metadata.completionTokens} out
                        </div>
                      </TechPanel>
                    ))}
                  </div>
                </div>
              )}
            </TechPanel>
          </Window>
        </main>
      </div>
    </div>
  )
}
