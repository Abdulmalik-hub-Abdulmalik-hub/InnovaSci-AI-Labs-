import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Briefcase, Clock, ChevronRight, Heart, Zap, Users, Globe } from "lucide-react";

// Static careers data - in production this would come from Supabase
const careers = [
  {
    id: "1",
    title: "Senior AI Research Scientist",
    department: "Research",
    location: "Remote / San Francisco, CA",
    type: "Full-time",
    description: "We are looking for a Senior AI Research Scientist to join our research team. You will work on cutting-edge AI projects that advance scientific discovery.",
    requirements: [
      "PhD in Machine Learning, Computer Science, or related field",
      "Experience in scientific AI applications",
      "Strong publication record",
      "Excellent communication skills",
    ],
  },
  {
    id: "2",
    title: "Full Stack Developer",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
    description: "Join our engineering team to build the next generation of scientific platforms. We need developers with experience in React, Node.js, and cloud technologies.",
    requirements: [
      "3+ years of full-stack development experience",
      "Proficiency in React and Node.js",
      "Experience with cloud platforms (AWS, GCP)",
      "Strong problem-solving skills",
    ],
  },
  {
    id: "3",
    title: "Product Designer",
    department: "Design",
    location: "San Francisco, CA / Remote",
    type: "Full-time",
    description: "We are seeking a Product Designer who can create intuitive and beautiful user experiences for our scientific platforms.",
    requirements: [
      "Strong portfolio demonstrating SaaS product design",
      "Experience with Figma or similar tools",
      "Understanding of scientific/educational contexts",
      "Ability to work collaboratively with engineers",
    ],
  },
  {
    id: "4",
    title: "Technical Writer",
    department: "Content",
    location: "Remote",
    type: "Contract",
    description: "Help us document our platforms and create educational content. We need writers with technical backgrounds who can explain complex scientific concepts clearly.",
    requirements: [
      "Technical writing experience",
      "Background in science or technology",
      "Excellent written communication",
      "Ability to meet deadlines",
    ],
  },
  {
    id: "5",
    title: "DevOps Engineer",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
    description: "Manage our cloud infrastructure and CI/CD pipelines. Experience with AWS, Kubernetes, and Terraform is required.",
    requirements: [
      "3+ years of DevOps experience",
      "Experience with Kubernetes and Docker",
      "Infrastructure as Code expertise",
      "Monitoring and observability skills",
    ],
  },
  {
    id: "6",
    title: "HR Coordinator",
    department: "HR",
    location: "San Francisco, CA",
    type: "Full-time",
    description: "Support our growing team with recruiting, onboarding, and employee relations. This is a great opportunity for someone early in their HR career.",
    requirements: [
      "HR experience or related degree",
      "Strong organizational skills",
      "Excellent interpersonal abilities",
      "Experience with HRIS systems",
    ],
  },
];

const benefits = [
  {
    icon: Zap,
    title: "Cutting-Edge Work",
    description: "Work on AI and scientific tools that are shaping the future of research and education.",
  },
  {
    icon: Heart,
    title: "Comprehensive Benefits",
    description: "Health, dental, vision, 401k matching, and flexible spending accounts.",
  },
  {
    icon: Users,
    title: "Collaborative Culture",
    description: "Join a team of passionate researchers and engineers who love what they do.",
  },
  {
    icon: Globe,
    title: "Remote-First",
    description: "Work from anywhere in the world with our remote-first culture and flexible hours.",
  },
];

export default function CareersPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-dark" />
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
          <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-accent/20 rounded-full blur-3xl" />
        </div>

        <div className="container-wide relative z-10">
          <div className="max-w-3xl">
            <Badge variant="outline" className="mb-6">Careers</Badge>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Build the Future of
              <span className="gradient-text"> Science</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Join our team of researchers, engineers, and innovators who are passionate about advancing scientific discovery through technology.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-background-secondary border-y border-border">
        <div className="container-wide">
          <h2 className="text-3xl font-bold mb-12 text-center">Why Work With Us</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit) => (
              <Card key={benefit.title} className="bg-card border-border">
                <CardContent className="p-6 text-center">
                  <div className="w-14 h-14 rounded-xl gradient-bg flex items-center justify-center mx-auto mb-4 shadow-glow">
                    <benefit.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="font-semibold mb-2">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-24">
        <div className="container-wide">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Open Positions</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We are always looking for talented individuals to join our team. Check out our current openings below.
            </p>
          </div>

          <div className="space-y-6 max-w-4xl mx-auto">
            {careers.map((job) => (
              <Card key={job.id} className="bg-card border-border hover:border-primary/50 transition-colors">
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        <Badge variant="secondary">{job.department}</Badge>
                        <Badge variant={job.type === "Full-time" ? "success" : "warning"}>
                          {job.type}
                        </Badge>
                      </div>
                      <h3 className="text-xl font-semibold mb-2">{job.title}</h3>
                      <p className="text-muted-foreground mb-4">{job.description}</p>
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {job.location}
                        </div>
                      </div>
                      <div className="mt-4">
                        <h4 className="text-sm font-medium mb-2">Requirements:</h4>
                        <ul className="grid md:grid-cols-2 gap-2">
                          {job.requirements.map((req, index) => (
                            <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                              <span className="text-primary">•</span>
                              {req}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <Button className="shrink-0 group">
                      Apply Now
                      <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-background-secondary">
        <div className="container-wide">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">
              Don&apos;t See a Perfect Fit?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              We are always looking for exceptional talent. Send us your resume and tell us how you would contribute to our mission.
            </p>
            <a href="/contact">
              <Button size="lg">
                Get in Touch
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}