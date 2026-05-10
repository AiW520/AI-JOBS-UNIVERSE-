import { ReactNode } from 'react'
import { motion } from 'framer-motion'

interface GlowButtonProps {
  children: ReactNode
  href?: string
  onClick?: () => void
  primary?: boolean
  className?: string
}

export default function GlowButton({ children, href, onClick, primary = false, className = '' }: GlowButtonProps) {
  const content = (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
      className={`relative group cursor-pointer inline-flex items-center gap-2 px-8 py-3.5 rounded-full overflow-hidden ${className}`}
      onClick={onClick}
    >
      {/* Background */}
      <div className={`absolute inset-0 rounded-full transition-all duration-500 ${
        primary
          ? 'bg-gradient-to-r from-neon-blue/20 to-neon-purple/20 border border-white/20 group-hover:border-white/40 group-hover:from-neon-blue/30 group-hover:to-neon-purple/30'
          : 'bg-white/[0.03] border border-white/[0.08] group-hover:border-white/[0.2] group-hover:bg-white/[0.06]'
      }`} />

      {/* Glow effect */}
      {primary && (
        <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-neon-blue/10 to-neon-purple/10 blur-xl" />
      )}

      {/* Shimmer */}
      <div className="absolute inset-0 rounded-full overflow-hidden">
        <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
      </div>

      {/* Content */}
      <span className={`relative text-sm font-medium tracking-wide ${
        primary ? 'text-white' : 'text-white/70 group-hover:text-white'
      } transition-colors duration-300`}>
        {children}
      </span>

      {/* Arrow */}
      <svg
        className={`relative w-4 h-4 transition-all duration-300 ${
          primary ? 'text-neon-blue' : 'text-white/30 group-hover:text-white/60'
        } group-hover:translate-x-1`}
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
      </svg>
    </motion.div>
  )

  if (href) {
    return <a href={href}>{content}</a>
  }

  return content
}
