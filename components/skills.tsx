"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

const skillCategories = [
  {
    title: "Programming",
    skills: ["Python", "Java", "SQL", "Shell"],
  },
  {
    title: "Backend & APIs",
    skills: ["FastAPI", "Flask", "REST APIs", "Microservices"],
  },
  {
    title: "AI Engineering",
    skills: ["OpenAI SDK", "LangChain", "Streamlit", "RAG", "Agentic AI", "MCP Architecture"],
  },
  {
    title: "Databases",
    skills: ["MySQL", "ChromaDB"],
  },
  {
    title: "DevOps & Cloud",
    skills: ["Docker", "Kubernetes", "Concourse", "Git"],
  },
  {
    title: "Testing & Monitoring",
    skills: ["Pytest", "JMeter", "Grafana"],
  },
  {
    title: "Core CS",
    skills: ["OOP", "Data Structures & Algorithms", "HLD"],
  },
]

export function Skills() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="skills" className="py-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-12"
        >
          <span className="font-mono text-sm text-accent">03.</span>
          <h2 className="text-2xl md:text-3xl font-bold">Skills</h2>
          <div className="h-px bg-border flex-1 max-w-xs" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
              className="p-5 rounded-lg bg-card/50 border border-border hover:border-muted-foreground/50 transition-colors group"
            >
              <h3 className="font-mono text-sm text-accent mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-accent/60 group-hover:bg-accent transition-colors" />
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 text-sm rounded-md bg-secondary text-secondary-foreground hover:bg-muted-foreground/20 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
