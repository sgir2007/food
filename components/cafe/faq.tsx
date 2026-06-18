"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqItems = [
  {
    question: "駐車場はありますか？",
    answer: "はい、店舗横に3台分の専用駐車スペースをご用意しております。",
  },
  {
    question: "席の予約はできますか？",
    answer: "はい、当サイトの「来店予約」ボタン、またはお電話にて承っております。",
  },
  {
    question: "一人でも入りやすいですか？",
    answer: "お一人様でもゆったり過ごせるカウンター席をご用意しております。読書や作業など、思い思いの時間をお過ごしください。",
  },
  {
    question: "テイクアウトは可能ですか？",
    answer: "はい、ドリンクと焼き菓子はすべてテイクアウト可能です。",
  },
]

export function FAQ() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section 
      id="faq" 
      className="relative py-24 md:py-32 lg:py-40 bg-cover bg-center bg-fixed"
      style={{
        backgroundImage: `url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_qjoc49qjoc49qjoc.png-oyGwDPjfvrVt19toj1BwM3dM1NGV8l.jpeg')`
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/70" />
      
      <div ref={ref} className="relative z-10 max-w-3xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-white font-serif">
            よくあるご質問
          </h2>
          <div className="mt-4 w-12 h-0.5 bg-white/60 mx-auto" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqItems.map((item, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 px-6 shadow-sm hover:bg-white/15 transition-colors duration-300"
              >
                <AccordionTrigger className="text-left text-base md:text-lg font-medium py-5 hover:no-underline text-white">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-200 pb-5 leading-relaxed">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  )
}
