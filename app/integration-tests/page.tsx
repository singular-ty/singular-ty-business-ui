"use client"

import { IntegrationTester } from "@/components/testing/integration-tester"
import { Header } from "@/components/layout/header"
import { Sidebar } from "@/components/layout/sidebar"

export default function IntegrationTestsPage() {
  return (
    <div className="flex h-screen bg-dark-base text-dark-800 dot-bg">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header title="INTEGRATION TESTING" />
        <main className="flex-1 overflow-auto p-6">
          <IntegrationTester />
        </main>
      </div>
    </div>
  )
}
