"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Code, Palette, Rocket, Smartphone } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const services = [
  {
    icon: Code,
    title: "Full-Stack Development",
    description:
      "Building blazingly fast and incredibly scalable full-stack applications using cutting-edge MERN and Next.js frameworks that absolutely revolutionize your business!",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Crafting absolutely stunning and intuitive user interfaces that create unforgettable user experiences that users absolutely love!",
  },
  {
    icon: Smartphone,
    title: "Responsive Design",
    description: "Ensuring your website works flawlessly and looks phenomenally beautiful across all devices, every single time!",
  },
  {
    icon: Rocket,
    title: "AI Automation",
    description: "Integrating groundbreaking AI solutions that intelligently automate workflows and dramatically enhance your application's capabilities!",
  },
]

export function Services() {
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
    <section id="services" className="py-28 px-4 sm:px-6 lg:px-8 bg-secondary/30" ref={sectionRef}>
      <div className="container mx-auto max-w-6xl">
        <div className="space-y-12">
          <div
            className={`space-y-2 transition-all duration-700 ${isVisible ? "translate-x-0 opacity-100" : "-translate-x-8 opacity-0"}`}
          >
            <h3 className="text-3xl sm:text-4xl font-bold text-foreground">What I Offer</h3>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {services.map((service, index) => (
              <Card
                key={service.title}
                className={`border-border bg-card hover:border-primary/50 transition-all duration-500 hover:scale-105 hover:shadow-xl hover:shadow-primary/10 blink-effect ${isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
                style={{ transitionDelay: `${200 + index * 100}ms`, animationDelay: `${index * 0.3}s` }}
              >
                <CardHeader>
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-all duration-300 hover:rotate-6 hover:scale-110 pulse-glow float-bounce">
                    <service.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-foreground group-hover:text-primary transition-colors duration-300">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
