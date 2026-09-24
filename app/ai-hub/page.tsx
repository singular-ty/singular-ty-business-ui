"use client"

import { Sidebar } from "@/components/layout/sidebar"
import EnhancedAIHub from "@/components/CommandHub/modules/EnhancedAIHub"

export default function AIHubPage() {
  return (
    <div className="flex h-screen bg-black">
      <Sidebar />
      <div className="flex-1 overflow-auto">
        <div className="p-6">
          <EnhancedAIHub />
        </div>
      </div>
    </div>
  )
}
