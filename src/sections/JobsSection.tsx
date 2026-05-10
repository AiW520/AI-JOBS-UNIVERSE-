import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { jobs } from '../data/jobs'
import JobCard from '../components/JobCard'
import { Job } from '../types'

gsap.registerPlugin(ScrollTrigger)

const categories = ['All', 'AI', 'Web3', 'Frontend', 'Backend'] as const

export default function JobsSection() {
  const [activeCategory, setActiveCategory] = useState<string>('All')
  const [selectedJob, setSelectedJob] = useState<Job | null>(null)
  const sectionRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)

  const filteredJobs = activeCategory === 'All'
    ? jobs
    : jobs.filter((j) => j.category === activeCategory)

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
    <section id="careers" ref={sectionRef} className="relative py-32 px-6">
      {/* Background elements */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.05] to-transparent" />
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-neon-blue/3 rounded-full blur-[150px]" />
      <div className="absolute bottom-1/3 left-0 w-[400px] h-[400px] bg-neon-purple/3 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div ref={titleRef} className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-neon-blue/50" />
            <span className="text-[10px] font-mono tracking-[0.4em] text-neon-blue/60 uppercase">
              Career Universe
            </span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-neon-blue/50" />
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-4">
            <span className="gradient-text-animate">Explore</span>
            <span className="text-white/90 ml-3">Careers</span>
          </h2>
          <p className="text-white/30 text-sm md:text-base max-w-lg mx-auto">
            Discover the most in-demand technology roles shaping the future
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex items-center justify-center gap-2 mb-12 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-neon-blue/20 to-neon-purple/20 border border-white/20 text-white'
                  : 'bg-white/[0.03] border border-white/[0.05] text-white/40 hover:text-white/70 hover:border-white/[0.1]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Jobs Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filteredJobs.map((job, index) => (
              <motion.div
                key={job.id}
                layout
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <JobCard job={job} onClick={() => setSelectedJob(job)} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Job Detail Modal */}
      <AnimatePresence>
        {selectedJob && (
          <JobModal job={selectedJob} onClose={() => setSelectedJob(null)} />
        )}
      </AnimatePresence>
    </section>
  )
}

function JobModal({ job, onClose }: { job: Job; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-dark-900/80 backdrop-blur-xl" />
      <motion.div
        initial={{ scale: 0.9, y: 30 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 30 }}
        transition={{ type: 'spring', damping: 25 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl max-h-[85vh] overflow-y-auto rounded-2xl bg-dark-800/90 backdrop-blur-xl border border-white/[0.08] shadow-2xl"
      >
        {/* Header */}
        <div className="sticky top-0 z-10 p-6 pb-4 bg-dark-800/90 backdrop-blur-xl border-b border-white/[0.05]">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="text-2xl">{job.icon}</span>
                <span
                  className="text-[10px] font-mono tracking-wider px-2 py-0.5 rounded-full border"
                  style={{ color: job.color, borderColor: `${job.color}33` }}
                >
                  {job.category}
                </span>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-white">{job.title}</h3>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-white/40 hover:text-white hover:bg-white/[0.1] transition-all"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <div className="p-6 space-y-8">
          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { label: 'Salary', value: job.salary, color: '#10b981' },
              { label: 'Heat', value: `${job.heat}/100`, color: '#f59e0b' },
              { label: 'Future', value: `${job.future}/100`, color: '#a855f7' },
              { label: 'Demand', value: `${job.demand}%`, color: '#00d4ff' },
            ].map((stat) => (
              <div key={stat.label} className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.05]">
                <div className="text-[10px] font-mono text-white/30 tracking-wider mb-1">{stat.label}</div>
                <div className="text-lg font-bold" style={{ color: stat.color }}>{stat.value}</div>
              </div>
            ))}
          </div>

          {/* Description */}
          <div>
            <h4 className="text-sm font-semibold text-white/60 mb-3 font-mono tracking-wider">OVERVIEW</h4>
            <p className="text-white/50 leading-relaxed text-sm">{job.description}</p>
          </div>

          {/* Skills */}
          <div>
            <h4 className="text-sm font-semibold text-white/60 mb-3 font-mono tracking-wider">CORE SKILLS</h4>
            <div className="flex flex-wrap gap-2">
              {job.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium bg-white/[0.03] border border-white/[0.08] text-white/60"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Tech Stack */}
          <div>
            <h4 className="text-sm font-semibold text-white/60 mb-3 font-mono tracking-wider">TECH STACK</h4>
            <div className="flex flex-wrap gap-2">
              {job.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 rounded-lg text-xs font-mono bg-neon-blue/5 border border-neon-blue/10 text-neon-blue/70"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Responsibilities */}
          <div>
            <h4 className="text-sm font-semibold text-white/60 mb-3 font-mono tracking-wider">RESPONSIBILITIES</h4>
            <ul className="space-y-2">
              {job.responsibilities.map((resp, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-white/40">
                  <span className="w-1 h-1 rounded-full bg-neon-blue/50 mt-2 flex-shrink-0" />
                  {resp}
                </li>
              ))}
            </ul>
          </div>

          {/* Learning Path */}
          <div>
            <h4 className="text-sm font-semibold text-white/60 mb-4 font-mono tracking-wider">LEARNING PATH</h4>
            <div className="space-y-4">
              {job.learningPath.map((stage, i) => (
                <div key={i} className="relative pl-8">
                  <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-neon-blue/30 to-transparent" />
                  <div className="absolute left-[-4px] top-2 w-2 h-2 rounded-full" style={{ backgroundColor: job.color }} />
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-sm font-semibold text-white/80">{stage.stage}</span>
                    <span className="text-[10px] font-mono text-white/20">{stage.duration}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {stage.skills.map((s) => (
                      <span key={s} className="px-2 py-0.5 text-[10px] rounded bg-white/[0.03] border border-white/[0.05] text-white/40">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Future Outlook */}
          <div className="p-5 rounded-xl bg-gradient-to-r from-neon-blue/5 to-neon-purple/5 border border-white/[0.05]">
            <h4 className="text-sm font-semibold text-white/60 mb-2 font-mono tracking-wider">FUTURE OUTLOOK</h4>
            <p className="text-white/50 text-sm leading-relaxed">{job.futureOutlook}</p>
          </div>

          {/* View Full Details */}
          <Link
            to={`/job/${job.id}`}
            onClick={onClose}
            className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-gradient-to-r from-neon-blue/10 to-neon-purple/10 border border-white/[0.08] hover:border-white/[0.15] text-sm text-white/60 hover:text-white transition-all"
          >
            View Full Details
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </motion.div>
    </motion.div>
  )
}
