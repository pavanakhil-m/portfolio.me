"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

export function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" className="py-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-8"
        >
          <span className="font-mono text-sm text-accent">01.</span>
          <h2 className="text-2xl md:text-3xl font-bold">About Me</h2>
          <div className="h-px bg-border flex-1 max-w-xs" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="space-y-4 text-muted-foreground leading-relaxed"
        >
          <p className="text-base md:text-lg">
            I&apos;m a <span className="text-foreground font-medium">Software Development Engineer at Comcast</span>, 
            focused on building robust backend systems and AI-powered solutions that scale.
          </p>

          <p className="text-base md:text-lg">
            My interests span <span className="text-foreground">AI product engineering</span>, 
            <span className="text-foreground"> scalable distributed systems</span>, 
            <span className="text-foreground"> cloud-native applications</span>, and 
            <span className="text-foreground"> automation</span>. I enjoy tackling complex problems 
            and transforming them into elegant, efficient solutions.
          </p>

          <p className="text-base md:text-lg">
            I have hands-on experience building <span className="text-foreground">production-ready tools</span> and 
            <span className="text-foreground"> internal platforms</span> that improve developer productivity 
            and operational efficiency across teams.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-8 p-4 rounded-lg bg-card/50 border border-border font-mono text-sm"
        >
          <div className="flex items-center gap-2 text-muted-foreground mb-2">
            <span className="w-3 h-3 rounded-full bg-destructive/60" />
            <span className="w-3 h-3 rounded-full bg-accent/60" />
            <span className="w-3 h-3 rounded-full bg-muted-foreground/60" />
            <span className="ml-2">terminal</span>
          </div>
          <div className="text-muted-foreground">
            <span className="text-accent">$</span> whoami<br />
            <span className="text-foreground">Backend & AI Product Engineer</span><br />
            <span className="text-accent">$</span> location<br />
            <span className="text-foreground">Comcast, Chennai</span><br />
            <span className="text-accent">$</span> status<br />
            <span className="text-foreground">Building the future, one commit at a time_</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
