"use client"

import { useEffect, useRef, useState } from "react"

const experiences = [
  {
    period: "2022 — Present",
    title: "Senior Full-Stack Developer",
    company: "Freelance",
    description:
      "Working with clients worldwide to build custom web applications, e-commerce platforms, and digital products. Specializing in React, Next.js, and modern web technologies.",
  },
  {
    period: "2020 — 2022",
    title: "Frontend Developer",
    company: "Tech Startup Inc.",
    description:
      "Led frontend development for a SaaS platform serving 10,000+ users. Implemented design system and improved performance by 40%.",
  },
  {
    period: "2018 — 2020",
    title: "Web Developer",
    company: "Digital Agency",
    description:
      "Developed websites and web applications for various clients. Collaborated with designers and backend developers to deliver high-quality projects.",
  },
  {
    period: "2017 — 2018",
    title: "Junior Developer",
    company: "Creative Studio",
    description:
      "Started my professional journey building responsive websites and learning modern web development practices.",
  },
]

export function Experience() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="experience" className="py-24 px-4 sm:px-6 lg:px-8 bg-secondary/30" ref={sectionRef}>
      <div className="container mx-auto max-w-5xl">
        <div className="space-y-12">
          <div
            className={`space-y-2 transition-all duration-700 ${isVisible ? "translate-x-0 opacity-100" : "-translate-x-8 opacity-0"}`}
          >
            <h2 className="text-sm font-mono text-primary">04. Experience</h2>
            <h3 className="text-3xl sm:text-4xl font-bold text-foreground">Work History</h3>
          </div>

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`relative pl-8 pb-8 border-l-2 border-border last:pb-0 hover:border-primary transition-all duration-500 group ${isVisible ? "translate-x-0 opacity-100" : "-translate-x-8 opacity-0"}`}
                style={{ transitionDelay: `${200 + index * 100}ms` }}
              >
                <div className="absolute left-[-9px] top-0 h-4 w-4 rounded-full bg-primary ring-4 ring-background group-hover:scale-125 transition-all duration-300 group-hover:ring-primary/20" />
                <div className="space-y-2">
                  <div className="text-sm font-mono text-primary group-hover:text-primary/80 transition-colors">
                    {exp.period}
                  </div>
                  <h4 className="text-xl font-semibold text-foreground group-hover:translate-x-2 transition-transform duration-300">
                    {exp.title}
                  </h4>
                  <div className="text-muted-foreground font-medium">{exp.company}</div>
                  <p className="text-muted-foreground leading-relaxed">{exp.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
