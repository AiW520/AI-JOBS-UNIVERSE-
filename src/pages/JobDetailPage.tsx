import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { jobs } from '../data/jobs'

gsap.registerPlugin(ScrollTrigger)

export default function JobDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const job = jobs.find((j) => j.id === id)
  const headerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [id])

  useEffect(() => {
    if (!headerRef.current) return
    gsap.fromTo(
      headerRef.current,
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.2 }
    )
  }, [id])

  if (!job) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Job Not Found</h1>
          <Link to="/" className="text-neon-blue hover:underline">Go Home</Link>
        </div>
      </div>
    )
  }

  const related = jobs.filter((j) => job.relatedJobs.includes(j.id))

  return (
    <main className="min-h-screen pt-24 pb-20">
      {/* Hero Header */}
      <div className="relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full blur-[150px] opacity-10" style={{ backgroundColor: job.color }} />

        <div ref={headerRef} className="max-w-5xl mx-auto px-6 py-12 relative z-10">
          {/* Back button */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <button
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 text-sm text-white/30 hover:text-white/60 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back
            </button>
          </motion.div>

          {/* Title area */}
          <div className="flex items-start gap-6 mb-8">
            <div className="text-5xl">{job.icon}</div>
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span
                  className="text-[10px] font-mono tracking-wider px-3 py-1 rounded-full border"
                  style={{ color: job.color, borderColor: `${job.color}33`, background: `${job.color}08` }}
                >
                  {job.category}
                </span>
                <span
                  className="text-[10px] font-mono tracking-wider px-3 py-1 rounded-full"
                  style={{ color: job.color, background: `${job.color}10` }}
                >
                  {job.trend}
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white mb-4">
                {job.title}
              </h1>
              <p className="text-white/40 max-w-2xl leading-relaxed">{job.description}</p>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'SALARY', value: job.salary, icon: '💰' },
              { label: 'HEAT INDEX', value: `${job.heat}/100`, icon: '🔥' },
              { label: 'FUTURE SCORE', value: `${job.future}/100`, icon: '🚀' },
              { label: 'DEMAND', value: `${job.demand}%`, icon: '📈' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                className="p-5 rounded-xl bg-white/[0.02] border border-white/[0.05] backdrop-blur-xl"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-sm">{stat.icon}</span>
                  <span className="text-[9px] font-mono text-white/25 tracking-wider">{stat.label}</span>
                </div>
                <div className="text-xl font-bold" style={{ color: job.color }}>{stat.value}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-6 mt-16 space-y-16">
        {/* Skills */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeader title="CORE SKILLS" color={job.color} />
          <div className="flex flex-wrap gap-2">
            {job.skills.map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 rounded-lg text-sm font-medium bg-white/[0.03] border border-white/[0.06] text-white/60 hover:bg-white/[0.06] hover:text-white/80 transition-all cursor-default"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.section>

        {/* Tech Stack */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeader title="TECH STACK" color={job.color} />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {job.techStack.map((tech, i) => (
              <motion.div
                key={tech}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.05] text-center hover:bg-white/[0.04] hover:border-white/[0.1] transition-all"
              >
                <span className="text-sm font-mono text-white/50">{tech}</span>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Responsibilities */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeader title="RESPONSIBILITIES" color={job.color} />
          <div className="space-y-3">
            {job.responsibilities.map((resp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="flex items-start gap-4 p-4 rounded-xl bg-white/[0.015] border border-white/[0.03] hover:bg-white/[0.03] transition-colors"
              >
                <div
                  className="w-6 h-6 rounded-lg flex items-center justify-center text-xs font-mono flex-shrink-0"
                  style={{ color: job.color, background: `${job.color}15`, border: `1px solid ${job.color}25` }}
                >
                  {i + 1}
                </div>
                <span className="text-sm text-white/50 leading-relaxed">{resp}</span>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Learning Path */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeader title="LEARNING PATH" color={job.color} />
          <div className="relative space-y-6">
            {/* Vertical line */}
            <div className="absolute left-[19px] top-8 bottom-8 w-px" style={{ background: `linear-gradient(to bottom, ${job.color}40, transparent)` }} />

            {job.learningPath.map((stage, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative pl-14"
              >
                <div
                  className="absolute left-[12px] top-4 w-[16px] h-[16px] rounded-full border-2 flex items-center justify-center"
                  style={{ borderColor: job.color, background: i === 0 ? job.color : 'transparent' }}
                >
                  <div className="w-2 h-2 rounded-full" style={{ background: i === 0 ? '#030712' : job.color }} />
                </div>

                <div className="p-5 rounded-xl bg-white/[0.02] border border-white/[0.05]">
                  <div className="flex items-center gap-3 mb-3">
                    <h3 className="text-base font-semibold text-white/80">{stage.stage}</h3>
                    <span className="text-[10px] font-mono text-white/20 px-2 py-0.5 rounded bg-white/[0.02]">
                      {stage.duration}
                    </span>
                  </div>

                  <div className="mb-3">
                    <div className="text-[9px] font-mono text-white/20 tracking-wider mb-2">SKILLS</div>
                    <div className="flex flex-wrap gap-1.5">
                      {stage.skills.map((s) => (
                        <span key={s} className="px-2 py-1 text-xs rounded bg-white/[0.03] border border-white/[0.05] text-white/40">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="text-[9px] font-mono text-white/20 tracking-wider mb-2">PROJECTS</div>
                    <div className="flex flex-wrap gap-1.5">
                      {stage.projects.map((p) => (
                        <span key={p} className="px-2 py-1 text-xs rounded font-mono" style={{ color: `${job.color}99`, background: `${job.color}08` }}>
                          {p}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Future Outlook */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeader title="FUTURE OUTLOOK" color={job.color} />
          <div className="p-8 rounded-2xl bg-gradient-to-br from-white/[0.02] to-white/[0.01] border border-white/[0.05]">
            <p className="text-white/50 leading-relaxed text-lg">{job.futureOutlook}</p>
          </div>
        </motion.section>

        {/* Related Jobs */}
        {related.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <SectionHeader title="RELATED CAREERS" color={job.color} />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {related.map((rJob) => (
                <Link
                  key={rJob.id}
                  to={`/job/${rJob.id}`}
                  className="group p-5 rounded-xl bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.04] hover:border-white/[0.1] transition-all"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xl">{rJob.icon}</span>
                    <div>
                      <h3 className="text-sm font-semibold text-white/70 group-hover:text-white transition-colors">
                        {rJob.title}
                      </h3>
                      <span className="text-[10px] font-mono text-white/25">{rJob.category}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-emerald-400">{rJob.salary}</span>
                    <svg
                      className="w-4 h-4 text-white/20 group-hover:text-white/50 group-hover:translate-x-1 transition-all"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </Link>
              ))}
            </div>
          </motion.section>
        )}
      </div>
    </main>
  )
}

function SectionHeader({ title, color }: { title: string; color: string }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <div className="w-1 h-6 rounded-full" style={{ backgroundColor: color }} />
      <h2 className="text-xs font-mono tracking-[0.2em] text-white/40">{title}</h2>
      <div className="flex-1 h-px bg-white/[0.03]" />
    </div>
  )
}
