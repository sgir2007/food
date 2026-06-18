"use client"

import React, { useState, useEffect } from "react"
import { createPortal } from "react-dom"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { X } from "lucide-react"

const timeOptions = Array.from({ length: 41 }, (_, i) => {
  const h = Math.floor(i / 4) + 10;
  const m = ["00", "15", "30", "45"][i % 4];
  return `${h}:${m}`;
});

export function ReservationModal({ 
  children,
  defaultDate,
  defaultTime,
  onSuccess
}: { 
  children: React.ReactNode
  defaultDate?: string
  defaultTime?: string
  onSuccess?: (date: string, time: string) => void
}) {
  const [isOpen, setIsOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  
  // 日付と時間の制限用ステート
  const [selectedDate, setSelectedDate] = useState("")

  // クライアントサイドでのみPortalを有効にするための処理
  useEffect(() => {
    setMounted(true)
    if (defaultDate) {
      setSelectedDate(defaultDate)
    } else {
      // 初期値として今日の日付を設定
      const today = new Date()
      const todayStr = today.toLocaleDateString("ja-JP", { year: "numeric", month: "2-digit", day: "2-digit" }).replace(/\//g, "-")
      setSelectedDate(todayStr)
    }
  }, [defaultDate])

  // Escキーで閉じる
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false)
    }
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown)
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "auto"
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown)
      document.body.style.overflow = "auto"
    }
  }, [isOpen])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    let submittedDate = ""
    let submittedTime = ""

    try {
      const formData = new FormData(e.currentTarget)
      const data = Object.fromEntries(formData.entries())
      
      // 日付と時間を結合してAPIに送るフォーマットにする
      if (data.date && data.time) {
        submittedDate = data.date as string
        submittedTime = data.time as string
        
        data.datetime = `${data.date} ${data.time}` // "2026-06-13 19:00" (メールやLINE表示用)
        
        // 正確なローカル時間（JST等）のDateオブジェクトを作成し、ISO文字列にする
        const [year, month, day] = submittedDate.split('-');
        const [hour, minute] = submittedTime.split(':');
        const localDate = new Date(Number(year), Number(month) - 1, Number(day), Number(hour), Number(minute), 0);
        data.isoDatetime = localDate.toISOString(); // カレンダー登録用
        
        delete data.date
        delete data.time
      }

      const response = await fetch("/api/reservation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })

      if (!response.ok) throw new Error("送信に失敗しました")

      alert("予約リクエストを送信しました！")
      setIsOpen(false)
      
      if (onSuccess && submittedDate && submittedTime) {
        onSuccess(submittedDate, submittedTime)
      }

      // 他のコンポーネント（カレンダー等）にも予約成功を通知する
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('reservation-success', {
          detail: { date: submittedDate, time: submittedTime }
        }));
      }
    } catch (error) {
      console.error(error)
      alert("エラーが発生しました。もう一度お試しください。")
    } finally {
      setIsSubmitting(false)
    }
  }

  const [busySlots, setBusySlots] = useState<{start: string, end: string}[]>([])

  // モーダルが開いた時にカレンダーの予約状況を取得
  useEffect(() => {
    if (isOpen) {
      fetch('/api/calendar', { cache: "no-store" })
        .then(res => res.json())
        .then(data => {
          if (data.busySlots) {
            setBusySlots(data.busySlots)
          }
        })
        .catch(console.error)
    }
  }, [isOpen])

  // 今日の日付文字列（YYYY-MM-DD）を取得
  const getTodayString = () => {
    return new Date().toLocaleDateString("ja-JP", { year: "numeric", month: "2-digit", day: "2-digit" }).replace(/\//g, "-")
  }

  // 指定した時間が過去、または既に予約済みかどうか判定する
  const isTimeDisabled = (timeStr: string) => {
    const [h, m] = timeStr.split(":").map(Number);
    
    // 1. 過去の時間チェック（今日の場合のみ）
    if (selectedDate === getTodayString()) {
      const now = new Date();
      const currentHour = now.getHours();
      const currentMinute = now.getMinutes();
      
      if (h < currentHour) return true;
      if (h === currentHour && m <= currentMinute) return true;
    }

    // 2. Googleカレンダーの予約状況チェック
    if (!selectedDate || busySlots.length === 0) return false;
    
    const [year, month, day] = selectedDate.split('-');
    // 予約枠の開始時間
    const slotStart = new Date(Number(year), Number(month) - 1, Number(day), h, m, 0);
    // 予約枠の終了時間（1時間枠と仮定）
    const slotEnd = new Date(slotStart.getTime() + 60 * 60 * 1000);

    const isOverlapping = busySlots.some(busy => {
      if (!busy.start || !busy.end) return false;
      const start = new Date(busy.start);
      const end = new Date(busy.end);
      return slotStart >= start && slotStart < end;
    });

    return isOverlapping;
  }

  // 子要素にonClickを注入
  const child = React.Children.only(children) as React.ReactElement<any>
  const trigger = React.cloneElement(child, {
    onClick: (e: React.MouseEvent) => {
      setIsOpen(true)
      if (child.props.onClick) child.props.onClick(e)
    }
  })

  return (
    <>
      {trigger}

      {mounted && createPortal(
        <AnimatePresence>
          {isOpen && (
            <>
              {/* Overlay - Awe-inspiring dark void with intense blur */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-2xl"
                onClick={() => setIsOpen(false)}
              >
                {/* 荘厳な光のエフェクト（微妙なグラデーション） */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-zinc-800/20 via-black/50 to-black/90 pointer-events-none" />
              </motion.div>

              {/* Modal Container */}
              <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 pointer-events-none perspective-[2000px]">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, rotateX: 10, y: 40 }}
                  animate={{ opacity: 1, scale: 1, rotateX: 0, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, rotateX: -5, y: 20 }}
                  transition={{
                    duration: 0.8,
                    ease: [0.16, 1, 0.3, 1] // Dramatic ease-out
                  }}
                  className="w-full max-w-[480px] max-h-[90vh] overflow-y-auto bg-zinc-950 border border-zinc-800/50 rounded-2xl p-8 pointer-events-auto relative scrollbar-hide shadow-[0_0_80px_-15px_rgba(255,255,255,0.03),0_40px_100px_-10px_rgba(0,0,0,1)] ring-1 ring-white/5 overflow-hidden"
                >
                  {/* Hyper-detailed wood texture layer */}
                  <div 
                    className="absolute inset-0 z-0 opacity-60 mix-blend-luminosity pointer-events-none"
                    style={{
                      backgroundImage: 'url("https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=2070")',
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                    }}
                  />
                  {/* Vignette & Depth layer */}
                  <div className="absolute inset-0 z-0 bg-gradient-to-b from-black/20 via-zinc-950/80 to-zinc-950/95 pointer-events-none" />

                  {/* Content Wrapper */}
                  <div className="relative z-10">
                    <button 
                      onClick={() => setIsOpen(false)}
                      className="absolute -top-2 -right-2 p-2 rounded-full text-zinc-500 hover:text-zinc-200 hover:bg-white/5 transition-all duration-500"
                    >
                      <X className="w-5 h-5" />
                    </button>

                    <div className="mb-10 mt-2">
                      <h2 className="text-3xl font-serif tracking-[0.15em] text-zinc-100 uppercase">
                        Reservation
                      </h2>
                      <div className="h-px w-12 bg-zinc-700/50 mt-4 mb-2" />
                      <p className="text-xs text-zinc-400 tracking-widest uppercase">
                        The Nest Experience
                      </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="space-y-2 group">
                        <Label htmlFor="name" className="text-zinc-400 text-[10px] tracking-[0.2em] uppercase transition-colors group-focus-within:text-zinc-200">Name</Label>
                        <Input id="name" name="name" required className="bg-zinc-900/40 backdrop-blur-sm border-x-0 border-t-0 border-b border-zinc-700/50 focus-visible:ring-0 focus-visible:border-zinc-400 rounded-none h-10 px-2 text-zinc-100 placeholder:text-zinc-600 transition-all shadow-none" placeholder="Taro Yamada" />
                      </div>
                      
                      <div className="space-y-2 group">
                        <Label htmlFor="email" className="text-zinc-400 text-[10px] tracking-[0.2em] uppercase transition-colors group-focus-within:text-zinc-200">Email</Label>
                        <Input id="email" name="email" type="email" required className="bg-zinc-900/40 backdrop-blur-sm border-x-0 border-t-0 border-b border-zinc-700/50 focus-visible:ring-0 focus-visible:border-zinc-400 rounded-none h-10 px-2 text-zinc-100 placeholder:text-zinc-600 transition-all shadow-none" placeholder="taro@example.com" />
                      </div>
                      
                      <div className="space-y-2 group">
                        <Label htmlFor="date" className="text-zinc-400 text-[10px] tracking-[0.2em] uppercase transition-colors group-focus-within:text-zinc-200">Date & Time</Label>
                        <div className="flex gap-4">
                          <Input 
                            id="date" 
                            name="date" 
                            type="date" 
                            required 
                            min={getTodayString()}
                            value={selectedDate}
                            onChange={(e) => setSelectedDate(e.target.value)}
                            className="flex-1 bg-zinc-900/40 backdrop-blur-sm border-x-0 border-t-0 border-b border-zinc-700/50 focus-visible:ring-0 focus-visible:border-zinc-400 rounded-none h-10 px-2 text-zinc-100 transition-all shadow-none [color-scheme:dark]" 
                          />
                          <div className="w-[120px]">
                            <Select name="time" required defaultValue={defaultTime}>
                              <SelectTrigger className="bg-zinc-900/40 backdrop-blur-sm border-x-0 border-t-0 border-b border-zinc-700/50 focus-visible:ring-0 focus-visible:border-zinc-400 rounded-none h-10 px-2 text-zinc-100 transition-all shadow-none">
                                <SelectValue placeholder="Time" />
                              </SelectTrigger>
                              <SelectContent className="bg-zinc-950/90 backdrop-blur-3xl border-zinc-800 rounded-xl shadow-2xl shadow-black z-[110]">
                                {timeOptions.map((time) => {
                                  const disabled = isTimeDisabled(time);
                                  return (
                                    <SelectItem 
                                      key={time} 
                                      value={time} 
                                      disabled={disabled}
                                      className={`rounded-lg text-sm py-2.5 ${disabled ? 'text-zinc-700 opacity-50 cursor-not-allowed' : 'text-zinc-300 cursor-pointer focus:bg-white/10 focus:text-white'}`}
                                    >
                                      {time}
                                    </SelectItem>
                                  );
                                })}
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-2 group">
                        <Label htmlFor="people" className="text-zinc-400 text-[10px] tracking-[0.2em] uppercase transition-colors group-focus-within:text-zinc-200">Guests</Label>
                        <Select name="people" required>
                          <SelectTrigger className="bg-zinc-900/40 backdrop-blur-sm border-x-0 border-t-0 border-b border-zinc-700/50 focus-visible:ring-0 focus-visible:border-zinc-400 rounded-none h-10 px-2 text-zinc-100 transition-all shadow-none">
                            <SelectValue placeholder="人数を選択" />
                          </SelectTrigger>
                          <SelectContent className="bg-zinc-950/90 backdrop-blur-3xl border-zinc-800 rounded-xl shadow-2xl shadow-black z-[110]">
                            <SelectItem value="1" className="rounded-lg cursor-pointer py-2.5 text-zinc-300 focus:bg-white/10 focus:text-white">1名</SelectItem>
                            <SelectItem value="2" className="rounded-lg cursor-pointer py-2.5 text-zinc-300 focus:bg-white/10 focus:text-white">2名</SelectItem>
                            <SelectItem value="3" className="rounded-lg cursor-pointer py-2.5 text-zinc-300 focus:bg-white/10 focus:text-white">3名</SelectItem>
                            <SelectItem value="4" className="rounded-lg cursor-pointer py-2.5 text-zinc-300 focus:bg-white/10 focus:text-white">4名以上</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="flex flex-col sm:flex-row justify-end gap-4 pt-10">
                        <Button type="button" variant="outline" onClick={() => setIsOpen(false)} className="rounded-none h-12 px-8 border-zinc-700/50 bg-transparent text-zinc-400 hover:bg-zinc-900/50 hover:text-zinc-200 transition-all duration-500 w-full sm:w-auto tracking-[0.1em] uppercase text-xs font-light backdrop-blur-sm">
                          Cancel
                        </Button>
                        <Button 
                          type="submit" 
                          disabled={isSubmitting}
                          className="rounded-none h-12 px-10 bg-zinc-100/90 backdrop-blur-md text-zinc-950 hover:bg-white shadow-[0_0_20px_rgba(255,255,255,0.15)] hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] hover:scale-[1.02] transition-all duration-700 w-full sm:w-auto tracking-[0.1em] uppercase text-xs font-medium disabled:opacity-50"
                        >
                          {isSubmitting ? "Sending..." : "Confirm"}
                        </Button>
                      </div>
                    </form>
                  </div>
                </motion.div>
              </div>
            </>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  )
}
