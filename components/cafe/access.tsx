"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { MapPin, Clock, Calendar, Phone } from "lucide-react"

export function Access() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="access" className="relative py-24 md:py-32 lg:py-48 bg-secondary/30 overflow-hidden">
      {/* Decorative background blurs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl translate-y-1/2" />
      
      <div ref={ref} className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 md:mb-24"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-foreground font-serif">
            Access
          </h2>
          <div className="mt-6 w-12 h-0.5 bg-primary mx-auto" />
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-center">
          {/* Map Image Section */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full lg:w-1/2"
          >
            <a 
              href="https://www.google.com/maps/search/?api=1&query=東京都渋谷区神宮前1-2-3" 
              target="_blank" 
              rel="noopener noreferrer"
              className="block relative aspect-square md:aspect-[4/3] lg:aspect-square rounded-[2rem] overflow-hidden shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] group"
            >
              <img 
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1200" 
                alt="Map to Cafe Nest" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out"
              />
              <div className="absolute inset-0 border border-black/5 rounded-[2rem] pointer-events-none transition-colors group-hover:bg-black/5" />
              
              {/* Glassmorphism Map Pin */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className="relative flex items-center justify-center w-16 h-16 bg-white/70 backdrop-blur-md rounded-full shadow-lg border border-white/40 transition-transform duration-300 group-hover:scale-110">
                  <MapPin className="w-8 h-8 text-primary" />
                  {/* Ping animation */}
                  <span className="absolute inset-0 rounded-full border border-primary/40 animate-ping" />
                </div>
              </div>
            </a>
          </motion.div>

          {/* Info Section */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="w-full lg:w-1/2"
          >
            <div className="bg-white/60 dark:bg-black/40 backdrop-blur-2xl border border-white/50 dark:border-white/10 rounded-[2rem] p-8 md:p-12 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
              <h3 className="text-3xl md:text-4xl font-cormorant font-light tracking-[0.1em] mb-8 text-foreground">
                cafeNest
              </h3>
              
              <ul className="space-y-8">
                <li className="flex items-start gap-5">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1.5">住所</h4>
                    <p className="text-muted-foreground leading-relaxed">
                      〒150-0000<br />
                      東京都渋谷区神宮前1-2-3<br />
                      ネストビル 1F
                    </p>
                  </div>
                </li>
                
                <li className="flex items-start gap-5">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1.5">営業時間</h4>
                    <p className="text-muted-foreground leading-relaxed">
                      平日 10:00 - 20:00 (L.O. 19:30)<br />
                      土日祝 09:00 - 21:00 (L.O. 20:30)
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-5">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Calendar className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1.5">定休日</h4>
                    <p className="text-muted-foreground leading-relaxed">
                      毎週水曜日、第2・第4木曜日
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-5">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1.5">電話番号</h4>
                    <p className="text-muted-foreground leading-relaxed">
                      03-1234-5678
                    </p>
                  </div>
                </li>
              </ul>

              <div className="mt-10 pt-8 border-t border-black/5 dark:border-white/5">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=東京都渋谷区神宮前1-2-3"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-full bg-foreground text-background hover:bg-primary hover:text-primary-foreground font-medium rounded-xl py-4 px-6 transition-all duration-300 shadow-md hover:shadow-xl hover:-translate-y-0.5"
                >
                  Google Maps で開く
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
