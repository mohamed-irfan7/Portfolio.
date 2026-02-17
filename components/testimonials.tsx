"use client"

import { useEffect, useRef, useState } from "react"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "CEO, TechStart Inc",
    image: "/professional-woman-ceo.png",
    content:
      "Working with this freelancer was an absolute pleasure. They delivered our project ahead of schedule and exceeded all expectations. The attention to detail and communication throughout was exceptional.",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "Product Manager, InnovateCo",
    image: "/professional-product-manager.png",
    content:
      "Outstanding work! The quality of code and design was top-notch. They understood our vision perfectly and brought it to life with creativity and technical excellence.",
    rating: 5,
  },
  {
    name: "Emily Rodriguez",
    role: "Founder, Creative Studio",
    image: "/professional-woman-founder.png",
    content:
      "I've worked with many freelancers, but this experience was truly exceptional. Professional, responsive, and incredibly talented. Our website looks amazing and performs flawlessly.",
    rating: 5,
  },
  {
    name: "David Thompson",
    role: "Marketing Director, GrowthLabs",
    image: "/professional-marketing-director.png",
    content:
      "The level of expertise and dedication shown throughout our project was remarkable. They took the time to understand our business needs and delivered a solution that perfectly aligned with our goals.",
    rating: 5,
  },
  {
    name: "Lisa Park",
    role: "CTO, DataFlow Systems",
    image: "/professional-woman-cto.png",
    content:
      "Exceptional technical skills combined with great communication. The project was delivered on time, within budget, and with quality that surpassed our expectations. Highly recommend!",
    rating: 5,
  },
  {
    name: "James Wilson",
    role: "Owner, Wilson Consulting",
    image: "/professional-businessman.png",
    content:
      "A true professional who goes above and beyond. They not only built what we asked for but also provided valuable insights that improved our final product significantly.",
    rating: 5,
  },
]

export function Testimonials() {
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
    <section id="testimonials" ref={sectionRef} className="py-20 px-4 md:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Client Testimonials</h2>
          <p className="text-muted-foreground text-lg mb-12 max-w-2xl text-pretty">
            Don't just take my word for it. Here's what clients have to say about working together.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`transition-all duration-1000 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="bg-card border border-border rounded-lg p-6 h-full flex flex-col hover:border-accent transition-all duration-300 hover:shadow-lg hover:shadow-accent/10 hover:-translate-y-1 group">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-accent text-accent transition-transform duration-300 group-hover:scale-110"
                      style={{ transitionDelay: `${i * 50}ms` }}
                    />
                  ))}
                </div>

                <p className="text-foreground mb-6 flex-grow text-pretty leading-relaxed">"{testimonial.content}"</p>

                <div className="flex items-center gap-4">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden bg-muted flex-shrink-0">
                    <img
                      src={testimonial.image || "/placeholder.svg"}
                      alt={testimonial.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
