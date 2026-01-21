const skillCategories = [
  {
    title: "Frontend",
    color: "cyan",
    skills: ["HTML5", "CSS3", "JavaScript"],
  },
  {
    title: "Backend",
    color: "fuchsia",
    skills: ["PHP"],
  },
  {
    title: "Databases",
    color: "lime",
    skills: ["MySQL", "Firebase"],
  },
  {
    title: "Mobile",
    color: "orange",
    skills: ["Flutter", "Dart"],
  },
  {
    title: "Core Concepts",
    color: "cyan",
    skills: ["CRUD Operations", "Authentication", "Form Validation", "Real-time Data"],
  },
]

const colorClasses = {
  cyan: {
    badge: "bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 shadow-[0_0_10px_rgba(0,255,255,0.1)]",
    card: "border-cyan-500/20 hover:border-cyan-500/40 hover:shadow-[0_0_30px_rgba(0,255,255,0.1)]",
  },
  fuchsia: {
    badge: "bg-fuchsia-500/10 text-fuchsia-400 border border-fuchsia-500/30 shadow-[0_0_10px_rgba(255,0,255,0.1)]",
    card: "border-fuchsia-500/20 hover:border-fuchsia-500/40 hover:shadow-[0_0_30px_rgba(255,0,255,0.1)]",
  },
  lime: {
    badge: "bg-lime-500/10 text-lime-400 border border-lime-500/30 shadow-[0_0_10px_rgba(132,204,22,0.1)]",
    card: "border-lime-500/20 hover:border-lime-500/40 hover:shadow-[0_0_30px_rgba(132,204,22,0.1)]",
  },
  orange: {
    badge: "bg-orange-500/10 text-orange-400 border border-orange-500/30 shadow-[0_0_10px_rgba(249,115,22,0.1)]",
    card: "border-orange-500/20 hover:border-orange-500/40 hover:shadow-[0_0_30px_rgba(249,115,22,0.1)]",
  },
}

export function SkillsSection() {
  return (
    <section id="skills" className="py-24 px-6 md:px-12 lg:px-24 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-cyan-500/5 via-transparent to-transparent" />
      
      <div className="max-w-6xl mx-auto relative">
        <div className="text-center mb-16">
          <p className="text-fuchsia-400 font-semibold text-sm tracking-widest uppercase mb-3 drop-shadow-[0_0_10px_rgba(255,0,255,0.5)]">
            Technical Skills
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            My{" "}
            <span className="bg-gradient-to-r from-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
              Technology Stack
            </span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Tools and technologies I use to bring ideas to life
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category) => {
            const colors = colorClasses[category.color as keyof typeof colorClasses]
            return (
              <div 
                key={category.title} 
                className={`p-6 rounded-xl bg-card border ${colors.card} transition-all duration-300`}
              >
                <h3 className="text-foreground font-semibold text-lg mb-4">{category.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span 
                      key={skill} 
                      className={`px-3 py-1.5 rounded-full text-sm font-medium ${colors.badge}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
