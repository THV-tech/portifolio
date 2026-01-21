import { GraduationCap, Users, Rocket, Settings } from "lucide-react"

const experiences = [
  {
    icon: GraduationCap,
    title: "Academic Projects",
    description: "Developed multiple full-stack applications as coursework, applying theoretical knowledge to practical implementations.",
    color: "cyan",
  },
  {
    icon: Rocket,
    title: "Personal Projects",
    description: "Built and shipped multiple mobile and web applications independently, from initial concept to deployment.",
    color: "fuchsia",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description: "Worked in team environments contributing to shared codebases, participating in code reviews, and coordinating with developers.",
    color: "lime",
  },
  {
    icon: Settings,
    title: "Production-Ready Code",
    description: "Experienced in building applications with proper error handling, authentication, data validation, and responsive design.",
    color: "orange",
  },
]

const colorClasses = {
  cyan: {
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/20 hover:border-cyan-400/50",
    icon: "text-cyan-400",
    shadow: "hover:shadow-[0_0_30px_rgba(0,255,255,0.1)]",
  },
  fuchsia: {
    bg: "bg-fuchsia-500/10",
    border: "border-fuchsia-500/20 hover:border-fuchsia-400/50",
    icon: "text-fuchsia-400",
    shadow: "hover:shadow-[0_0_30px_rgba(255,0,255,0.1)]",
  },
  lime: {
    bg: "bg-lime-500/10",
    border: "border-lime-500/20 hover:border-lime-400/50",
    icon: "text-lime-400",
    shadow: "hover:shadow-[0_0_30px_rgba(132,204,22,0.1)]",
  },
  orange: {
    bg: "bg-orange-500/10",
    border: "border-orange-500/20 hover:border-orange-400/50",
    icon: "text-orange-400",
    shadow: "hover:shadow-[0_0_30px_rgba(249,115,22,0.1)]",
  },
}

export function ExperienceSection() {
  return (
    <section id="experience" className="py-24 px-6 md:px-12 lg:px-24 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center_right,_var(--tw-gradient-stops))] from-orange-500/5 via-transparent to-transparent" />
      
      <div className="max-w-6xl mx-auto relative">
        <div className="text-center mb-16">
          <p className="text-orange-400 font-semibold text-sm tracking-widest uppercase mb-3 drop-shadow-[0_0_10px_rgba(249,115,22,0.5)]">
            Experience
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            My{" "}
            <span className="bg-gradient-to-r from-orange-400 to-fuchsia-400 bg-clip-text text-transparent">
              Development Journey
            </span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Building skills through hands-on project experience
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {experiences.map((exp) => {
            const colors = colorClasses[exp.color as keyof typeof colorClasses]
            return (
              <div 
                key={exp.title} 
                className={`flex gap-4 p-6 rounded-xl bg-card border ${colors.border} ${colors.shadow} transition-all duration-300`}
              >
                <div className={`w-12 h-12 rounded-lg ${colors.bg} flex items-center justify-center shrink-0`}>
                  <exp.icon className={`h-6 w-6 ${colors.icon}`} />
                </div>
                <div>
                  <h3 className="text-foreground font-semibold text-lg mb-2">{exp.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{exp.description}</p>
                </div>
              </div>
            )
          })}
        </div>

        <div className="relative p-8 rounded-2xl bg-gradient-to-r from-cyan-500/10 via-fuchsia-500/10 to-orange-500/10 border border-cyan-500/20 overflow-hidden">
          <div className="absolute top-0 right-0 w-40 h-40 bg-fuchsia-500/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-cyan-500/20 rounded-full blur-3xl" />
          <div className="relative">
            <h3 className="text-xl font-bold text-foreground mb-3">
              Ready for{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-fuchsia-400 bg-clip-text text-transparent">
                Professional Opportunities
              </span>
            </h3>
            <p className="text-muted-foreground leading-relaxed max-w-2xl">
              Actively seeking industrial attachment, internships, and junior developer roles 
              where I can contribute meaningful work while continuing to grow as a developer.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
