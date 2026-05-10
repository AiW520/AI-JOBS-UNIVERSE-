import { motion, AnimatePresence } from 'framer-motion'

interface LoadingProps {
  progress: number
}

export default function Loading({ progress }: LoadingProps) {
  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[9999] bg-dark-900 flex flex-col items-center justify-center"
        exit={{ opacity: 0, scale: 1.1 }}
        transition={{ duration: 0.8, ease: [0.43, 0.13, 0.23, 0.96] }}
      >
        {/* Background grid */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(0,212,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.3) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />

        {/* Radial glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-neon-blue/5 blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-neon-purple/5 blur-[80px]" />

        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mb-12"
        >
          <div className="text-6xl md:text-8xl font-black tracking-tighter">
            <span className="gradient-text-animate">AI</span>
            <span className="text-white/90 ml-3">JOBS</span>
          </div>
          <div className="text-lg md:text-xl tracking-[0.5em] text-white/40 mt-2 text-center font-light">
            UNIVERSE
          </div>
        </motion.div>

        {/* Loading bar */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0.8 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="w-64 md:w-80"
        >
          <div className="h-[2px] bg-white/5 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{
                background: 'linear-gradient(90deg, #00d4ff, #a855f7, #ec4899)',
                width: `${Math.min(progress, 100)}%`,
              }}
              transition={{ duration: 0.3 }}
            />
          </div>

          <div className="flex justify-between items-center mt-4">
            <span className="text-xs text-white/30 font-mono tracking-wider">
              INITIALIZING
            </span>
            <span className="text-xs text-white/50 font-mono">
              {Math.min(Math.round(progress), 100)}%
            </span>
          </div>
        </motion.div>

        {/* Status text */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="absolute bottom-12 text-[10px] text-white/20 font-mono tracking-[0.3em]"
        >
          LOADING AI CAREER DATA...
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
