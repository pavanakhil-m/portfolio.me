"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Mail, Github, Linkedin, Code2, ArrowUpRight } from "lucide-react"

const contactLinks = [
  {
    name: "Email",
    value: "pavanakhilm@gmail.com",
    href: "mailto:pavanakhilm@gmail.com",
    icon: Mail,
  },
  {
    name: "GitHub",
    value: "github.com/pavanakhilm",
    href: "https://github.com/pavanakhil-m",
    icon: Github,
  },
  {
    name: "LinkedIn",
    value: "linkedin.com/in/pavanakhilm",
    href: "https://www.linkedin.com/in/munabarthi-pavan-akhil/",
    icon: Linkedin,
  },
  {
    name: "LeetCode",
    value: "leetcode.com/pavanakhilm",
    href: "https://leetcode.com/u/AVATAR_/",
    icon: Code2,
  },
]

export function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="contact" className="py-24 px-6 md:px-12 lg:px-24 bg-card/30">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-8"
        >
          <span className="font-mono text-sm text-accent">06.</span>
          <h2 className="text-2xl md:text-3xl font-bold">Get In Touch</h2>
          <div className="h-px bg-border flex-1 max-w-xs" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-muted-foreground text-base md:text-lg mb-10 max-w-xl leading-relaxed"
        >
          I&apos;m always open to discussing new projects, opportunities, or just having a conversation about technology. 
          Feel free to reach out!
        </motion.p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {contactLinks.map((link, index) => (
            <motion.a
              key={link.name}
              href={link.href}
              target={link.name !== "Email" ? "_blank" : undefined}
              rel={link.name !== "Email" ? "noopener noreferrer" : undefined}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.15 + index * 0.1 }}
              className="group flex items-center gap-4 p-4 rounded-lg bg-card border border-border hover:border-accent/50 transition-all duration-300"
            >
              <div className="p-2.5 rounded-lg bg-secondary group-hover:bg-accent/20 transition-colors">
                <link.icon className="w-5 h-5 text-accent" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-muted-foreground mb-0.5">{link.name}</p>
                <p className="text-sm font-medium text-foreground truncate">{link.value}</p>
              </div>
              <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-accent transition-colors shrink-0" />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
