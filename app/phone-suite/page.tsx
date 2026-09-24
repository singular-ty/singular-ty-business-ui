"use client"

import { Header } from "@/components/layout/header"
import { Sidebar } from "@/components/layout/sidebar"
import { PhoneSuiteDemo } from "@/components/CommandHub/PhoneSuiteDemo"

export default function PhoneSuitePage() {
  return (
    <div className="flex h-screen bg-dark-base text-dark-800">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header title="PHONE SUITE - GRAPHENEOS CONTROL" />
        <main className="flex-1 overflow-auto p-6">
          <PhoneSuiteDemo />
        </main>
      </div>
    </div>
  )
}
