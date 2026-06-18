"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef, useState } from "react"
import { X } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog"

const menuItems = [
  {
    name: "自家製バスクチーズケーキ",
    price: "580円",
    description: "毎朝店内で手作りしている人気No.1スイーツ。濃厚ながらも軽い口当たりが特徴。",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_e3czmqe3czmqe3cz.png-E3GgdFoIkOnfjFgb0AgfJHIMxHKNdQ.jpeg",
  },
  {
    name: "Nestブレンドコーヒー",
    price: "550円",
    description: "注文ごとにハンドドリップで淹れる深煎りブレンド。豊かな香りとコクが特徴。",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_bykodhbykodhbyko.png-dcriENzo3yKAEq8DrTL512is1RO1ZA.jpeg",
  },
  {
    name: "厚切りたまごサンドプレート",
    price: "980円",
    description: "地元のパン屋の食パンを使用。ランチタイムの人気メニュー。",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_pjx2snpjx2snpjx2.png-hnz7KqKOC00nr4VcDPujtM8y0TzbR2.jpeg",
  },
]

export function Menu() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <section id="menu" className="relative py-32 md:py-48 bg-gradient-to-b from-background via-secondary/20 to-background overflow-hidden">
      {/* Decorative blurs */}
      <div className="absolute top-1/4 -right-64 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -left-64 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div ref={ref} className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 md:mb-24"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-foreground font-serif">
            Menu
          </h2>
          <div className="mt-4 w-12 h-0.5 bg-primary mx-auto" />
        </motion.div>

        <div className="space-y-16 md:space-y-24">
          {menuItems.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.15 * index }}
              className={`flex flex-col ${
                index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              } gap-8 md:gap-12 items-center`}
            >
              {/* Image */}
              <div className="w-full md:w-1/2">
                <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] group">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out"
                  />
                  <div className="absolute inset-0 border border-black/5 dark:border-white/5 rounded-[2rem] pointer-events-none" />
                </div>
              </div>

              {/* Text Content */}
              <div className={`w-full md:w-1/2 ${index % 2 === 0 ? "md:pl-4" : "md:pr-4"}`}>
                <h3 className="text-2xl md:text-3xl font-bold text-foreground font-serif">
                  {item.name}
                </h3>
                <p className="mt-2 text-xl md:text-2xl font-semibold text-primary">
                  {item.price}
                </p>
                <p className="mt-4 text-muted-foreground leading-relaxed text-base md:text-lg">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Grand Menu Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-20 md:mt-28"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-center text-foreground font-serif mb-8">
            グランドメニュー
          </h3>
          
          <div 
            className="relative rounded-[2.5rem] overflow-hidden shadow-[0_20px_50px_-12px_rgba(0,0,0,0.15)] cursor-pointer group max-w-2xl mx-auto border border-black/5 dark:border-white/5"
            onClick={() => setIsModalOpen(true)}
          >
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-DUVSyrsjOFyr9j3ZHxvrgxXbE8QN1L.png"
              alt="Cafe Nest グランドメニュー"
              className="w-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-500 flex items-center justify-center opacity-0 group-hover:opacity-100">
              <span className="bg-white/90 backdrop-blur-md text-foreground px-8 py-4 rounded-full font-medium shadow-2xl scale-95 group-hover:scale-100 transition-all duration-500 ease-out">
                メニュー表を拡大して見る
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Full Menu Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-4xl w-[95vw] max-h-[95vh] p-0 overflow-hidden bg-transparent border-none shadow-none">
          <DialogTitle className="sr-only">Cafe Nest グランドメニュー</DialogTitle>
          <div className="relative">
            <DialogClose className="absolute -top-12 right-0 z-10 p-2 rounded-full bg-white/90 backdrop-blur-sm hover:bg-white transition-colors shadow-lg">
              <X className="w-6 h-6 text-foreground" />
              <span className="sr-only">閉じる</span>
            </DialogClose>
            <div className="rounded-lg overflow-hidden bg-white shadow-2xl">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-DUVSyrsjOFyr9j3ZHxvrgxXbE8QN1L.png"
                alt="Cafe Nest グランドメニュー 全体"
                className="w-full h-auto"
              />
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  )
}
