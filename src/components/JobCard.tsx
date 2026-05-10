import { useRef } from 'react'
import { motion } from 'framer-motion'
import { Job } from '../types'

interface JobCardProps {
  job: Job
  onClick: () => void
}

export default function JobCard({ job, onClick }: JobCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const rotateX = (y - centerY) / 20
    const rotateY = (centerX - x) / 20

    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`
    cardRef.current.style.setProperty('--mouse-x', `${x}px`)
    cardRef.current.style.setProperty('--mouse-y', `${y}px`)
  }

  const handleMouseLeave = () => {
    if (!cardRef.current) return
    cardRef.current.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)'
  }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className="relative group cursor-pointer rounded-2xl overflow-hidden transition-transform duration-500 ease-out"
      style={{ transformStyle: 'preserve-3d' }}
      data-hover
    >
      {/* Card background */}
      <div className="absolute inset-0 bg-white/[0.02] backdrop-blur-xl" />

      {/* Hover glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(300px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), ${job.color}15, transparent 70%)`,
        }}
      />

      {/* Border */}
      <div className="absolute inset-0 rounded-2xl border border-white/[0.06] group-hover:border-white/[0.12] transition-colors duration-500" />

      {/* Glow border on hover */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
        style={{
          background: `conic-gradient(from 0deg at var(--mouse-x, 50%) var(--mouse-y, 50%), ${job.color}33, transparent, ${job.color}33, transparent, ${job.color}33)`,
          mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          maskComposite: 'exclude',
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          padding: '1px',
          borderRadius: 'inherit',
        }}
      />

      {/* Content */}
      <div className="relative p-5">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <span className="text-2xl">{job.icon}</span>
            <div>
              <h3 className="text-sm font-semibold text-white/90 group-hover:text-white transition-colors">
                {job.title}
              </h3>
              <span className="text-[10px] font-mono text-white/30 tracking-wider">{job.category}</span>
            </div>
          </div>
          <div
            className="w-2 h-2 rounded-full animate-pulse"
            style={{ backgroundColor: job.color, boxShadow: `0 0 10px ${job.color}50` }}
          />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/[0.04]">
            <div className="text-[9px] font-mono text-white/25 tracking-wider mb-0.5">SALARY</div>
            <div className="text-xs font-semibold text-emerald-400">{job.salary}</div>
          </div>
          <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/[0.04]">
            <div className="text-[9px] font-mono text-white/25 tracking-wider mb-0.5">HEAT</div>
            <div className="flex items-center gap-2">
              <div className="flex-1 h-1 rounded-full bg-white/[0.05] overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${job.heat}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.2 }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: job.color }}
                />
              </div>
              <span className="text-[10px] font-mono text-white/40">{job.heat}</span>
            </div>
          </div>
        </div>

        {/* Trend */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-[10px] font-mono text-white/25 tracking-wider">TREND</span>
          <span className="text-[10px] font-medium" style={{ color: job.color }}>
            {job.trend}
          </span>
        </div>

        {/* Skills preview */}
        <div className="flex flex-wrap gap-1.5">
          {job.skills.slice(0, 3).map((skill) => (
            <span
              key={skill}
              className="px-2 py-0.5 text-[9px] font-mono rounded bg-white/[0.03] border border-white/[0.05] text-white/35"
            >
              {skill}
            </span>
          ))}
          {job.skills.length > 3 && (
            <span className="px-2 py-0.5 text-[9px] font-mono text-white/20">
              +{job.skills.length - 3}
            </span>
          )}
        </div>

        {/* Bottom bar */}
        <div className="mt-4 pt-3 border-t border-white/[0.04] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-[9px] font-mono text-white/20 tracking-wider">DIFFICULTY</span>
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className={`w-1.5 h-1.5 rounded-full ${
                    i < Math.round(job.difficulty / 20) ? 'bg-white/30' : 'bg-white/[0.05]'
                  }`}
                />
              ))}
            </div>
          </div>
          <svg
            className="w-4 h-4 text-white/20 group-hover:text-white/50 group-hover:translate-x-1 transition-all duration-300"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </div>
      </div>
    </motion.div>
  )
}
