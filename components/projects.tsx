"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { ExternalLink, CreditCard, Package } from "lucide-react"

const projects = [
  {
    title: "Investment Platform Backend",
    type: "Personal Backend Project",
    description: "Built secure REST APIs using FastAPI with bot subscription workflows and payment gateway integration. Designed scalable backend architecture with authentication and database integration.",
    highlights: [
      "Built secure REST APIs using FastAPI",
      "Implemented bot subscription workflows and payment gateway integration",
      "Designed scalable backend architecture with authentication and database integration",
    ],
    tech: ["FastAPI", "Razorpay", "SQLAlchemy", "MySQL/PostgreSQL", "JWT Auth", "Docker"],
    icon: CreditCard,
  },
  {
    title: "Asset Management Platform",
    type: "Internal Tooling Project",
    description: "Developed backend platform to manage asset requests, ownership tracking, renewals, and expiries. Reduced manual tracking effort through workflow automation.",
    highlights: [
      "Developed backend platform to manage asset requests, ownership tracking, renewals, and expiries",
      "Reduced manual tracking effort through workflow automation",
      "Integrated Slack API for notifications and operational visibility",
    ],
    tech: ["Python", "FastAPI", "MySQL", "REST APIs", "Slack API"],
    icon: Package,
  },
]

export function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="projects" className="py-24 px-6 md:px-12 lg:px-24 bg-card/30">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-12"
        >
          <span className="font-mono text-sm text-accent">04.</span>
          <h2 className="text-2xl md:text-3xl font-bold">Projects</h2>
          <div className="h-px bg-border flex-1 max-w-xs" />
        </motion.div>

        <div className="grid grid-cols-1 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.1 + index * 0.15 }}
              className="group relative p-6 rounded-lg bg-card border border-border hover:border-accent/50 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 rounded-lg bg-secondary">
                  <project.icon className="w-6 h-6 text-accent" />
                </div>
                <ExternalLink className="w-5 h-5 text-muted-foreground group-hover:text-accent transition-colors" />
              </div>

              <h3 className="text-xl font-semibold text-foreground mb-1 group-hover:text-accent transition-colors">
                {project.title}
              </h3>

              {project.type && (
                <p className="text-xs font-mono text-accent mb-3">{project.type}</p>
              )}

              <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                {project.description}
              </p>

              <ul className="space-y-1.5 mb-4">
                {project.highlights.map((highlight, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="text-accent text-xs mt-1">▹</span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              {project.tech && (
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 text-xs font-mono rounded-md bg-secondary text-secondary-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}

              {/* Hover glow effect */}
              <div className="absolute inset-0 rounded-lg bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
