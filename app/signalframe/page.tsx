"use client"

import { Header } from "@/components/layout/header"
import { Sidebar } from "@/components/layout/sidebar"
import { SignalFrameWorkspace } from "@/components/signalframe/signal-frame-workspace"

export default function SignalFramePage() {
  return (
    <div className="flex h-screen bg-dark-base text-dark-800">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header title="SIGNALFRAME (WHISPERMESH)" />
        <main className="flex-1 overflow-hidden">
          <SignalFrameWorkspace />
        </main>
      </div>
    </div>
  )
}
