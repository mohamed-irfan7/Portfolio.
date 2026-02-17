"use client"

import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github } from "lucide-react"
import Image from "next/image"
import { useEffect, useRef, useState } from "react"

const projects = [
  {
    title: "Makesol Fashion",
    description: "Revolutionary fashion e-commerce platform showcasing an absolutely stunning collection with smooth product discovery and luxurious design!",
    image: "/makesol-fashion-hero.jpg",
    tags: ["Next.js", "Tailwind", "E-commerce", "Responsive"],
    liveUrl: "https://makesolfasion.netlify.app/",
    githubUrl: "https://github.com/mohamed-irfan7/Makesol-fashion.git",
  },
  {
    title: "Makesol E‑commerce",
    description: "General e‑commerce site showcasing product listings and smooth navigation.",
    image: "/ecommerce-site-homepage.jpg",
    tags: ["React", "Node.js"],
    liveUrl: "https://makesolecom.netlify.app/#",
    githubUrl: "https://github.com/mohamed-irfan7/makesol-ecommerce.git",
  },
  {
    title: "Footcap",
    description: "Footwear storefront with clean layouts and snappy interactions.",
    image: "/footwear-store-homepage.jpg",
    tags: ["Next.js", "Tailwind"],
    liveUrl: "https://makesolfootcap.netlify.app/",
    githubUrl: "https://github.com/mohamed-irfan7/footcap.git",
  },
  {
    title: "Makesol Skincare",
    description: "Premium skincare products platform featuring innovative beauty solutions with elegant design and seamless shopping experience!",
    image: "/perfume-product-landing.jpg",
    tags: ["Next.js", "Tailwind", "E-commerce", "UI"],
    liveUrl: "https://makesolperfume.netlify.app/",
    // no GitHub link provided
  },
]

export function Projects() {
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
    <section id="projects" className="py-28 px-4 sm:px-6 lg:px-8" ref={sectionRef}>
      <div className="container mx-auto max-w-6xl">
        <div className="space-y-12">
          <div
            className={`space-y-2 transition-all duration-700 ${isVisible ? "translate-x-0 opacity-100" : "-translate-x-8 opacity-0"}`}
          >
            <h3 className="text-3xl sm:text-4xl font-bold text-foreground">Featured Work</h3>
          </div>

          <div className="grid gap-8">
            {projects.map((project, index) => (
              <Card
                key={project.title}
                className={`border-border bg-card overflow-hidden group hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/20 relative hover:scale-[1.02] ${isVisible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"}`}
                style={{ transitionDelay: `${200 + index * 150}ms` }}
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{
                  background: "radial-gradient(circle at 30% 30%, rgba(59, 130, 246, 0.1), transparent 50%)"
                }} />
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="relative h-64 md:h-full overflow-hidden rounded-lg">
                    <Image
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-125 transition-transform duration-1000 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute inset-0 border-2 border-primary/0 group-hover:border-primary/30 transition-colors duration-500 rounded-lg" />
                  </div>
                  <div className="p-6 flex flex-col justify-between">
                    <div className="space-y-4">
                      <CardHeader className="p-0">
                        <CardTitle className="text-foreground group-hover:text-primary transition-colors duration-300">
                          {project.title}
                        </CardTitle>
                        <CardDescription className="text-muted-foreground leading-relaxed">
                          {project.description}
                        </CardDescription>
                      </CardHeader>
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag, tagIndex) => (
                          <Badge
                            key={tag}
                            variant="secondary"
                            className="hover:bg-primary/20 transition-all duration-300 hover:scale-105"
                            style={{ transitionDelay: `${tagIndex * 50}ms` }}
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="flex gap-3 mt-6">
                      <Button
                        size="sm"
                        variant="outline"
                        asChild
                        className="hover:scale-105 transition-all duration-300 hover:border-primary bg-transparent"
                      >
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-4 w-4 mr-2" />
                          Live Demo
                        </a>
                      </Button>
                      {project.githubUrl ? (
                        <Button
                          size="sm"
                          variant="ghost"
                          asChild
                          className="hover:scale-105 transition-all duration-300"
                        >
                          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                            <Github className="h-4 w-4 mr-2" />
                            Code
                          </a>
                        </Button>
                      ) : null}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
