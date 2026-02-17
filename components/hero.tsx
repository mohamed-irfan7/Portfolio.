"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Github, Linkedin, Mail, Twitter } from "lucide-react"
import { useEffect, useState } from "react"
import Image from "next/image"

export function Hero() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-16">
      <div className="container mx-auto max-w-5xl">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Left: existing content */}
          <div className="space-y-8">
            <div className={`space-y-4 ${mounted ? "opacity-100" : "opacity-0"}`}>
              <h1
                className={`text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground text-balance transition-all duration-700 ${mounted ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
              >
                Creative Developer & Designer
              </h1>
              <p
                className={`text-xl sm:text-2xl text-muted-foreground max-w-2xl text-pretty transition-all duration-700 delay-200 ${mounted ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
              >
                I craft exceptional digital experiences that blend beautiful design with powerful functionality.
              </p>
            </div>

            <div
              className={`flex flex-wrap gap-4 transition-all duration-700 delay-300 ${mounted ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
            >
              <Button
                size="lg"
                asChild
                className="group hover:scale-105 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20"
              >
                <a href="#contact">
                  Get In Touch <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="hover:scale-105 transition-all duration-300 hover:border-primary/50 bg-transparent"
              >
                <a href="#projects">View My Work</a>
              </Button>
            </div>

            <div
              className={`flex gap-4 pt-4 transition-all duration-700 delay-500 ${mounted ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
            >
              <a
                href="https://github.com/mohamed-irfan7"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-all duration-300 hover:scale-110 hover:-translate-y-1"
              >
                <Github className="h-5 w-5" />
                <span className="sr-only">GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-all duration-300 hover:scale-110 hover:-translate-y-1"
              >
                <Linkedin className="h-5 w-5" />
                <span className="sr-only">LinkedIn</span>
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-all duration-300 hover:scale-110 hover:-translate-y-1"
              >
                <Twitter className="h-5 w-5" />
                <span className="sr-only">Twitter</span>
              </a>
              <a
                href="mailto:as.mohamed2915@gmail.com"
                className="text-muted-foreground hover:text-foreground transition-all duration-300 hover:scale-110 hover:-translate-y-1"
              >
                <Mail className="h-5 w-5" />
                <span className="sr-only">Email</span>
              </a>
            </div>
          </div>

          {/* Right: new image card */}
          <div
            className={`relative transition-all duration-700 delay-300 ${mounted ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
          >
            <div className="relative mx-auto w-full max-w-sm aspect-[4/5] overflow-hidden rounded-xl ring-1 ring-primary/30 shadow-lg">
              <Image src="/images/hero-right.jpg" alt="Portrait" fill className="object-cover" priority />
              {/* corner glow accents */}
              <div className="pointer-events-none absolute -top-6 -right-6 h-32 w-32 rounded-full bg-primary/30 blur-2xl opacity-40" />
              <div className="pointer-events-none absolute -bottom-6 -right-6 h-36 w-36 rounded-full bg-accent/30 blur-2xl opacity-30" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
