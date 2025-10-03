"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, Bot } from "lucide-react"

export function BotLinks() {
  const bots = [
    {
      id: 1,
      name: "Bot 1",
      url: "https://discord.com/oauth2/authorize?client_id=1422217233819766896",
    },
    {
      id: 2,
      name: "Bot 2",
      url: "https://discord.com/oauth2/authorize?client_id=1407400506409881650&permissions=8&integration_type=0&scope=bot+applications.commands",
    },
  ]

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Card className="border-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-2xl">
            <Bot className="h-6 w-6" />
            Discord Bot招待リンク
          </CardTitle>
          <CardDescription>以下のリンクからBotをサーバーに招待できます</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {bots.map((bot) => (
            <div
              key={bot.id}
              className="flex items-center justify-between p-4 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <Bot className="h-5 w-5 text-primary" />
                <span className="font-medium">{bot.name}</span>
              </div>
              <Button onClick={() => window.open(bot.url, "_blank")} className="gap-2">
                招待する
                <ExternalLink className="h-4 w-4" />
              </Button>
            </div>
          ))}

          <div className="mt-6 p-4 rounded-lg bg-muted/50 border">
            <h3 className="font-semibold mb-2">URLリスト</h3>
            <div className="space-y-2 text-sm font-mono break-all">
              {bots.map((bot) => (
                <div key={bot.id} className="p-2 bg-background rounded border">
                  {bot.url}
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
