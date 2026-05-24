"use client"

import { motion } from "framer-motion"
import { FileText, Github, Linkedin, Code2, Cloud, Coffee } from "lucide-react"
import { SiPython, SiFastapi, SiDocker, SiKubernetes, SiMysql, SiOpenai, SiLangchain, SiGit } from "react-icons/si"

const techStack = [
  { name: "Python", icon: SiPython, delay: 0 },
  { name: "FastAPI", icon: SiFastapi, delay: 0.1 },
  { name: "Java", icon: Coffee, delay: 0.05 },
  { name: "LangChain", icon: SiLangchain, delay: 0.3 },
  { name: "Docker", icon: SiDocker, delay: 0.15 },
  { name: "Kubernetes", icon: SiKubernetes, delay: 0.2 },
  { name: "OpenAI", icon: SiOpenai, delay: 0.25 }, 
  { name: "AWS", icon: Cloud, delay: 0.35 },
  { name: "MySQL", icon: SiMysql, delay: 0.4 },
]

const socialLinks = [
  { 
    name: "Resume", 
    icon: FileText, 
    href: "/pavamakhilm_resume.pdf", 
    label: "View Resume" 
  },
  { 
    name: "GitHub", 
    icon: Github, 
    href: "https://github.com/pavanakhil-m", 
    label: "GitHub" 
  },
  { 
    name: "LinkedIn", 
    icon: Linkedin, 
    href: "https://www.linkedin.com/in/munabarthi-pavan-akhil/", 
    label: "LinkedIn" 
  },
  { 
    name: "LeetCode", 
    icon: Code2, 
    href: "https://leetcode.com/u/AVATAR_/", 
    label: "LeetCode" 
  },
]

export function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-24 py-20">
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="font-mono text-sm text-muted-foreground tracking-wider">
                {"// Software Development Engineer"}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl md:text-6xl lg:text-7xl font-bold mt-4 tracking-tight text-balance"
            >
              M. Pavan Akhil
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-xl md:text-2xl text-muted-foreground mt-6 leading-relaxed"
            >
              <span className="text-foreground font-medium">Backend & AI Product Engineer</span>{" "}
              building scalable backend systems, AI-powered tools, and cloud-native applications.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-base md:text-lg text-muted-foreground mt-4 leading-relaxed"
            >
              Software Development Engineer at{" "}
              <span className="text-foreground">Comcast</span> with experience in FastAPI, Java, Kubernetes, AI integrations, and scalable backend architecture.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap gap-3 mt-8"
            >
              {socialLinks.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  target={link.name !== "Resume" ? "_blank" : undefined}
                  rel={link.name !== "Resume" ? "noopener noreferrer" : undefined}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                  className="group flex items-center gap-2 px-4 py-2.5 rounded-lg border border-border bg-card/50 hover:bg-card hover:border-muted-foreground/50 transition-all duration-300"
                >
                  <link.icon className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                  <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                    {link.label}
                  </span>
                </motion.a>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 1 }}
              className="mt-12"
            >
              <a
                href="#about"
                className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <span>Scroll to explore</span>
                <motion.span
                  animate={{ y: [0, 4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  ↓
                </motion.span>
              </a>
            </motion.div>
          </div>

          {/* Right Column - Tech Stack */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="relative lg:flex justify-center items-center hidden"
          >
            <div className="relative w-full max-w-lg">
              {/* Background glow */}
              <div className="absolute inset-0 bg-accent/5 rounded-full blur-3xl" />
              
              {/* Tech Stack Grid */}
              <div className="relative grid grid-cols-3 gap-6">
                {techStack.map((tech, index) => (
                  <motion.div
                    key={tech.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ 
                      opacity: 1, 
                      y: 0,
                    }}
                    transition={{
                      duration: 0.4,
                      delay: tech.delay,
                    }}
                    className="group relative"
                  >
                    {/* Floating animation */}
                    <motion.div
                      animate={{ 
                        y: [0, -8, 0],
                      }}
                      transition={{
                        duration: 2.5,
                        delay: tech.delay,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                      className="relative"
                    >
                      {/* Icon container */}
                      <div className="relative p-6 rounded-xl bg-card/50 border border-border hover:border-accent/50 transition-all duration-300 backdrop-blur-sm group-hover:bg-card">
                        <tech.icon className="w-8 h-8 text-muted-foreground group-hover:text-accent transition-colors duration-300" />
                        
                        {/* Glow effect on hover */}
                        <div className="absolute inset-0 rounded-xl bg-accent/0 group-hover:bg-accent/10 blur-xl transition-all duration-300" />
                      </div>
                      
                      {/* Label */}
                      <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap">
                        <span className="text-xs font-mono text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          {tech.name}
                        </span>
                      </div>
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
