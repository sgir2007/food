"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

export function Concept() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section 
      id="concept" 
      className="relative py-32 md:py-48 lg:py-64 px-6 flex items-center justify-center min-h-[80vh] overflow-hidden"
    >
      {/* Background Image with Parallax effect */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_qjoc49qjoc49qjoc.png-oyGwDPjfvrVt19toj1BwM3dM1NGV8l.jpeg')`,
          backgroundPosition: "center",
          backgroundSize: "cover",
          backgroundAttachment: "fixed"
        }}
      />
      {/* Refined gradient overlay */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-background/90 via-black/60 to-background/90 backdrop-blur-[2px]" />
      
      <div ref={ref} className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
          animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight text-balance font-serif"
        >
          ほっと一息つける、
          <br className="hidden sm:block" />
          街の小さな隠れ家。
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
          animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 md:mt-14 text-lg md:text-xl lg:text-2xl text-white/80 leading-relaxed max-w-2xl mx-auto text-pretty font-light tracking-wide"
        >
          夫婦で営む個人経営のカフェ。<br className="hidden md:block" />
          落ち着いた空間と丁寧に淹れるコーヒー、<br className="hidden md:block" />
          自家製スイーツを提供している。<br className="hidden md:block" />
          チェーン店にはない温かみと居心地の良さが特徴。
        </motion.p>
      </div>
    </section>
  )
}
