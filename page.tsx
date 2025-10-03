"use client"

import { useState } from "react"
import { SimpleTokenChecker } from "@/components/ozeu-token-checker"
import { TokenCheckAlive } from "@/components/ozeu-token-alive"
import { GroupSpam } from "@/components/ozeu-group-spam"
import { WebRaider } from "@/components/ozeu-web-raider"
import { BotLinks } from "@/components/ozeu-bot-links"
import { AuthProvider } from "@/components/ozeu-auth-provider"
import { Shield, Activity, Zap, Radio, Bot } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function Home() {
  return (
    <AuthProvider>
      <GroupManagementApp />
    </AuthProvider>
  )
}

function GroupManagementApp() {
  const [activeTab, setActiveTab] = useState("token")

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card sticky top-0 z-10">
        <div className="container mx-auto px-4 sm:px-6 py-4">
          <div className="text-center">
            <h1 className="oze-title oze-glow text-4xl sm:text-5xl font-black tracking-tight">Ozeu Platform</h1>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 lg:w-[1000px]">
            <TabsTrigger value="token" className="gap-2">
              <Shield className="h-4 w-4" />
              トークンチェッカー
            </TabsTrigger>
            <TabsTrigger value="check-alive" className="gap-2">
              <Activity className="h-4 w-4" />
              Token Check Alive
            </TabsTrigger>
            <TabsTrigger value="group-spam" className="gap-2">
              <Zap className="h-4 w-4" />
              グループスパム
            </TabsTrigger>
            <TabsTrigger value="raider" className="gap-2">
              <Radio className="h-4 w-4" />
              レイダー
            </TabsTrigger>
            <TabsTrigger value="bot" className="gap-2">
              <Bot className="h-4 w-4" />
              Bot
            </TabsTrigger>
          </TabsList>

          <TabsContent value="token" className="space-y-0">
            <SimpleTokenChecker />
          </TabsContent>

          <TabsContent value="check-alive" className="space-y-0">
            <TokenCheckAlive />
          </TabsContent>

          <TabsContent value="group-spam" className="space-y-0">
            <GroupSpam />
          </TabsContent>

          <TabsContent value="raider" className="space-y-0">
            <WebRaider />
          </TabsContent>

          <TabsContent value="bot" className="space-y-0">
            <BotLinks />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
