import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { techRankings } from '../data/jobs'

gsap.registerPlugin(ScrollTrigger)

const categoryColors: Record<string, string> = {
  AI: '#00d4ff',
  Web3: '#a855f7',
  Frontend: '#ec4899',
  Backend: '#10b981',
}

const categories = ['AI', 'Web3', 'Frontend'] as const

export default function TechRankingsSection() {
  const [activeCategory, setActiveCategory] = useState<string>('AI')
  const sectionRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)

  const filtered = techRankings.filter((t) => t.category === activeCategory)

  useEffect(() => {
    if (!titleRef.current) return
    gsap.fromTo(
      titleRef.current,
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: titleRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      }
    )
  }, [])

  return (
    <section id="rankings" ref={sectionRef} className="relative py-32 px-6">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.05] to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-neon-purple/3 rounded-full blur-[200px]" />

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div ref={titleRef} className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-neon-purple/50" />
            <span className="text-[10px] font-mono tracking-[0.4em] text-neon-purple/60 uppercase">
              Tech Heat Rankings
            </span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-neon-purple/50" />
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-4">
            <span className="gradient-text-animate">Tech</span>
            <span className="text-white/90 ml-3">Rankings</span>
          </h2>
          <p className="text-white/30 text-sm md:text-base max-w-lg mx-auto">
            Real-time technology heat index based on market demand and growth
          </p>
        </div>

        {/* Category tabs */}
        <div className="flex items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? 'text-white border'
                  : 'bg-white/[0.03] border border-white/[0.05] text-white/40 hover:text-white/70'
              }`}
              style={
                activeCategory === cat
                  ? {
                      background: `linear-gradient(135deg, ${categoryColors[cat]}20, ${categoryColors[cat]}10)`,
                      borderColor: `${categoryColors[cat]}40`,
                    }
                  : undefined
              }
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Rankings List */}
        <div className="space-y-3">
          {filtered.map((tech, index) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group relative"
            >
              <div className="relative flex items-center gap-4 p-4 md:p-5 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:bg-white/[0.04] hover:border-white/[0.08] transition-all duration-500">
                {/* Rank */}
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center text-lg font-bold flex-shrink-0"
                  style={{
                    background: index < 3
                      ? `linear-gradient(135deg, ${categoryColors[activeCategory]}20, ${categoryColors[activeCategory]}05)`
                      : 'rgba(255,255,255,0.02)',
                    color: index < 3 ? categoryColors[activeCategory] : 'rgba(255,255,255,0.3)',
                    border: index < 3 ? `1px solid ${categoryColors[activeCategory]}30` : '1px solid rgba(255,255,255,0.04)',
                  }}
                >
                  {index + 1}
                </div>

                {/* Icon */}
                <span className="text-xl hidden md:block">{tech.icon}</span>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="text-sm font-semibold text-white/90">{tech.name}</h3>
                    <span
                      className="text-[10px] font-mono px-2 py-0.5 rounded-full"
                      style={{
                        color: categoryColors[activeCategory],
                        background: `${categoryColors[activeCategory]}10`,
                        border: `1px solid ${categoryColors[activeCategory]}20`,
                      }}
                    >
                      +{tech.growth}%
                    </span>
                  </div>
                  <p className="text-xs text-white/30 hidden md:block">{tech.description}</p>
                </div>

                {/* Heat bar */}
                <div className="flex items-center gap-3 flex-shrink-0">
                  <div className="hidden sm:block w-32">
                    <div className="h-1.5 rounded-full bg-white/[0.05] overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${tech.heat}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: categoryColors[activeCategory] }}
                      />
                    </div>
                  </div>
                  <div className="text-right min-w-[40px]">
                    <div
                      className="text-lg font-bold font-mono"
                      style={{ color: categoryColors[activeCategory] }}
                    >
                      {tech.heat}
                    </div>
                    <div className="text-[8px] font-mono text-white/20 tracking-wider">HEAT</div>
                  </div>
                </div>
              </div>

              {/* Glow on hover */}
              <div
                className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  boxShadow: `0 0 30px ${categoryColors[activeCategory]}10, inset 0 0 30px ${categoryColors[activeCategory]}05`,
                }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
