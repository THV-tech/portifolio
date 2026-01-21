import { Code2, Smartphone, Database, Lightbulb } from "lucide-react"

const highlights = [
  {
    icon: Smartphone,
    title: "Mobile Development",
    description: "Cross-platform apps with Flutter",
    color: "cyan",
  },
  {
    icon: Code2,
    title: "Web Systems",
    description: "Full-stack with PHP & JavaScript",
    color: "fuchsia",
  },
  {
    icon: Database,
    title: "Backend & Databases",
    description: "MySQL, Firebase, real-time data",
    color: "lime",
  },
  {
    icon: Lightbulb,
    title: "Problem Solver",
    description: "Solution-driven development",
    color: "orange",
  },
]

const colorClasses = {
  cyan: {
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/30 hover:border-cyan-400/60",
    icon: "text-cyan-400",
    shadow: "hover:shadow-[0_0_30px_rgba(0,255,255,0.15)]",
  },
  fuchsia: {
    bg: "bg-fuchsia-500/10",
    border: "border-fuchsia-500/30 hover:border-fuchsia-400/60",
    icon: "text-fuchsia-400",
    shadow: "hover:shadow-[0_0_30px_rgba(255,0,255,0.15)]",
  },
  lime: {
    bg: "bg-lime-500/10",
    border: "border-lime-500/30 hover:border-lime-400/60",
    icon: "text-lime-400",
    shadow: "hover:shadow-[0_0_30px_rgba(132,204,22,0.15)]",
  },
  orange: {
    bg: "bg-orange-500/10",
    border: "border-orange-500/30 hover:border-orange-400/60",
    icon: "text-orange-400",
    shadow: "hover:shadow-[0_0_30px_rgba(249,115,22,0.15)]",
  },
}

export function AboutSection() {
  return (
    <section id="about" className="py-24 px-6 md:px-12 lg:px-24 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-fuchsia-500/5 via-transparent to-transparent" />
      
      <div className="max-w-6xl mx-auto relative">
        <div className="text-center mb-16">
          <p className="text-cyan-400 font-semibold text-sm tracking-widest uppercase mb-3 drop-shadow-[0_0_10px_rgba(0,255,255,0.5)]">
            About Me
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-balance">
            Turning Ideas Into{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-fuchsia-400 bg-clip-text text-transparent">
              Digital Reality
            </span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            I'm an IT student passionate about building real-world digital solutions. 
            My focus is creating applications that make a tangible difference in 
            agriculture tech, logistics, and education.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item) => {
            const colors = colorClasses[item.color as keyof typeof colorClasses]
            return (
              <div 
                key={item.title}
                className={`group p-6 rounded-xl bg-card border ${colors.border} ${colors.shadow} transition-all duration-300`}
              >
                <div className={`w-12 h-12 rounded-lg ${colors.bg} flex items-center justify-center mb-4`}>
                  <item.icon className={`h-6 w-6 ${colors.icon}`} />
                </div>
                <h3 className="text-foreground font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
