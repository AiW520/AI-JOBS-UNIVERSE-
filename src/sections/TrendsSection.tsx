import { useRef, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const trends = [
  {
    title: 'AI Agent Economy',
    description: 'By 2028, autonomous AI agents will handle 40% of enterprise workflows, creating a $65B market for agent engineering.',
    growth: '+156%',
    color: '#00d4ff',
    stats: [
      { label: 'Market Size', value: '$65B' },
      { label: 'Job Growth', value: '156%' },
      { label: 'Avg Salary', value: '$18K/mo' },
    ],
  },
  {
    title: 'Multi-Agent Systems',
    description: 'Collaborative AI agents working together will revolutionize how businesses operate, from software development to customer service.',
    growth: '+189%',
    color: '#a855f7',
    stats: [
      { label: 'Market Size', value: '$28B' },
      { label: 'Job Growth', value: '189%' },
      { label: 'Avg Salary', value: '$22K/mo' },
    ],
  },
  {
    title: 'RAG & Knowledge AI',
    description: 'Retrieval-Augmented Generation is becoming the standard for enterprise AI, making LLMs reliable and grounded in real data.',
    growth: '+142%',
    color: '#10b981',
    stats: [
      { label: 'Market Size', value: '$15B' },
      { label: 'Job Growth', value: '142%' },
      { label: 'Avg Salary', value: '$16K/mo' },
    ],
  },
  {
    title: 'Web3 Revival',
    description: 'Institutional adoption of blockchain technology is driving demand for skilled Web3 engineers, especially in DeFi and L2 scaling.',
    growth: '+67%',
    color: '#f59e0b',
    stats: [
      { label: 'Market Size', value: '$45B' },
      { label: 'Job Growth', value: '67%' },
      { label: 'Avg Salary', value: '$14K/mo' },
    ],
  },
  {
    title: 'AI-Native Frontend',
    description: 'Every application is becoming AI-powered, creating massive demand for frontend engineers who can build AI interfaces.',
    growth: '+95%',
    color: '#ec4899',
    stats: [
      { label: 'Market Size', value: '$22B' },
      { label: 'Job Growth', value: '95%' },
      { label: 'Avg Salary', value: '$12K/mo' },
    ],
  },
  {
    title: 'AI Infrastructure',
    description: 'The backbone of the AI revolution - engineers who can build and scale the infrastructure powering AI models.',
    growth: '+88%',
    color: '#06b6d4',
    stats: [
      { label: 'Market Size', value: '$35B' },
      { label: 'Job Growth', value: '88%' },
      { label: 'Avg Salary', value: '$20K/mo' },
    ],
  },
]

export default function TrendsSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)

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
    <section id="trends" ref={sectionRef} className="relative py-32 px-6">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.05] to-transparent" />
      <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] bg-neon-cyan/3 rounded-full blur-[180px]" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div ref={titleRef} className="text-center mb-20">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-neon-cyan/50" />
            <span className="text-[10px] font-mono tracking-[0.4em] text-neon-cyan/60 uppercase">
              Market Intelligence
            </span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-neon-cyan/50" />
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-4">
            <span className="gradient-text-animate">Future</span>
            <span className="text-white/90 ml-3">Trends</span>
          </h2>
          <p className="text-white/30 text-sm md:text-base max-w-lg mx-auto">
            Key technology trends shaping the job market in 2025-2030
          </p>
        </div>

        {/* Trends Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trends.map((trend, index) => (
            <TrendCard key={trend.title} trend={trend} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

function TrendCard({ trend, index }: { trend: typeof trends[0]; index: number }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative group cursor-default"
    >
      <div className="relative p-6 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:border-white/[0.1] transition-all duration-500 h-full">
        {/* Glow */}
        <div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
          style={{
            background: `radial-gradient(300px circle at 50% 0%, ${trend.color}08, transparent)`,
          }}
        />

        {/* Growth badge */}
        <div className="flex items-center justify-between mb-4">
          <span
            className="text-xs font-mono font-bold px-3 py-1 rounded-full"
            style={{
              color: trend.color,
              background: `${trend.color}10`,
              border: `1px solid ${trend.color}25`,
            }}
          >
            {trend.growth}
          </span>
          <div
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: trend.color, boxShadow: `0 0 8px ${trend.color}40` }}
          />
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-white/90 mb-3">{trend.title}</h3>

        {/* Description */}
        <p className="text-sm text-white/35 leading-relaxed mb-6">{trend.description}</p>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          {trend.stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <AnimatedNumber value={stat.value} active={hovered} color={trend.color} />
              <div className="text-[8px] font-mono text-white/20 tracking-wider mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

function AnimatedNumber({ value, active, color }: { value: string; active: boolean; color: string }) {
  const [display, setDisplay] = useState(value)

  useEffect(() => {
    if (!active) {
      setDisplay(value)
      return
    }

    const numMatch = value.match(/[\d.]+/)
    if (!numMatch) {
      setDisplay(value)
      return
    }

    const target = parseFloat(numMatch[0])
    const prefix = value.slice(0, value.indexOf(numMatch[0]))
    const suffix = value.slice(value.indexOf(numMatch[0]) + numMatch[0].length)
    let current = 0
    const step = target / 30
    const interval = setInterval(() => {
      current += step
      if (current >= target) {
        setDisplay(value)
        clearInterval(interval)
      } else {
        setDisplay(`${prefix}${Math.round(current)}${suffix}`)
      }
    }, 30)

    return () => clearInterval(interval)
  }, [active, value])

  return (
    <div className="text-base font-bold font-mono" style={{ color }}>
      {display}
    </div>
  )
}
