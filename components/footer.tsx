"use client"

import { motion } from "framer-motion"

export function Footer() {
  return (
    <footer className="py-8 px-6 md:px-12 lg:px-24 border-t border-border">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4"
      >
        <p className="text-sm text-muted-foreground">
          Designed & Built by{" "}
          <span className="text-foreground font-medium">M. Pavan Akhil</span>
        </p>
        <p className="font-mono text-xs text-muted-foreground">
          © {new Date().getFullYear()} All rights reserved
        </p>
      </motion.div>
    </footer>
  )
}
