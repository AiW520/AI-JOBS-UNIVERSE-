import { useRef, useEffect, lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import GlowButton from '../components/GlowButton'

const ParticleUniverse = lazy(() => import('../components/ParticleUniverse'))

export default function HeroSection() {
  const titleRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.5 })

    if (titleRef.current) {
      tl.fromTo(
        titleRef.current.querySelectorAll('.hero-word'),
        { y: 80, opacity: 0, rotateX: 40 },
        { y: 0, opacity: 1, rotateX: 0, duration: 1.2, stagger: 0.15, ease: 'power4.out' }
      )
    }

    if (subtitleRef.current) {
      tl.fromTo(
        subtitleRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
        '-=0.5'
      )
    }
  }, [])

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover opacity-30"
          poster="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1920 1080'%3E%3Crect fill='%23030712' width='1920' height='1080'/%3E%3C/svg%3E"
        >
          <source src="./个人品牌动态背景.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-dark-900/60 via-dark-900/40 to-dark-900" />
        <div className="absolute inset-0 bg-gradient-to-r from-dark-900/50 to-transparent" />
      </div>

      {/* Three.js Particle Universe */}
      <Suspense fallback={null}>
        <ParticleUniverse />
      </Suspense>

      {/* Grid overlay */}
      <div
        className="absolute inset-0 z-[1] opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(0,212,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.5) 1px, transparent 1px)`,
          backgroundSize: '80px 80px',
        }}
      />

      {/* Radial glow effects */}
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-neon-blue/5 rounded-full blur-[150px] z-[1]" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-neon-purple/5 rounded-full blur-[120px] z-[1]" />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        {/* HUD Top Bar */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          className="flex items-center justify-center gap-4 mb-8"
        >
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-neon-blue/50" />
          <span className="text-[10px] font-mono tracking-[0.4em] text-white/30 uppercase">
            System Online • {new Date().getFullYear()}
          </span>
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-neon-blue/50" />
        </motion.div>

        {/* Main Title */}
        <h1 ref={titleRef} className="mb-6" style={{ perspective: '1000px' }}>
          <div className="overflow-hidden">
            <span className="hero-word inline-block text-5xl md:text-7xl lg:text-[110px] font-black tracking-tighter leading-[0.9]">
              <span className="gradient-text-animate">AI</span>
            </span>
          </div>
          <div className="overflow-hidden">
            <span className="hero-word inline-block text-5xl md:text-7xl lg:text-[110px] font-black tracking-tighter leading-[0.9] text-white/95">
              JOBS
            </span>
          </div>
          <div className="overflow-hidden">
            <span className="hero-word inline-block text-5xl md:text-7xl lg:text-[110px] font-black tracking-tighter leading-[0.9] text-white/95">
              UNIVERSE
            </span>
          </div>
        </h1>

        {/* Subtitle */}
        <p ref={subtitleRef} className="text-lg md:text-xl lg:text-2xl text-white/40 font-light mb-4 max-w-2xl mx-auto leading-relaxed">
          未来岗位，不再属于普通人。
        </p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.8 }}
          className="text-sm md:text-base text-white/25 font-light mb-12 max-w-xl mx-auto"
        >
          Explore the Most Demanded AI Careers in The World.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <GlowButton href="#careers" primary>
            Explore Careers
          </GlowButton>
          <GlowButton href="#rankings">
            Tech Rankings
          </GlowButton>
          <GlowButton href="#skills">
            Future Skills
          </GlowButton>
        </motion.div>

        {/* Bottom HUD */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 2.5 }}
          className="absolute bottom-8 left-0 right-0 flex items-center justify-center"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-[10px] font-mono text-white/20 tracking-widest">SCROLL</span>
            <div className="w-px h-8 bg-gradient-to-b from-white/20 to-transparent" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
