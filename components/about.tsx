"use client"

import { useEffect, useRef, useState } from "react"

export function About() {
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
    <section id="about" className="py-28 px-4 sm:px-6 lg:px-8" ref={sectionRef}>
      <div className="container mx-auto max-w-6xl">
        <div className="space-y-8">
          <div
            className={`space-y-2 transition-all duration-700 ${isVisible ? "translate-x-0 opacity-100" : "-translate-x-8 opacity-0"}`}
          >
            <h3 className="text-3xl sm:text-4xl font-bold text-foreground">Who I Am</h3>
          </div>

          <div className="grid gap-12">
            <div
              className={`space-y-4 text-muted-foreground leading-relaxed transition-all duration-700 delay-200 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
            >
              <p className="text-base sm:text-lg">
                {
                  "I'm an incredibly passionate and dedicated full-stack developer who absolutely loves creating groundbreaking Full-Stack and AI solutions! There's nothing more exciting to me than taking bold ideas and transforming them into stunning, powerful digital experiences that make a real impact."
                }
              </p>
              <p className="text-base sm:text-lg">
                {
                  "I'm thrilled to build blazing-fast applications with MERN stack (MongoDB, Express, React, Node.js), Next.js, and cutting-edge AI technologies! Every project—whether it's a revolutionary e-commerce platform, intelligent AI-powered solution, or custom enterprise application—is an opportunity to push boundaries and deliver something truly exceptional!"
                }
              </p>
              <p className="text-base sm:text-lg">
                {
                  "When I'm not immersed in coding, you'll find me passionately exploring emerging AI technologies, experimenting with innovative solutions, and constantly learning to stay at the forefront of industry trends. I'm genuinely excited to create applications that not only solve problems but genuinely delight users!"
                }
              </p>
            </div>


          </div>
        </div>
      </div>
    </section>
  )
}
