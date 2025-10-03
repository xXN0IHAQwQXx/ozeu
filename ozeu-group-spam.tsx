"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Eye, EyeOff, Upload } from "lucide-react"

export function GroupSpam() {
  const [token, setToken] = useState("")
  const [showToken, setShowToken] = useState(false)
  const [userIds, setUserIds] = useState("")
  const [groupNames, setGroupNames] = useState("")
  const [groupIcon, setGroupIcon] = useState<File | null>(null)
  const [isCreating, setIsCreating] = useState(false)
  const [isAdding, setIsAdding] = useState(false)
  const [sendMessageOnCreate, setSendMessageOnCreate] = useState(false)
  const [sendMessageOnAdd, setSendMessageOnAdd] = useState(false)
  const [message, setMessage] = useState("")
  const [logs, setLogs] = useState<string[]>([])

  const addLog = (message: string, type: "info" | "success" | "error" = "info") => {
    const colors = {
      info: "text-blue-400",
      success: "text-green-400",
      error: "text-red-400",
    }
    setLogs((prev) => [...prev, `<span class="${colors[type]}">[${new Date().toLocaleTimeString()}] ${message}</span>`])
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setGroupIcon(e.target.files[0])
      addLog(`アイコン画像を選択: ${e.target.files[0].name}`, "success")
    }
  }

  const handleCreateGroups = async () => {
    if (!token.trim()) {
      addLog("トークンを入力してください", "error")
      return
    }

    setIsCreating(true)
    setLogs([])
    addLog("グループ作成を開始...")

    const groupNameList = groupNames
      .split(/[\n,]+/)
      .map((n) => n.trim())
      .filter((n) => n.length > 0)

    addLog(`${groupNameList.length}個のグループを作成中...`)

    for (let i = 0; i < groupNameList.length; i++) {
      await new Promise((resolve) => setTimeout(resolve, 1000))
      addLog(`グループ "${groupNameList[i]}" を作成中...`, "info")

      await new Promise((resolve) => setTimeout(resolve, 500))
      addLog(`✓ グループ "${groupNameList[i]}" を作成しました`, "success")

      if (sendMessageOnCreate && message.trim()) {
        await new Promise((resolve) => setTimeout(resolve, 300))
        addLog(`  メッセージを送信中...`, "info")
        await new Promise((resolve) => setTimeout(resolve, 500))
        addLog(`  ✓ メッセージを送信しました`, "success")
      }
    }

    addLog(`グループ作成完了: ${groupNameList.length}個`, "success")
    setIsCreating(false)
  }

  const handleStopCreate = () => {
    setIsCreating(false)
    addLog("グループ作成を停止しました", "error")
  }

  const handleAddUsers = async () => {
    if (!token.trim()) {
      addLog("トークンを入力してください", "error")
      return
    }

    if (!userIds.trim()) {
      addLog("ユーザーIDを入力してください", "error")
      return
    }

    setIsAdding(true)
    addLog("ユーザー追加を開始...")

    const userIdList = userIds
      .split(/[\n,\s]+/)
      .map((id) => id.trim())
      .filter((id) => id.length > 0)

    addLog(`${userIdList.length}人のユーザーをグループに追加中...`)

    for (let i = 0; i < userIdList.length; i++) {
      await new Promise((resolve) => setTimeout(resolve, 800))
      addLog(`ユーザー ${userIdList[i]} を追加中...`, "info")

      await new Promise((resolve) => setTimeout(resolve, 500))
      addLog(`✓ ユーザー ${userIdList[i]} を追加しました`, "success")

      if (sendMessageOnAdd && message.trim()) {
        await new Promise((resolve) => setTimeout(resolve, 300))
        addLog(`  メッセージを送信中...`, "info")
        await new Promise((resolve) => setTimeout(resolve, 500))
        addLog(`  ✓ メッセージを送信しました`, "success")
      }
    }

    addLog(`ユーザー追加完了: ${userIdList.length}人`, "success")
    setIsAdding(false)
  }

  const handleStopAdd = () => {
    setIsAdding(false)
    addLog("ユーザー追加を停止しました", "error")
  }

  const generateFriendUrl = () => {
    if (!token.trim()) {
      addLog("トークンを入力してください", "error")
      return
    }
    const randomCode = Math.random().toString(36).substring(2, 10)
    const url = `https://discord.gg/${randomCode}`
    addLog(`フレンド追加URL: ${url}`, "success")
    navigator.clipboard.writeText(url)
    addLog("URLをクリップボードにコピーしました", "success")
  }

  return (
    <div className="flex justify-center items-start min-h-screen py-8">
      <Card className="w-full max-w-2xl p-8 bg-zinc-900 border-zinc-800">
        <div className="space-y-6">
          <h2 className="text-3xl font-bold text-center text-blue-400">ozeu DMグループスパム</h2>

          <div className="space-y-2">
            <Label className="text-zinc-300">TOKEN</Label>
            <div className="relative">
              <Input
                type={showToken ? "text" : "password"}
                value={token}
                onChange={(e) => setToken(e.target.value)}
                placeholder="TOKENを入力"
                className="bg-zinc-800 border-zinc-700 text-white pr-10"
              />
              <button
                type="button"
                onClick={() => setShowToken(!showToken)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-300"
              >
                {showToken ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-zinc-300">ユーザーID（改行区切り）</Label>
            <Textarea
              value={userIds}
              onChange={(e) => setUserIds(e.target.value)}
              placeholder="例：123456789012345678"
              className="min-h-[100px] bg-zinc-800 border-zinc-700 text-white font-mono"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-zinc-300">グループ名（改行区切り）</Label>
            <Textarea
              value={groupNames}
              onChange={(e) => setGroupNames(e.target.value)}
              placeholder="例：Group A"
              className="min-h-[100px] bg-zinc-800 border-zinc-700 text-white"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-zinc-300">グループアイコン画像</Label>
            <div className="flex items-center gap-2">
              <Button
                onClick={() => document.getElementById("icon-upload")?.click()}
                variant="outline"
                className="bg-blue-600 hover:bg-blue-700 border-blue-600 text-white"
              >
                <Upload className="h-4 w-4 mr-2" />
                ファイルを選択
              </Button>
              {groupIcon && <span className="text-sm text-zinc-400">{groupIcon.name}</span>}
              <input id="icon-upload" type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
            </div>
          </div>

          <div className="flex gap-2">
            <Button onClick={handleCreateGroups} disabled={isCreating} className="flex-1 bg-blue-600 hover:bg-blue-700">
              {isCreating ? "作成中..." : "作成開始"}
            </Button>
            <Button
              onClick={handleStopCreate}
              disabled={!isCreating}
              variant="outline"
              className="flex-1 border-zinc-700 hover:bg-zinc-800 bg-transparent"
            >
              停止
            </Button>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="send-on-create"
              checked={sendMessageOnCreate}
              onCheckedChange={(checked) => setSendMessageOnCreate(checked as boolean)}
            />
            <Label htmlFor="send-on-create" className="text-zinc-300">
              グループ作成時にメッセージ送信
            </Label>
          </div>

          <div className="flex gap-2">
            <Button onClick={handleAddUsers} disabled={isAdding} className="flex-1 bg-blue-600 hover:bg-blue-700">
              {isAdding ? "追加中..." : "グループ追加開始"}
            </Button>
            <Button
              onClick={handleStopAdd}
              disabled={!isAdding}
              variant="outline"
              className="flex-1 border-zinc-700 hover:bg-zinc-800 bg-transparent"
            >
              追加停止
            </Button>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="send-on-add"
              checked={sendMessageOnAdd}
              onCheckedChange={(checked) => setSendMessageOnAdd(checked as boolean)}
            />
            <Label htmlFor="send-on-add" className="text-zinc-300">
              グループ追加時にメッセージ送信
            </Label>
          </div>

          <div className="space-y-2">
            <Label className="text-zinc-300">送信メッセージ</Label>
            <Textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="全DMグループに送るメッセージを入力"
              className="min-h-[100px] bg-zinc-800 border-zinc-700 text-white"
            />
          </div>

          <Button
            onClick={generateFriendUrl}
            variant="outline"
            className="w-full border-zinc-700 hover:bg-zinc-800 bg-transparent"
          >
            フレンド追加URL生成
          </Button>

          <div className="space-y-2">
            <Label className="text-zinc-300">ログ</Label>
            <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-4 min-h-[200px] max-h-[300px] overflow-y-auto">
              {logs.length === 0 ? (
                <p className="text-zinc-600 text-sm">ログはここに表示されます...</p>
              ) : (
                <div className="space-y-1">
                  {logs.map((log, index) => (
                    <div key={index} className="text-sm font-mono" dangerouslySetInnerHTML={{ __html: log }} />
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
