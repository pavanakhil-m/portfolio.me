"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

const experiences = [
  {
    title: "Software Development Engineer 1",
    company: "Comcast",
    period: "July 2024 – Present",
    location: "Chennai, India",
    highlights: [
      "Built and deployed a Python-based production monitoring platform processing 200+ distributed sites across multiple regions",
      "Designed scalable metric-processing pipelines using modular architecture, OOP principles, and design patterns",
      "Optimized MySQL-backed systems using query tuning, connection pooling, and transactional reliability improvements",
      "Reduced external API calls by ~50% through parallel execution and optimized processing workflows",
      "Migrated services from VM-based deployments to Kubernetes infrastructure using Docker and Kubernetes manifests",
      "Integrated AI chatbot capabilities using MCP-based architecture for workflow automation and intelligent interactions",
    ],
    tech: ["Python", "FastAPI", "MySQL", "Docker", "Kubernetes", "Concourse", "Grafana"],
  },
  {
    title: "Software Development Engineer Intern",
    company: "Comcast",
    period: "January 2024 – June 2024",
    highlights: [
      "Developed backend systems for internal platforms using FastAPI and REST APIs",
      "Built secure backend workflows with JWT-based authentication",
      "Worked on scalable backend architecture and operational tooling",
      "Contributed to internal automation systems improving team efficiency",
    ],
    tech: ["FastAPI", "SQLAlchemy ORM", "MySQL", "PostgreSQL", "JWT Authentication", "Docker", "React.js"],
  },
]

export function Experience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="experience" className="py-24 px-6 md:px-12 lg:px-24 bg-card/30">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-12"
        >
          <span className="font-mono text-sm text-accent">02.</span>
          <h2 className="text-2xl md:text-3xl font-bold">Experience</h2>
          <div className="h-px bg-border flex-1 max-w-xs" />
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-4 top-0 bottom-0 w-px bg-border" />

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ duration: 0.5, delay: 0.1 + index * 0.2 }}
              className="relative pl-8 md:pl-14 pb-12 last:pb-0"
            >
              {/* Timeline dot */}
              <div className="absolute left-0 md:left-4 top-2 w-2 h-2 rounded-full bg-accent -translate-x-1/2 ring-4 ring-background" />

              <div className="group">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                  <h3 className="text-lg md:text-xl font-semibold text-foreground group-hover:text-accent transition-colors">
                    {exp.title}
                  </h3>
                  <span className="font-mono text-sm text-muted-foreground mt-1 md:mt-0">
                    {exp.period}
                  </span>
                </div>
                
                <div className="mb-4">
                  <p className="text-accent font-medium">{exp.company}</p>
                  {exp.location && (
                    <p className="text-sm text-muted-foreground mt-1">{exp.location}</p>
                  )}
                </div>

                <ul className="space-y-2 mb-4">
                  {exp.highlights.map((highlight, i) => (
                    <li key={i} className="flex items-start gap-3 text-muted-foreground">
                      <span className="text-accent mt-1.5 text-xs">▹</span>
                      <span className="text-sm md:text-base leading-relaxed">{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {exp.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 text-xs font-mono rounded-md bg-secondary text-secondary-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
