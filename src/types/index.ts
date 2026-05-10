export interface Job {
  id: string
  title: string
  category: 'AI' | 'Web3' | 'Frontend' | 'Backend'
  salary: string
  salaryRange: [number, number]
  heat: number
  future: number
  difficulty: number
  demand: number
  skills: string[]
  trend: string
  description: string
  responsibilities: string[]
  techStack: string[]
  learningPath: LearningStage[]
  futureOutlook: string
  relatedJobs: string[]
  icon: string
  color: string
}

export interface LearningStage {
  stage: string
  duration: string
  skills: string[]
  projects: string[]
}

export interface TechRanking {
  name: string
  category: 'AI' | 'Web3' | 'Frontend' | 'Backend'
  heat: number
  growth: number
  description: string
  icon: string
}

export interface SkillNode {
  id: string
  name: string
  level: number
  category: string
  children?: SkillNode[]
  color: string
}

export interface NavigationItem {
  label: string
  href: string
  icon?: string
}

export interface AnimationConfig {
  duration: number
  delay: number
  ease: string
}
