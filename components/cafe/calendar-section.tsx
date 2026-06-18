"use client"

import React, { useState, useEffect } from "react"
import { CalendarIcon, ChevronLeft, ChevronRight, Clock } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { ReservationModal } from "./reservation-modal"

export function CalendarSection() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState<Date>(new Date())
  const [busySlots, setBusySlots] = useState<{ start: string, end: string, reason?: string }[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/calendar', { cache: "no-store" })
      .then(res => res.json())
      .then(data => {
        if (data.busySlots) {
          setBusySlots(data.busySlots)
        }
        setLoading(false)
      })
      .catch(err => {
        console.error(err)
        setLoading(false)
      })

    // グローバルな予約成功イベントを購読し、即座にカレンダーに反映させる
    const handleReservationSuccess = (e: Event) => {
      const customEvent = e as CustomEvent<{ date: string, time: string }>;
      const { date, time } = customEvent.detail;
      const start = new Date(`${date}T${time}:00`);
      const end = new Date(start.getTime() + 60 * 60 * 1000); // 1時間枠
      setBusySlots(prev => [...prev, { start: start.toISOString(), end: end.toISOString() }]);
    };

    window.addEventListener('reservation-success', handleReservationSuccess);
    return () => {
      window.removeEventListener('reservation-success', handleReservationSuccess);
    };
  }, [])

  // タイムゾーンを考慮した日付比較用の文字列生成 (YYYY-MM-DD)
  const toDateString = (date: Date) => {
    return date.toLocaleDateString('ja-JP', { year: 'numeric', month: '2-digit', day: '2-digit' }).replace(/\//g, '-')
  }

  const selectedDateStr = toDateString(selectedDate)

  const slotsForSelectedDate = busySlots.filter(slot => {
    if (!slot.start) return false
    const slotDate = new Date(slot.start)
    return toDateString(slotDate) === selectedDateStr
  }).sort((a, b) => new Date(a.start).getTime() - new Date(b.start).getTime())

  // カレンダー構築
  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()
  const firstDay = new Date(year, month, 1)
  const lastDay = new Date(year, month + 1, 0)
  const startingDayOfWeek = firstDay.getDay()
  const daysInMonth = lastDay.getDate()

  const days = []
  for (let i = 0; i < startingDayOfWeek; i++) {
    days.push(null)
  }
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(new Date(year, month, i))
  }

  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1))
  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1))

  const todayStr = toDateString(new Date())

  return (
    <section id="calendar" className="relative py-32 overflow-hidden bg-zinc-50 dark:bg-zinc-950">
      {/* Subtle background micro-gradients for glassmorphism effect */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-zinc-200/50 dark:bg-zinc-800/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-stone-200/50 dark:bg-zinc-900/40 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000 pointer-events-none" />
      <div className="absolute -bottom-32 left-1/2 w-96 h-96 bg-zinc-300/30 dark:bg-zinc-800/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000 pointer-events-none" />

      <div className="container relative z-10 px-4 md:px-6 mx-auto max-w-5xl">
        <div className="flex flex-col items-center justify-center space-y-6 text-center mb-16 md:mb-24">
          <div className="inline-flex items-center justify-center p-3 bg-white/40 dark:bg-zinc-900/40 backdrop-blur-md rounded-2xl border border-white/50 dark:border-white/5 shadow-sm">
            <CalendarIcon className="w-5 h-5 text-zinc-500 dark:text-zinc-400 stroke-[1.5]" />
          </div>
          <div className="space-y-4">
            <h2 className="text-3xl md:text-5xl font-light tracking-wide text-zinc-800 dark:text-zinc-100 uppercase">
              Availability
            </h2>
            <div className="h-px w-12 bg-zinc-300 dark:bg-zinc-700 mx-auto" />
            <p className="max-w-[600px] text-zinc-500 dark:text-zinc-400 text-sm md:text-base tracking-wide font-light mx-auto leading-relaxed">
              最新の予約状況をリアルタイムでご確認いただけます。<br />
              赤丸のついている日は、すでに予約が入っている時間帯があります。
            </p>
          </div>
        </div>

        {/* Glassmorphism Container */}
        <div className="relative mx-auto rounded-[2.5rem] bg-white/40 dark:bg-zinc-900/40 backdrop-blur-2xl border border-white/60 dark:border-white/5 shadow-[0_8px_40px_-12px_rgba(0,0,0,0.1)] p-6 md:p-10 lg:p-12 transition-all duration-700 hover:shadow-[0_16px_60px_-15px_rgba(0,0,0,0.1)]">

          <div className="grid md:grid-cols-[1fr_minmax(300px,400px)] gap-10 md:gap-16">
            {/* 左側：カスタムカレンダー */}
            <div className="bg-white/50 dark:bg-zinc-950/50 rounded-[2rem] p-6 sm:p-8 shadow-inner border border-white/20 dark:border-zinc-800/50">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-xl sm:text-2xl font-light tracking-widest text-zinc-800 dark:text-zinc-200 uppercase">
                  {currentDate.toLocaleString('en-US', { month: 'long' })} <span className="text-zinc-400">{year}</span>
                </h3>
                <div className="flex gap-2">
                  <button onClick={prevMonth} className="p-3 rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition-colors text-zinc-500">
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button onClick={nextMonth} className="p-3 rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition-colors text-zinc-500">
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-7 gap-1 sm:gap-2 text-center mb-4">
                {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(d => (
                  <div key={d} className="text-[10px] tracking-widest text-zinc-400 uppercase font-medium py-2">
                    {d}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-1 sm:gap-2">
                {days.map((date, i) => {
                  if (!date) return <div key={`empty-${i}`} className="aspect-square" />

                  const dateStr = toDateString(date)
                  const isSelected = dateStr === selectedDateStr
                  const isToday = dateStr === todayStr
                  const isPast = date < new Date(new Date().setHours(0, 0, 0, 0))

                  // その日に予約が入っているか
                  const hasBooking = busySlots.some(slot => slot.start && toDateString(new Date(slot.start)) === dateStr)

                  return (
                    <button
                      key={i}
                      onClick={() => !isPast && setSelectedDate(date)}
                      disabled={isPast}
                      className={`
                        relative aspect-square rounded-full flex items-center justify-center text-sm sm:text-base transition-all duration-300
                        ${isPast ? 'opacity-30 cursor-not-allowed text-zinc-400 dark:text-zinc-600' : 'cursor-pointer hover:bg-white/80 dark:hover:bg-zinc-800'}
                        ${isSelected ? 'bg-zinc-800 text-white dark:bg-zinc-100 dark:text-zinc-950 font-medium hover:bg-zinc-800 dark:hover:bg-zinc-100 shadow-md' : 'text-zinc-700 dark:text-zinc-300'}
                        ${isToday && !isSelected ? 'border border-zinc-300 dark:border-zinc-600' : ''}
                      `}
                    >
                      {date.getDate()}
                      {hasBooking && !isPast && (
                        <span className={`absolute bottom-1.5 w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-zinc-400 dark:bg-zinc-500' : 'bg-red-400/80 dark:bg-red-500/80'}`} />
                      )}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* 右側：選択された日の詳細 */}
            <div className="flex flex-col py-2 h-full">
              <div className="mb-6">
                <h4 className="text-[10px] tracking-[0.2em] uppercase text-zinc-500 mb-2">Available Times</h4>
                <div className="flex items-end gap-3 border-b border-zinc-200 dark:border-zinc-800 pb-4">
                  <p className="text-2xl sm:text-3xl font-light text-zinc-800 dark:text-zinc-100">
                    {selectedDate.toLocaleDateString('ja-JP', { month: 'short', day: 'numeric' })}
                  </p>
                  <p className="text-lg text-zinc-400 font-light mb-0.5">
                    ({selectedDate.toLocaleDateString('ja-JP', { weekday: 'short' })})
                  </p>
                </div>
              </div>

              {/* 臨時休業などの特別な理由がある場合はバナーでお知らせする */}
              {!loading && slotsForSelectedDate.filter(s => s.reason).length > 0 && (
                <div className="mb-4 p-3 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50 rounded-xl text-red-800 dark:text-red-300 text-xs sm:text-sm flex items-start gap-2 shadow-sm">
                  <span className="font-bold shrink-0 mt-0.5">お知らせ:</span>
                  <span>
                    {Array.from(new Set(slotsForSelectedDate.filter(s => s.reason).map(s => s.reason))).join(' / ')}
                    のため、ご予約いただけない時間帯がございます。
                  </span>
                </div>
              )}

              <div className="flex-1 flex flex-col justify-between">
                {loading ? (
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 animate-pulse">
                    {Array.from({ length: 12 }).map((_, i) => (
                      <div key={i} className="h-16 bg-zinc-200/50 dark:bg-zinc-800/50 rounded-xl"></div>
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 sm:gap-3 max-h-[360px] overflow-y-auto pr-2 scrollbar-hide pb-4">
                    {Array.from({ length: 21 }, (_, i) => {
                      const h = Math.floor(i / 2) + 10;
                      const m = i % 2 === 0 ? "00" : "30";
                      return `${h.toString().padStart(2, '0')}:${m}`;
                    }).map((time) => {
                      // 状態の判定
                      const [h, m] = time.split(':').map(Number);
                      const slotDate = new Date(selectedDate);
                      slotDate.setHours(h, m, 0, 0);
                      
                      let status: 'available' | 'full' | 'past' = 'available';
                      
                      if (slotDate < new Date()) {
                        status = 'past';
                      } else {
                        const isOverlapping = slotsForSelectedDate.some(busy => {
                          const start = new Date(busy.start);
                          const end = new Date(busy.end);
                          // ユーザーの要望通り、予約開始時間からの枠だけをブロックする
                          // （16時予約の場合、16:00と16:30が×になる）
                          return slotDate >= start && slotDate < end;
                        });

                        if (isOverlapping) {
                          status = 'full';
                        }
                      }

                      const isDisabled = status === 'full' || status === 'past';
                      
                      let statusIcon = '◯';
                      let statusClass = 'text-zinc-800 dark:text-zinc-200 border-zinc-200 dark:border-zinc-700 hover:border-zinc-400 dark:hover:border-zinc-500 hover:bg-white dark:hover:bg-zinc-800/50 shadow-sm';
                      let iconClass = 'text-emerald-500 dark:text-emerald-400';

                      if (isDisabled) {
                        statusIcon = '×';
                        statusClass = 'text-zinc-400 dark:text-zinc-600 border-zinc-100 dark:border-zinc-800/50 bg-zinc-50/50 dark:bg-zinc-900/20 opacity-70 cursor-not-allowed';
                        iconClass = 'text-zinc-400 dark:text-zinc-600';
                      }

                      return (
                        <ReservationModal 
                          key={time} 
                          defaultDate={selectedDateStr} 
                          defaultTime={time}
                          onSuccess={(date, bookedTime) => {
                            // 1枠1組という前提で、即時「×」にするためローカルstateに反映する
                            const start = new Date(`${date}T${bookedTime}:00`);
                            const end = new Date(start.getTime() + 60 * 60 * 1000);
                            setBusySlots(prev => [...prev, { start: start.toISOString(), end: end.toISOString() }]);
                          }}
                        >
                          <motion.button
                            disabled={isDisabled}
                            layout
                            className={`flex flex-col items-center justify-center p-2.5 sm:p-3 rounded-xl border transition-colors duration-500 w-full group ${statusClass}`}
                          >
                            <span className="text-[13px] sm:text-base font-medium tracking-wider mb-1 opacity-90 group-hover:opacity-100">{time}</span>
                            <div className="h-5 sm:h-6 flex items-center justify-center overflow-hidden">
                              <AnimatePresence mode="popLayout">
                                <motion.span
                                  key={statusIcon}
                                  initial={{ opacity: 0, y: 10, scale: 0.8 }}
                                  animate={{ opacity: 1, y: 0, scale: 1 }}
                                  exit={{ opacity: 0, y: -10, scale: 0.8 }}
                                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                  className={`text-sm sm:text-base inline-block ${iconClass}`}
                                >
                                  {statusIcon}
                                </motion.span>
                              </AnimatePresence>
                            </div>
                          </motion.button>
                        </ReservationModal>
                      );
                    })}
                  </div>
                )}
                
                {/* 凡例 */}
                <div className="flex items-center justify-center gap-6 mt-6 pt-4 border-t border-zinc-100 dark:border-zinc-800/50">
                  <div className="flex items-center gap-1.5 text-[10px] sm:text-xs text-zinc-500">
                    <span className="text-emerald-500">◯</span> 空きあり
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] sm:text-xs text-zinc-500">
                    <span className="text-zinc-400">×</span> 満席
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
