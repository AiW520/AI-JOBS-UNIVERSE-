import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const skillTree = [
  {
    category: 'AI Core',
    color: '#00d4ff',
    skills: [
      { name: 'LLM Fundamentals', level: 1, children: ['Prompt Engineering', 'Fine-Tuning'] },
      { name: 'Prompt Engineering', level: 2, children: ['RAG', 'Agent Design'] },
      { name: 'RAG', level: 3, children: ['Vector Databases', 'Embedding Models'] },
      { name: 'Agent Design', level: 3, children: ['Multi-Agent', 'Tool Use'] },
      { name: 'Multi-Agent Systems', level: 4, children: [] },
    ],
  },
  {
    category: 'Web3 Core',
    color: '#a855f7',
    skills: [
      { name: 'Blockchain Basics', level: 1, children: ['Solidity', 'EVM'] },
      { name: 'Solidity', level: 2, children: ['Smart Contracts', 'DeFi'] },
      { name: 'Smart Contracts', level: 3, children: ['Security Auditing', 'Protocol Design'] },
      { name: 'DeFi Protocols', level: 3, children: ['AMM Design', 'Tokenomics'] },
      { name: 'ZK Proofs', level: 4, children: [] },
    ],
  },
  {
    category: 'Frontend Core',
    color: '#ec4899',
    skills: [
      { name: 'React / Next.js', level: 1, children: ['TypeScript', 'State Management'] },
      { name: 'TypeScript', level: 2, children: ['Advanced Patterns', 'Type Systems'] },
      { name: 'Three.js / WebGL', level: 3, children: ['Shaders', '3D Math'] },
      { name: 'Animation (GSAP/Motion)', level: 3, children: ['Creative Coding'] },
      { name: 'System Design', level: 4, children: [] },
    ],
  },
  {
    category: 'Backend Core',
    color: '#10b981',
    skills: [
      { name: 'Python / Go / Rust', level: 1, children: ['API Design', 'Databases'] },
      { name: 'System Design', level: 2, children: ['Distributed Systems', 'Microservices'] },
      { name: 'Cloud / DevOps', level: 3, children: ['Kubernetes', 'Terraform'] },
      { name: 'MLOps', level: 3, children: ['Model Serving', 'Monitoring'] },
      { name: 'Infrastructure', level: 4, children: [] },
    ],
  },
]

export default function SkillsSection() {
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
    <section id="skills" ref={sectionRef} className="relative py-32 px-6">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.05] to-transparent" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-neon-green/3 rounded-full blur-[150px]" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div ref={titleRef} className="text-center mb-20">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-neon-green/50" />
            <span className="text-[10px] font-mono tracking-[0.4em] text-neon-green/60 uppercase">
              Skill Tree
            </span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-neon-green/50" />
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-4">
            <span className="gradient-text-animate">AI</span>
            <span className="text-white/90 ml-3">Skill Tree</span>
          </h2>
          <p className="text-white/30 text-sm md:text-base max-w-lg mx-auto">
            Your roadmap from beginner to expert in each domain
          </p>
        </div>

        {/* Skill Trees Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillTree.map((tree, treeIndex) => (
            <motion.div
              key={tree.category}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: treeIndex * 0.15 }}
              className="relative p-6 rounded-2xl bg-white/[0.02] border border-white/[0.05] backdrop-blur-xl"
            >
              {/* Category header */}
              <div className="flex items-center gap-3 mb-8">
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: tree.color, boxShadow: `0 0 10px ${tree.color}50` }}
                />
                <h3 className="text-sm font-semibold tracking-wider" style={{ color: tree.color }}>
                  {tree.category}
                </h3>
              </div>

              {/* Skills */}
              <div className="space-y-3 relative">
                {/* Vertical line */}
                <div
                  className="absolute left-[15px] top-4 bottom-4 w-px"
                  style={{ background: `linear-gradient(to bottom, ${tree.color}30, transparent)` }}
                />

                {tree.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: treeIndex * 0.1 + skillIndex * 0.1 }}
                    className="flex items-start gap-4 group"
                  >
                    {/* Level indicator */}
                    <div className="relative z-10 flex-shrink-0">
                      <div
                        className="w-[30px] h-[30px] rounded-lg flex items-center justify-center text-[10px] font-mono font-bold border"
                        style={{
                          borderColor: `${tree.color}${skill.level === 4 ? '60' : '20'}`,
                          background: skill.level === 4 ? `${tree.color}15` : 'rgba(255,255,255,0.02)',
                          color: skill.level === 4 ? tree.color : 'rgba(255,255,255,0.4)',
                        }}
                      >
                        {skill.level}
                      </div>
                    </div>

                    {/* Skill info */}
                    <div className="flex-1 p-3 rounded-lg bg-white/[0.01] border border-white/[0.03] group-hover:bg-white/[0.03] group-hover:border-white/[0.06] transition-all duration-300">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-white/70 group-hover:text-white/90 transition-colors">
                          {skill.name}
                        </span>
                        {skill.level === 4 && (
                          <span
                            className="text-[8px] font-mono tracking-wider px-2 py-0.5 rounded-full"
                            style={{ color: tree.color, background: `${tree.color}10` }}
                          >
                            EXPERT
                          </span>
                        )}
                      </div>
                      {skill.children.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-2">
                          {skill.children.map((child) => (
                            <span
                              key={child}
                              className="text-[9px] font-mono text-white/20 px-1.5 py-0.5 rounded bg-white/[0.02]"
                            >
                              {child}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
