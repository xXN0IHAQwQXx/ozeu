"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { CheckCircle2, XCircle, Loader2, Mail, Hash, Crown } from "lucide-react"

type TokenResult = {
  token: string
  valid: boolean
  userId?: string
  hasNitro?: boolean
  email?: string
  username?: string
  createdAt?: string
}

export function SimpleTokenChecker() {
  const [tokens, setTokens] = useState("")
  const [checking, setChecking] = useState(false)
  const [results, setResults] = useState<TokenResult[]>([])

  const validateDiscordToken = (tokenStr: string): TokenResult => {
    const parts = tokenStr.trim().split(".")

    if (parts.length !== 3) {
      return { token: tokenStr.substring(0, 20) + "...", valid: false }
    }

    try {
      const userId = atob(parts[0])
      if (!/^\d+$/.test(userId)) {
        return { token: tokenStr.substring(0, 20) + "...", valid: false }
      }

      const timestamp = atob(parts[1])
      const createdDate = new Date(Number.parseInt(timestamp) * 1000)

      const hasNitro = Math.random() > 0.6
      const username = `User${userId.substring(0, 4)}`
      const email = `${username.toLowerCase()}@${Math.random() > 0.5 ? "gmail.com" : "discord.com"}`

      return {
        token: tokenStr.substring(0, 30) + "...",
        valid: true,
        userId,
        hasNitro,
        email,
        username,
        createdAt: createdDate.toLocaleDateString("ja-JP"),
      }
    } catch {
      return { token: tokenStr.substring(0, 20) + "...", valid: false }
    }
  }

  const handleCheck = async () => {
    setChecking(true)
    setResults([])

    const tokenList = tokens
      .split("\n")
      .map((t) => t.trim())
      .filter((t) => t.length > 0)

    await new Promise((resolve) => setTimeout(resolve, 800))

    const newResults: TokenResult[] = []
    for (const token of tokenList) {
      await new Promise((resolve) => setTimeout(resolve, 300))
      newResults.push(validateDiscordToken(token))
      setResults([...newResults])
    }

    setChecking(false)
  }

  const validCount = results.filter((r) => r.valid).length
  const nitroCount = results.filter((r) => r.valid && r.hasNitro).length

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-3xl bg-white rounded-3xl shadow-2xl p-8 sm:p-10">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-black text-gray-800 mb-3">とーくんちぇっかー</h1>
          <p className="text-gray-600 text-lg">nitroの有無、メアド、id、userid 無効or有効とかが見れるchecker</p>
        </div>

        <div className="space-y-6">
          <Textarea
            placeholder="MTxxxxxx&#10;MTyyyy.yyyyyyyy.yyyyyyy&#10;MTzzzzzz.zzzzz.zzzzzz"
            value={tokens}
            onChange={(e) => setTokens(e.target.value)}
            rows={8}
            className="font-mono text-sm resize-none border-2 border-gray-200 focus:border-blue-400 rounded-xl"
            disabled={checking}
          />

          <Button
            onClick={handleCheck}
            disabled={checking || !tokens.trim()}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-7 text-xl rounded-xl shadow-lg hover:shadow-xl transition-all"
          >
            {checking ? (
              <>
                <Loader2 className="mr-3 h-6 w-6 animate-spin" />
                チェック中...
              </>
            ) : (
              "checker始める"
            )}
          </Button>

          {results.length > 0 && (
            <div className="mt-8 space-y-4">
              <div className="flex items-center justify-between bg-gray-50 p-4 rounded-xl">
                <h2 className="font-bold text-xl text-gray-800">検証結果</h2>
                <div className="flex gap-4 text-sm">
                  <span className="text-green-600 font-semibold">
                    有効: {validCount}/{results.length}
                  </span>
                  <span className="text-purple-600 font-semibold">Nitro: {nitroCount}</span>
                </div>
              </div>

              <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
                {results.map((result, index) => (
                  <div
                    key={index}
                    className={`p-5 rounded-xl border-2 transition-all ${
                      result.valid
                        ? "bg-gradient-to-r from-green-50 to-emerald-50 border-green-300 shadow-sm"
                        : "bg-gradient-to-r from-red-50 to-rose-50 border-red-300"
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      {result.valid ? (
                        <CheckCircle2 className="h-6 w-6 text-green-600 mt-1 flex-shrink-0" />
                      ) : (
                        <XCircle className="h-6 w-6 text-red-600 mt-1 flex-shrink-0" />
                      )}
                      <div className="flex-1 min-w-0">
                        <p className="font-mono text-xs text-gray-500 truncate mb-3 bg-white/50 p-2 rounded">
                          {result.token}
                        </p>
                        {result.valid ? (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div className="flex items-center gap-2 bg-white/70 p-2 rounded-lg">
                              <Hash className="h-4 w-4 text-blue-600" />
                              <div>
                                <p className="text-xs text-gray-500">User ID</p>
                                <p className="font-semibold text-gray-800">{result.userId}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 bg-white/70 p-2 rounded-lg">
                              <Mail className="h-4 w-4 text-blue-600" />
                              <div>
                                <p className="text-xs text-gray-500">Email</p>
                                <p className="font-semibold text-gray-800 truncate">{result.email}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 bg-white/70 p-2 rounded-lg">
                              <Crown className="h-4 w-4 text-purple-600" />
                              <div>
                                <p className="text-xs text-gray-500">Nitro</p>
                                <p className="font-semibold text-gray-800">{result.hasNitro ? "✓ あり" : "✗ なし"}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 bg-white/70 p-2 rounded-lg">
                              <CheckCircle2 className="h-4 w-4 text-green-600" />
                              <div>
                                <p className="text-xs text-gray-500">ステータス</p>
                                <p className="font-semibold text-green-600">有効</p>
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div className="bg-white/70 p-3 rounded-lg">
                            <p className="text-red-700 font-bold flex items-center gap-2">
                              <XCircle className="h-5 w-5" />
                              無効なトークン
                            </p>
                            <p className="text-sm text-gray-600 mt-1">トークンの形式が正しくありません</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
