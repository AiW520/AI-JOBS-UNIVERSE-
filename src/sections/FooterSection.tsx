import { motion } from 'framer-motion'

export default function FooterSection() {
  return (
    <footer className="relative py-20 px-6 border-t border-white/[0.03]">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[200px] bg-neon-blue/3 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto relative">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center text-sm font-bold">
                AI
              </div>
              <div>
                <div className="text-sm font-bold tracking-wider text-white/90">JOBS UNIVERSE</div>
                <div className="text-[10px] font-mono text-white/30 tracking-wider">EXPLORE THE FUTURE</div>
              </div>
            </div>
            <p className="text-sm text-white/30 max-w-sm leading-relaxed mb-6">
              The definitive platform for discovering and pursuing the most in-demand technology careers of the future.
            </p>
            <div className="flex items-center gap-3">
              {['GitHub', 'Twitter', 'LinkedIn', 'Discord'].map((social) => (
                <button
                  key={social}
                  className="w-8 h-8 rounded-lg bg-white/[0.03] border border-white/[0.05] flex items-center justify-center text-[10px] text-white/30 hover:text-white/60 hover:border-white/[0.1] transition-all"
                >
                  {social[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-xs font-mono tracking-[0.2em] text-white/40 mb-4">PLATFORM</h4>
            <ul className="space-y-2">
              {['Careers', 'Rankings', 'Skills', 'Trends', 'About'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-sm text-white/25 hover:text-white/60 transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-mono tracking-[0.2em] text-white/40 mb-4">RESOURCES</h4>
            <ul className="space-y-2">
              {['Documentation', 'Blog', 'Community', 'API', 'Support'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-white/25 hover:text-white/60 transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/[0.03] flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-[10px] font-mono text-white/15 tracking-wider">
            &copy; {new Date().getFullYear()} AI JOBS UNIVERSE. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            {['Privacy', 'Terms', 'Cookies'].map((link) => (
              <a key={link} href="#" className="text-[10px] font-mono text-white/15 hover:text-white/30 tracking-wider transition-colors">
                {link}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-neon-green animate-pulse" />
            <span className="text-[10px] font-mono text-white/20 tracking-wider">ALL SYSTEMS OPERATIONAL</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
