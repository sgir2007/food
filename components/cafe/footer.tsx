"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Instagram, MapPin, Car, Clock } from "lucide-react"
import { ReservationModal } from "./reservation-modal"

export function Footer() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })

  return (
    <footer ref={ref} id="info" className="bg-[#2c2218] text-[#e8e4de]">
      {/* Main Footer Content */}
      <div className="max-w-6xl mx-auto px-6 py-16 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8"
        >
          {/* Column 1: Brand */}
          <div className="lg:col-span-1">
            <h3 className="text-3xl md:text-4xl font-cormorant font-light tracking-[0.1em] text-white mb-6">
              cafeNest
            </h3>
            <p className="text-[#a39c94] leading-relaxed mb-6">
              ほっと一息つける、街の小さな隠れ家。
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#3d3429] flex items-center justify-center hover:bg-[#4d4439] transition-colors duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#3d3429] flex items-center justify-center hover:bg-[#4d4439] transition-colors duration-300"
                aria-label="X (Twitter)"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#3d3429] flex items-center justify-center hover:bg-[#4d4439] transition-colors duration-300"
                aria-label="YouTube"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-5">Quick Links</h4>
            <nav className="space-y-3">
              <a
                href="#concept"
                className="block text-[#a39c94] hover:text-white transition-colors duration-300"
              >
                コンセプト
              </a>
              <a
                href="#menu"
                className="block text-[#a39c94] hover:text-white transition-colors duration-300"
              >
                メニュー
              </a>
              <a
                href="#faq"
                className="block text-[#a39c94] hover:text-white transition-colors duration-300"
              >
                よくあるご質問
              </a>
              <ReservationModal>
                <button className="block text-[#a39c94] hover:text-white transition-colors duration-300 text-left">
                  来店予約
                </button>
              </ReservationModal>
            </nav>
          </div>

          {/* Column 3: Access */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-5">Access</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#a39c94] flex-shrink-0 mt-0.5" />
                <a
                  href="https://www.google.com/maps/search/?api=1&query=北海道札幌市白石区"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#a39c94] hover:text-white transition-colors duration-300 border-b border-transparent hover:border-white/50"
                >
                  北海道札幌市白石区
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Car className="w-5 h-5 text-[#a39c94] flex-shrink-0 mt-0.5" />
                <span className="text-[#a39c94]">駐車場：3台 / 全20席</span>
              </div>
            </div>
          </div>

          {/* Column 4: Opening Hours */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-5">Opening Hours</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#a39c94] flex-shrink-0 mt-0.5" />
                <span className="text-[#a39c94]">営業時間：9:00〜18:00</span>
              </div>
              <div className="inline-block bg-primary/20 text-primary px-3 py-1.5 rounded-md text-sm font-medium">
                定休日：火曜日
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#3d3429]">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <p className="text-center text-sm text-[#6b6560]">
            © 2026 Cafe Nest. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
