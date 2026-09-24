"use client"

import { Header } from "@/components/layout/header"
import { Sidebar } from "@/components/layout/sidebar"
import { Window } from "@/components/ui/window"
import { Database } from "lucide-react"
import PostgresPanel from "@/components/CommandHub/legacy/PostgresPanel"

export default function VaultStreamsPage() {
  return (
    <div className="flex h-screen bg-dark-base text-dark-800 dot-bg">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header title="POSTGRESQL CONNECTION" />
        <main className="flex-1 overflow-auto p-6">
          <Window
            title="DATABASE MANAGEMENT"
            icon={<Database size={16} />}
            variant="glass"
            size="full"
            className="mb-6"
          >
            <PostgresPanel />
          </Window>
        </main>
      </div>
    </div>
  )
}
