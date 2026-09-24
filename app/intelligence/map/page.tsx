"use client"

import { Header } from "@/components/layout/header"
import { Sidebar } from "@/components/layout/sidebar"
import { Window } from "@/components/ui/window"
import { Globe } from "lucide-react"
import KeplerMap from "@/components/CommandHub/legacy/KeplerMap"

export default function MapPage() {
  return (
    <div className="flex h-screen bg-dark-base text-dark-800 dot-bg">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header title="MAP INTEGRATION" />
        <main className="flex-1 overflow-auto p-6">
          <Window
            title="GEOSPATIAL VISUALIZATION"
            icon={<Globe size={16} />}
            variant="glass"
            size="full"
            className="mb-6"
          >
            <KeplerMap />
          </Window>
        </main>
      </div>
    </div>
  )
}
