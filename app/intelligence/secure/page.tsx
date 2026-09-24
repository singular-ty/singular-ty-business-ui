"use client"

import { Header } from "@/components/layout/header"
import { Sidebar } from "@/components/layout/sidebar"
import { Window } from "@/components/ui/window"
import { Lock } from "lucide-react"
import SecureMessages from "@/components/CommandHub/legacy/SecureMessages"

export default function SecureMessagesPage() {
  return (
    <div className="flex h-screen bg-dark-base text-dark-800 dot-bg">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header title="SECURE MESSAGES" />
        <main className="flex-1 overflow-auto p-6">
          <Window
            title="ENCRYPTED COMMUNICATION CHANNEL"
            icon={<Lock size={16} />}
            variant="glass"
            size="full"
            className="mb-6"
          >
            <SecureMessages />
          </Window>
        </main>
      </div>
    </div>
  )
}
