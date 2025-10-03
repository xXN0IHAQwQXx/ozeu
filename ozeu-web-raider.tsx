"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card } from "@/components/ui/card"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Switch } from "@/components/ui/switch"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { ChevronRight } from "lucide-react"

export function WebRaider() {
  const [tokens, setTokens] = useState("")
  const [serverId, setServerId] = useState("")
  const [channelIds, setChannelIds] = useState("")
  const [messageType, setMessageType] = useState("normal")
  const [enableMention, setEnableMention] = useState(false)
  const [enableRandomize, setEnableRandomize] = useState(false)
  const [sendInterval, setSendInterval] = useState("0")
  const [sendLimit, setSendLimit] = useState("0")
  const [isRunning, setIsRunning] = useState(false)

  const handleAutoGetChannels = () => {
    alert("チャンネル自動取得機能は開発中です")
  }

  const handleStart = () => {
    if (!tokens.trim() || !serverId.trim() || !channelIds.trim()) {
      alert("トークン、サーバーID、チャンネルIDを入力してください")
      return
    }
    setIsRunning(true)
    alert("実行を開始しました")
  }

  const handleStop = () => {
    setIsRunning(false)
    alert("スパムを停止しました")
  }

  const handleLeaveServer = () => {
    if (confirm("サーバーから退出しますか？")) {
      alert("サーバーから退出しました")
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl bg-gray-800/90 backdrop-blur-sm border-gray-700 p-8 shadow-2xl">
        <h1 className="text-3xl font-bold text-center mb-8 text-indigo-300">OZEU Web Spammer</h1>

        <div className="space-y-6">
          {/* トークン */}
          <div className="space-y-2">
            <Label className="text-gray-200 text-base">トークン</Label>
            <Textarea
              placeholder="カンマ / 改行 / スペースで区切る&#10;MTM1ODc4MTMzNTIzMTU1****,MTEwMDU5Njc1NjQ1jQ1NjE2Mw****,..."
              value={tokens}
              onChange={(e) => setTokens(e.target.value)}
              rows={4}
              className="bg-gray-900/70 border-gray-600 text-gray-100 font-mono text-sm resize-none"
              disabled={isRunning}
            />
          </div>

          {/* サーバーID */}
          <div className="space-y-2">
            <Label className="text-gray-200 text-base">サーバーID</Label>
            <Input
              placeholder="123456789012345678"
              value={serverId}
              onChange={(e) => setServerId(e.target.value)}
              className="bg-gray-900/70 border-gray-600 text-gray-100 font-mono"
              disabled={isRunning}
            />
          </div>

          {/* チャンネルID */}
          <div className="space-y-2">
            <Label className="text-gray-200 text-base">チャンネルID</Label>
            <Textarea
              placeholder="カンマ / 改行 / スペースで区切る&#10;123456789012345678,123456789012345678,..."
              value={channelIds}
              onChange={(e) => setChannelIds(e.target.value)}
              rows={3}
              className="bg-gray-900/70 border-gray-600 text-gray-100 font-mono text-sm resize-none"
              disabled={isRunning}
            />
          </div>

          {/* チャンネル自動取得ボタン */}
          <Button
            onClick={handleAutoGetChannels}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold"
            disabled={isRunning}
          >
            チャンネル自動取得
          </Button>

          {/* メッセージ内容 */}
          <div className="space-y-3">
            <Label className="text-gray-200 text-base">メッセージ内容</Label>
            <RadioGroup value={messageType} onValueChange={setMessageType} disabled={isRunning}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="normal" id="normal" className="border-gray-500" />
                <Label htmlFor="normal" className="text-gray-300 font-normal cursor-pointer">
                  通常宣伝文
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="crash" id="crash" className="border-gray-500" />
                <Label htmlFor="crash" className="text-gray-300 font-normal cursor-pointer">
                  クラッシュGIF宣伝文
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="block" id="block" className="border-gray-500" />
                <Label htmlFor="block" className="text-gray-300 font-normal cursor-pointer">
                  ブロック回避宣伝文
                </Label>
              </div>
            </RadioGroup>
          </div>

          {/* 全体メンション */}
          <div className="flex items-center justify-between py-2">
            <Label className="text-gray-200 text-base">全体メンション</Label>
            <Switch checked={enableMention} onCheckedChange={setEnableMention} disabled={isRunning} />
          </div>

          {/* メッセージのランダマイズ */}
          <div className="flex items-center justify-between py-2">
            <Label className="text-gray-200 text-base">メッセージのランダマイズ</Label>
            <Switch checked={enableRandomize} onCheckedChange={setEnableRandomize} disabled={isRunning} />
          </div>

          {/* メッセージ送信間隔と上限 */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-gray-200 text-sm">メッセージ送信間隔</Label>
              <div className="flex items-center gap-2">
                <Input
                  type="number"
                  value={sendInterval}
                  onChange={(e) => setSendInterval(e.target.value)}
                  className="bg-gray-900/70 border-gray-600 text-gray-100"
                  disabled={isRunning}
                />
                <span className="text-gray-400 text-sm">秒</span>
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-gray-200 text-sm">メッセージ送信上限</Label>
              <div className="flex items-center gap-2">
                <Input
                  type="number"
                  value={sendLimit}
                  onChange={(e) => setSendLimit(e.target.value)}
                  className="bg-gray-900/70 border-gray-600 text-gray-100"
                  disabled={isRunning}
                />
                <span className="text-gray-400 text-sm">回</span>
              </div>
            </div>
          </div>

          {/* メンション設定 */}
          <Collapsible>
            <CollapsibleTrigger className="flex items-center gap-2 text-gray-200 hover:text-white transition-colors">
              <ChevronRight className="h-4 w-4" />
              <span className="font-semibold">メンション設定</span>
            </CollapsibleTrigger>
            <CollapsibleContent className="mt-3 pl-6 text-gray-400 text-sm">
              メンション設定の詳細オプションはここに表示されます
            </CollapsibleContent>
          </Collapsible>

          {/* 投票設定 */}
          <Collapsible>
            <CollapsibleTrigger className="flex items-center gap-2 text-gray-200 hover:text-white transition-colors">
              <ChevronRight className="h-4 w-4" />
              <span className="font-semibold">投票設定</span>
            </CollapsibleTrigger>
            <CollapsibleContent className="mt-3 pl-6 text-gray-400 text-sm">
              投票設定の詳細オプションはここに表示されます
            </CollapsibleContent>
          </Collapsible>

          {/* 実行ボタン */}
          <Button
            onClick={handleStart}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-6 text-lg shadow-lg"
            disabled={isRunning}
          >
            実行
          </Button>

          {/* スパム停止とサーバー退出ボタン */}
          <div className="grid grid-cols-2 gap-4">
            <Button
              onClick={handleStop}
              className="bg-red-600 hover:bg-red-700 text-white font-semibold py-3"
              disabled={!isRunning}
            >
              スパム停止
            </Button>
            <Button
              onClick={handleLeaveServer}
              className="bg-red-700 hover:bg-red-800 text-white font-semibold py-3"
              disabled={isRunning}
            >
              サーバー退出
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
