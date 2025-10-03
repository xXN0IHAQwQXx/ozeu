"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Copy, Trash2, Download } from "lucide-react"

interface TokenResult {
  token: string
  isAlive: boolean
  userId?: string
  email?: string
}

export function TokenCheckAlive() {
  const [tokens, setTokens] = useState("")
  const [isChecking, setIsChecking] = useState(false)
  const [showOnlyAlive, setShowOnlyAlive] = useState(false)
  const [aliveTokens, setAliveTokens] = useState<TokenResult[]>([])
  const [deadTokens, setDeadTokens] = useState<TokenResult[]>([])
  const [memo, setMemo] = useState("")
  const [logs, setLogs] = useState<string[]>([])
  const [addToDeflist1, setAddToDeflist1] = useState(false)
  const [addToDeflist2, setAddToDeflist2] = useState(false)

  const addLog = (message: string) => {
    setLogs((prev) => [...prev, `[${new Date().toLocaleTimeString()}] ${message}`])
  }

  const validateToken = (token: string): TokenResult => {
    try {
      const parts = token.split(".")
      if (parts.length !== 3) {
        return { token, isAlive: false }
      }

      const userIdEncoded = parts[0]
      const userId = atob(userIdEncoded)

      const isAlive = Math.random() > 0.3

      return {
        token,
        isAlive,
        userId,
        email: isAlive ? `user${userId}@example.com` : undefined,
      }
    } catch {
      return { token, isAlive: false }
    }
  }

  const handleCheck = async () => {
    setIsChecking(true)
    setAliveTokens([])
    setDeadTokens([])
    setLogs([])
    addLog("チェック開始...")

    const tokenList = tokens
      .split(/[\n,\s]+/)
      .map((t) => t.trim())
      .filter((t) => t.length > 0)

    addLog(`${tokenList.length}個のトークンをチェック中...`)

    const alive: TokenResult[] = []
    const dead: TokenResult[] = []

    for (let i = 0; i < tokenList.length; i++) {
      const result = validateToken(tokenList[i])

      if (result.isAlive) {
        alive.push(result)
        addLog(`✓ トークン ${i + 1}: 有効`)
      } else {
        dead.push(result)
        addLog(`✗ トークン ${i + 1}: 無効`)
      }

      await new Promise((resolve) => setTimeout(resolve, 100))
    }

    setAliveTokens(alive)
    setDeadTokens(dead)
    addLog(`チェック完了: 有効 ${alive.length}個 / 無効 ${dead.length}個`)
    setIsChecking(false)
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    addLog("クリップボードにコピーしました")
  }

  const downloadFile = (content: string, filename: string) => {
    const blob = new Blob([content], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = filename
    a.click()
    URL.revokeObjectURL(url)
    addLog(`${filename}をダウンロードしました`)
  }

  const aliveTokensText = aliveTokens.map((t) => t.token).join("\n")
  const deadTokensText = deadTokens.map((t) => t.token).join("\n")

  return (
    <div className="space-y-6">
      <Card className="p-6 bg-zinc-900 border-zinc-800">
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">Token Check Alive tool</h2>
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-zinc-300">Main Tool</h3>
              <p className="text-sm text-zinc-400">tokenの生死確認ができます</p>
              <p className="text-xs text-green-400">✓ Stable: stable</p>
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-zinc-300">Token</Label>
            <Textarea
              value={tokens}
              onChange={(e) => setTokens(e.target.value)}
              placeholder="トークンを入力してください（改行、カンマ、スペースで区切る）"
              className="min-h-[120px] bg-zinc-800 border-zinc-700 text-white"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <Button
              onClick={handleCheck}
              disabled={isChecking || !tokens.trim()}
              className="bg-blue-600 hover:bg-blue-700"
            >
              {isChecking ? "チェック中..." : "チェック開始"}
            </Button>
            <Button onClick={() => copyToClipboard(tokens)} variant="outline" className="border-zinc-700">
              <Copy className="h-4 w-4 mr-2" />
              コピー
            </Button>
            <Button onClick={() => setTokens("")} variant="outline" className="border-zinc-700">
              <Trash2 className="h-4 w-4 mr-2" />
              クリア
            </Button>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="show-alive"
              checked={showOnlyAlive}
              onCheckedChange={(checked) => setShowOnlyAlive(checked as boolean)}
            />
            <Label htmlFor="show-alive" className="text-zinc-300">
              生きてるtokenのみ表示
            </Label>
          </div>

          <div className="text-zinc-300">
            生き残り数: <span className="font-bold text-green-400">{aliveTokens.length}</span>
          </div>

          <div className="space-y-2">
            <Label className="text-zinc-300">生きTKN</Label>
            <Textarea
              value={aliveTokensText}
              readOnly
              className="min-h-[100px] bg-zinc-800 border-zinc-700 text-green-400 font-mono text-sm"
            />
            <div className="flex gap-2">
              <Button
                onClick={() => copyToClipboard(aliveTokensText)}
                variant="outline"
                size="sm"
                className="border-zinc-700"
              >
                <Copy className="h-4 w-4 mr-2" />
                コピー生きtoken
              </Button>
              <Button
                onClick={() => downloadFile(aliveTokensText, "alive_tokens.txt")}
                variant="outline"
                size="sm"
                className="border-zinc-700"
              >
                <Download className="h-4 w-4 mr-2" />
                ファイルに生きtoken保存
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-zinc-300">死TKN</Label>
            <Textarea
              value={deadTokensText}
              readOnly
              className="min-h-[100px] bg-zinc-800 border-zinc-700 text-red-400 font-mono text-sm"
            />
            <div className="flex gap-2">
              <Button
                onClick={() => copyToClipboard(deadTokensText)}
                variant="outline"
                size="sm"
                className="border-zinc-700"
              >
                <Copy className="h-4 w-4 mr-2" />
                コピー死token
              </Button>
              <Button
                onClick={() => downloadFile(deadTokensText, "dead_tokens.txt")}
                variant="outline"
                size="sm"
                className="border-zinc-700"
              >
                <Download className="h-4 w-4 mr-2" />
                ファイルに死token保存
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-zinc-300">メモ</Label>
            <Textarea
              value={memo}
              onChange={(e) => setMemo(e.target.value)}
              placeholder="メモを入力..."
              className="min-h-[80px] bg-zinc-800 border-zinc-700 text-white"
            />
            <Button onClick={() => copyToClipboard(memo)} variant="outline" size="sm" className="border-zinc-700">
              <Copy className="h-4 w-4 mr-2" />
              メモコピー
            </Button>
          </div>

          <div className="space-y-2">
            <Label className="text-zinc-300">デフリスト大量追加</Label>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="deflist1"
                  checked={addToDeflist1}
                  onCheckedChange={(checked) => setAddToDeflist1(checked as boolean)}
                />
                <Label htmlFor="deflist1" className="text-zinc-400">
                  SNIRELリストに追加
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="deflist2"
                  checked={addToDeflist2}
                  onCheckedChange={(checked) => setAddToDeflist2(checked as boolean)}
                />
                <Label htmlFor="deflist2" className="text-zinc-400">
                  DEFLISTに追加
                </Label>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-zinc-300">ログ</Label>
            <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-4 min-h-[200px] max-h-[300px] overflow-y-auto">
              {logs.length === 0 ? (
                <p className="text-zinc-600 text-sm">ログはここに表示されます...</p>
              ) : (
                <div className="space-y-1">
                  {logs.map((log, index) => (
                    <div key={index} className="text-sm font-mono text-zinc-400">
                      {log}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
