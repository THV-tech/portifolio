import { Github, Linkedin, Mail, Twitter } from "lucide-react"

const links = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
]

export function Footer() {
  const currentYear = new Date().getFullYear()
  
  return (
    <footer className="py-12 px-6 md:px-12 lg:px-24 border-t border-cyan-500/20 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-cyan-500/5 via-transparent to-transparent" />
      
      <div className="max-w-6xl mx-auto relative">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <p className="text-foreground font-bold text-xl mb-1">
              THV<span className="text-cyan-400 drop-shadow-[0_0_10px_rgba(0,255,255,0.8)]">.</span>
            </p>
            <p className="text-muted-foreground text-sm">
              IT Student & Software Developer
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-6">
            {links.map((link) => (
              <a 
                key={link.href}
                href={link.href}
                className="text-muted-foreground hover:text-cyan-400 transition-colors text-sm"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a 
              href="https://github.com/THV-tech" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-lg bg-card border border-cyan-500/20 flex items-center justify-center text-muted-foreground hover:text-cyan-400 hover:border-cyan-400/50 hover:shadow-[0_0_15px_rgba(0,255,255,0.2)] transition-all duration-300"
              aria-label="GitHub Profile"
            >
              <Github className="h-4 w-4" />
            </a>
            <a 
              href="https://www.linkedin.com/in/hellington-vunganayi-00305132b" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-lg bg-card border border-fuchsia-500/20 flex items-center justify-center text-muted-foreground hover:text-fuchsia-400 hover:border-fuchsia-400/50 hover:shadow-[0_0_15px_rgba(255,0,255,0.2)] transition-all duration-300"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a 
              href="https://x.com/MrBlackBouy"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-lg bg-card border border-orange-500/20 flex items-center justify-center text-muted-foreground hover:text-orange-400 hover:border-orange-400/50 hover:shadow-[0_0_15px_rgba(249,115,22,0.2)] transition-all duration-300"
              aria-label="X (Twitter) Profile"
            >
              <Twitter className="h-4 w-4" />
            </a>
            <a 
              href="mailto:hellingtonvunganayi@gmail.com"
              className="w-9 h-9 rounded-lg bg-card border border-lime-500/20 flex items-center justify-center text-muted-foreground hover:text-lime-400 hover:border-lime-400/50 hover:shadow-[0_0_15px_rgba(132,204,22,0.2)] transition-all duration-300"
              aria-label="Email"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-cyan-500/10 text-center">
          <p className="text-muted-foreground text-sm">
            {currentYear} Tasunungurwa Hellington Vunganayi. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
