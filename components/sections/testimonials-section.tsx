import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    name: "Dr. Sarah Chen",
    title: "Research Director, Stanford University",
    company: "Stanford University",
    content: "InnovaSci has transformed how our team conducts research. The AI-powered tools have cut our literature review time by 60% while improving accuracy.",
    stars: 5,
    image: "SC",
  },
  {
    name: "Prof. James Wilson",
    title: "Chemistry Department Head, MIT",
    company: "MIT",
    content: "The virtual chemistry lab is phenomenal. Our students can now safely conduct complex experiments that would be impossible in a traditional setting.",
    stars: 5,
    image: "JW",
  },
  {
    name: "Dr. Maria Rodriguez",
    title: "Dean of Education, Cambridge",
    company: "University of Cambridge",
    content: "Deploying InnovaSci Open Academy across our institution has democratized access to quality education for students worldwide.",
    stars: 5,
    image: "MR",
  },
  {
    name: "Prof. Ahmed Hassan",
    title: "AI Research Lead, Oxford",
    company: "Oxford University",
    content: "The integration of AI with scientific research is exactly what the field needs. InnovaSci is leading the charge toward discovery acceleration.",
    stars: 5,
    image: "AH",
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="container-wide">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            Trusted by Leading Institutions
          </h2>
          <p className="text-xl text-foreground-secondary max-w-3xl mx-auto">
            Join thousands of researchers and educators using InnovaSci to accelerate discovery and transform education.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="group relative overflow-hidden hover:shadow-lg transition-all duration-300 hover:border-primary/50 bg-background-secondary/50 border-border/50"
            >
              <CardContent className="p-8">
                {/* Quote icon */}
                <Quote className="w-8 h-8 text-primary/30 mb-4" />

                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array(testimonial.stars)
                    .fill(0)
                    .map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                </div>

                {/* Content */}
                <p className="text-lg text-foreground-secondary mb-6 leading-relaxed">
                  &quot;{testimonial.content}&quot;
                </p>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-sm">
                    {testimonial.image}
                  </div>
                  <div>
                    <div className="font-bold text-foreground">{testimonial.name}</div>
                    <div className="text-sm text-foreground-secondary">
                      {testimonial.title}
                    </div>
                  </div>
                </div>

                {/* Company badge */}
                <div className="mt-6 pt-6 border-t border-border/50">
                  <div className="text-xs text-foreground-secondary font-medium">
                    {testimonial.company}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
