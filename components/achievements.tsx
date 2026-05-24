"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Award, Trophy, Sparkles } from "lucide-react"

const achievements = [
  {
    title: "2× Spotlight Award Recipient",
    description: "Recognized twice for exceptional contributions and outstanding performance",
    icon: Sparkles,
  },
  {
    title: "Execution Excellence Award",
    description: "Awarded for delivering high-impact projects with exceptional quality",
    icon: Award,
  },
  {
    title: "1st Place — Lab Week Science Fair",
    description: "Won first place for innovative technical demonstration",
    icon: Trophy,
  },
]

export function Achievements() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="achievements" className="py-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-12"
        >
          <span className="font-mono text-sm text-accent">05.</span>
          <h2 className="text-2xl md:text-3xl font-bold">Achievements</h2>
          <div className="h-px bg-border flex-1 max-w-xs" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.1 + index * 0.15 }}
              className="group p-5 rounded-lg bg-card/50 border border-border hover:border-accent/50 transition-all duration-300 text-center"
            >
              <div className="inline-flex items-center justify-center p-3 rounded-full bg-secondary mb-4 group-hover:bg-accent/20 transition-colors">
                <achievement.icon className="w-6 h-6 text-accent" />
              </div>
              
              <h3 className="font-semibold text-foreground mb-2 text-sm md:text-base">
                {achievement.title}
              </h3>
              
              <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                {achievement.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
