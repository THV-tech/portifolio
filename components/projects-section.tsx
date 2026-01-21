import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Smartphone, Globe, ExternalLink } from "lucide-react"

const mobileProjects = [
  {
    name: "GrowHub",
    description: "Connecting farmers directly with markets, enabling agricultural producers to reach buyers without intermediaries.",
    technologies: ["Flutter", "Dart", "Firebase"],
    problem: "Farmers lose profits to middlemen due to lack of direct market access.",
    role: "Full-stack mobile developer: UI/UX design, backend integration, real-time features.",
  },
  {
    name: "GreenPulse",
    description: "Farm management application for monitoring and managing agricultural activities efficiently.",
    technologies: ["Flutter", "Dart", "Firebase"],
    problem: "Farmers lack digital tools to track and optimize their farming operations.",
    role: "Lead developer: dashboard, data tracking, and notification systems.",
  },
  {
    name: "Velox",
    description: "Logistics management application to streamline delivery operations for logistics companies.",
    technologies: ["Flutter", "Dart", "Firebase"],
    problem: "Logistics companies need efficient tools for real-time fleet management.",
    role: "Mobile developer: tracking features, route optimization, driver management.",
  },
]

const webProjects = [
  {
    name: "Mutad Solar",
    description: "Contributed to a renewable energy company website showcasing solar solutions and services.",
    technologies: ["HTML", "CSS", "JavaScript", "PHP"],
    problem: "Company needed an online presence to showcase renewable energy solutions.",
    role: "Frontend contributor: responsive layouts and interactive components.",
  },
  {
    name: "StudySync",
    description: "Education management platform similar to Google Classroom for managing courses and assignments.",
    technologies: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    problem: "Educational institutions need centralized platforms for learning activities.",
    role: "Full-stack developer: authentication, course management, assignment submission.",
  },
]

function ProjectCard({ project, color }: { project: typeof mobileProjects[0], color: "cyan" | "fuchsia" }) {
  const colorClasses = {
    cyan: {
      border: "border-cyan-500/20 hover:border-cyan-400/50",
      shadow: "hover:shadow-[0_0_40px_rgba(0,255,255,0.15)]",
      title: "group-hover:text-cyan-400",
      icon: "text-cyan-400",
      badge: "bg-cyan-500/10 text-cyan-400 border-cyan-500/30",
    },
    fuchsia: {
      border: "border-fuchsia-500/20 hover:border-fuchsia-400/50",
      shadow: "hover:shadow-[0_0_40px_rgba(255,0,255,0.15)]",
      title: "group-hover:text-fuchsia-400",
      icon: "text-fuchsia-400",
      badge: "bg-fuchsia-500/10 text-fuchsia-400 border-fuchsia-500/30",
    },
  }
  
  const colors = colorClasses[color]
  
  return (
    <Card className={`group bg-card border ${colors.border} ${colors.shadow} transition-all duration-300 h-full flex flex-col`}>
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <CardTitle className={`text-xl text-foreground ${colors.title} transition-colors`}>
            {project.name}
          </CardTitle>
          <ExternalLink className={`h-4 w-4 text-muted-foreground ${colors.title} transition-colors`} />
        </div>
        <CardDescription className="text-muted-foreground leading-relaxed">
          {project.description}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col gap-4">
        <div className="flex-1">
          <p className={`text-xs font-semibold ${colors.icon} uppercase tracking-wide mb-2`}>Problem Solved</p>
          <p className="text-sm text-muted-foreground leading-relaxed">{project.problem}</p>
        </div>
        <div>
          <p className={`text-xs font-semibold ${colors.icon} uppercase tracking-wide mb-2`}>My Contribution</p>
          <p className="text-sm text-muted-foreground leading-relaxed">{project.role}</p>
        </div>
        <div className="flex flex-wrap gap-2 pt-2 mt-auto">
          {project.technologies.map((tech) => (
            <Badge key={tech} variant="outline" className={`text-xs font-medium ${colors.badge}`}>
              {tech}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

export function ProjectsSection() {
  return (
    <section id="projects" className="py-24 px-6 md:px-12 lg:px-24 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-lime-500/5 via-transparent to-transparent" />
      
      <div className="max-w-6xl mx-auto relative">
        <div className="text-center mb-16">
          <p className="text-lime-400 font-semibold text-sm tracking-widest uppercase mb-3 drop-shadow-[0_0_10px_rgba(132,204,22,0.5)]">
            Portfolio
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            Featured{" "}
            <span className="bg-gradient-to-r from-lime-400 to-cyan-400 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Real-world applications built to solve genuine problems
          </p>
        </div>
        
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center shadow-[0_0_20px_rgba(0,255,255,0.2)]">
              <Smartphone className="h-5 w-5 text-cyan-400" />
            </div>
            <h3 className="text-2xl font-bold text-foreground">Mobile Applications</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mobileProjects.map((project) => (
              <ProjectCard key={project.name} project={project} color="cyan" />
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-lg bg-fuchsia-500/10 border border-fuchsia-500/30 flex items-center justify-center shadow-[0_0_20px_rgba(255,0,255,0.2)]">
              <Globe className="h-5 w-5 text-fuchsia-400" />
            </div>
            <h3 className="text-2xl font-bold text-foreground">Web Systems</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {webProjects.map((project) => (
              <ProjectCard key={project.name} project={project} color="fuchsia" />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
