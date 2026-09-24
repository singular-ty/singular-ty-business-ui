"use client"

import { Header } from "@/components/layout/header"
import { Sidebar } from "@/components/layout/sidebar"
import { Window } from "@/components/ui/window"
import { User } from "lucide-react"
import RecruitmentModule from "@/components/CommandHub/legacy/RecruitmentModule"

export default function RecruitPage() {
  return (
    <div className="flex h-screen bg-dark-base text-dark-800 dot-bg">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header title="GIFTED RECRUITMENT" />
        <main className="flex-1 overflow-auto p-6">
          <Window
            title="SPECIALIZED TALENT ACQUISITION"
            icon={<User size={16} />}
            variant="glass"
            size="full"
            className="mb-6"
          >
            <RecruitmentModule />
          </Window>
        </main>
      </div>
    </div>
  )
}
