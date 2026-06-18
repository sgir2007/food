"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Instagram } from "lucide-react"
import { Button } from "@/components/ui/button"

const instagramImages = [
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_e3czmqe3czmqe3cz.png-E3GgdFoIkOnfjFgb0AgfJHIMxHKNdQ.jpeg",
    alt: "Basque cheesecake",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_bykodhbykodhbyko.png-dcriENzo3yKAEq8DrTL512is1RO1ZA.jpeg",
    alt: "Iced cafe latte",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/section-1-2Dvw7uBkxfZXRHS3jyunZMzn0RpwYn.webp",
    alt: "Cafe interior",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bl1135_list_02_z-5bHKnAze8OVvxyOXyFNiwGEcQ4MoPq.webp",
    alt: "Cafe exterior",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_757c2v757c2v757c.png-TsPtvtz8694aJQuoEhh9x4z2deGWts.jpeg",
    alt: "Fruit tart",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_pjx2snpjx2snpjx2.png-hnz7KqKOC00nr4VcDPujtM8y0TzbR2.jpeg",
    alt: "Egg sandwich plate",
  },
]

export function InstagramSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section 
      id="instagram" 
      className="relative py-24 md:py-32 lg:py-40 bg-cover bg-center bg-fixed"
      style={{
        backgroundImage: `url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_qjoc49qjoc49qjoc.png-oyGwDPjfvrVt19toj1BwM3dM1NGV8l.jpeg')`
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/65" />
      
      <div ref={ref} className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-white font-serif">
            Instagram
          </h2>
          <div className="mt-4 w-12 h-0.5 bg-white/60 mx-auto" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4"
        >
          {instagramImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              className="aspect-square overflow-hidden rounded-lg group cursor-pointer shadow-lg"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-10 md:mt-12 text-center"
        >
          <Button
            asChild
            variant="outline"
            className="rounded-full px-8 py-6 text-base border-white/40 bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 hover:border-white/60 transition-all duration-300"
          >
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2"
            >
              <Instagram className="w-5 h-5" />
              Instagramをフォローする
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
