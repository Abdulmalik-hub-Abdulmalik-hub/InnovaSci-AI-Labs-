import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { FlaskConical, Globe, GraduationCap, Award, Monitor, Brain, ArrowLeft, Check, ExternalLink } from "lucide-react";
import { Metadata } from "next";

// Static product data - in production this would come from Supabase
const products: Record<string, {
  name: string;
  slug: string;
  icon: any;
  shortDescription: string;
  fullDescription: string;
  category: string;
  status: string;
  features: string[];
  useCases?: string[];
  gettingStarted?: string[];
}> = {
  "innovachem-labsuite": {
    name: "InnovaChem LabSuite",
    slug: "innovachem-labsuite",
    icon: FlaskConical,
    shortDescription: "Open-source virtual chemistry platform for researchers and educators.",
    fullDescription: `## InnovaChem LabSuite

InnovaChem LabSuite is a pioneering open-source virtual chemistry platform designed to democratize chemical research and education. Our platform enables researchers, students, and educators to conduct complex chemical simulations, molecular modeling, and reaction analysis in a fully virtual environment.

### Key Features

Our platform offers a comprehensive suite of tools that transform how chemistry is taught and researched. From molecular visualization to reaction pathway analysis, every feature is designed with scientific accuracy at its core.

### Why Choose LabSuite?

- **Cost Effective**: Eliminate expensive laboratory equipment costs
- **Safe Environment**: Conduct dangerous reactions virtually without risk
- **Accessible Anywhere**: Browser-based, works on any device
- **Community Driven**: Open source with active community contributions`,
    category: "Research Platform",
    status: "published",
    features: [
      "Molecular Modeling Engine",
      "Reaction Simulation",
      "Virtual Lab Bench",
      "Collaboration Tools",
      "Open Source",
      "3D Visualization",
      "Quantum Calculations",
      "Export Capabilities",
    ],
    useCases: [
      "Academic research institutions",
      "Pharmaceutical companies",
      "Chemical engineering firms",
      "Educational institutions",
      "Individual researchers",
    ],
    gettingStarted: [
      "Create a free account",
      "Access the virtual lab",
      "Start your first experiment",
      "Join the community",
    ],
  },
  "innovasci-virtual-labs": {
    name: "InnovaSci Virtual Labs",
    slug: "innovasci-virtual-labs",
    icon: Globe,
    shortDescription: "High-fidelity VR-supported virtual labs covering STEAM, Engineering, Health Sciences, and more.",
    fullDescription: `## InnovaSci Virtual Labs

InnovaSci Virtual Labs is a comprehensive high-fidelity virtual reality laboratory platform that transforms how we approach scientific education and research. Our platform supports a wide range of disciplines.

### Immersive Experience

Experience science like never before with our VR-integrated platform. Walk through molecular structures, manipulate equipment, and conduct experiments in a fully immersive 3D environment.

### Multi-Discipline Support

From physics to biology, chemistry to engineering, our virtual labs cover the full spectrum of scientific disciplines needed for modern education.`,
    category: "VR Platform",
    status: "published",
    features: [
      "VR Integration",
      "Multi-Discipline Coverage",
      "Real-time Collaboration",
      "Assessment Tools",
      "Scalable Architecture",
      "Haptic Feedback",
      "Progress Tracking",
      "Custom Scenarios",
    ],
    useCases: [
      "STEAM Education",
      "Engineering Training",
      "Medical Sciences",
      "Agricultural Research",
      "Corporate Training",
    ],
    gettingStarted: [
      "Request a demo",
      "Set up your institution",
      "Train your educators",
      "Launch virtual classes",
    ],
  },
  "innovasci-open-university": {
    name: "InnovaSci Open University",
    slug: "innovasci-open-university",
    icon: GraduationCap,
    shortDescription: "Decentralized distance-learning institutional portal for global education access.",
    fullDescription: `## InnovaSci Open University

InnovaSci Open University is a decentralized distance-learning institutional portal designed to provide accessible, high-quality education to learners worldwide.

### Breaking Barriers

Our platform leverages cutting-edge AI and blockchain technology to create a truly decentralized educational experience. Credentials are verified on-chain, ensuring authenticity and portability.

### Flexible Learning Paths

Whether you're pursuing a certificate, associate degree, or full bachelor's program, our adaptive learning system adjusts to your pace and style.`,
    category: "Education Platform",
    status: "published",
    features: [
      "Decentralized Architecture",
      "AI-Powered Personalization",
      "Global Campus",
      "Flexible Programs",
      "Industry Partnerships",
      "Blockchain Credentials",
      "Peer Networks",
      "Career Services",
    ],
    useCases: [
      "Remote Learning",
      "Degree Programs",
      "Professional Development",
      "Corporate Upskilling",
      "Lifelong Learning",
    ],
    gettingStarted: [
      "Browse programs",
      "Apply online",
      "Complete onboarding",
      "Start learning",
    ],
  },
  "innovasci-open-academy": {
    name: "InnovaSci Open Academy",
    slug: "innovasci-open-academy",
    icon: Award,
    shortDescription: "Skill-accelerator platform providing certified courses for career advancement.",
    fullDescription: `## InnovaSci Open Academy

InnovaSci Open Academy is a skill-accelerator platform designed to help professionals rapidly acquire new competencies and earn industry-recognized certifications.

### Rapid Skill Development

Our intensive courses are designed for busy professionals who want to upskill quickly. With hands-on projects and expert instruction, you'll be job-ready in weeks, not years.

### Industry-Recognized Certifications

Earn credentials that matter. Our certifications are recognized by leading employers and professional bodies across industries.`,
    category: "Learning Platform",
    status: "published",
    features: [
      "Rapid Learning Paths",
      "Industry Certifications",
      "Hands-on Projects",
      "Expert Instructors",
      "Career Services",
      "Project Portfolios",
      "Mentorship",
      "Job Board Access",
    ],
    useCases: [
      "Tech Career Transitions",
      "Leadership Development",
      "Technical Upskilling",
      "Compliance Training",
      "Executive Education",
    ],
    gettingStarted: [
      "Take the skills assessment",
      "Choose your learning path",
      "Complete coursework",
      "Earn your certification",
    ],
  },
  "innovasci-smart-cbt": {
    name: "InnovaSci Smart CBT",
    slug: "innovasci-smart-cbt",
    icon: Monitor,
    shortDescription: "Scalable subscription-based computer-based testing platform for assessments.",
    fullDescription: `## InnovaSci Smart CBT

InnovaSci Smart CBT is a scalable, subscription-based computer-based testing platform designed for educational institutions, certification bodies, and corporate training programs.

### Intelligent Testing

Our AI-powered testing system adapts to each candidate's performance, selecting questions that accurately measure their true abilities while preventing test fatigue.

### Enterprise-Grade Security

From secure browsers to proctoring options, we provide the security features needed for high-stakes assessments.`,
    category: "Assessment Platform",
    status: "published",
    features: [
      "Secure Testing Environment",
      "Adaptive Testing",
      "Comprehensive Analytics",
      "Multi-Language Support",
      "API Integration",
      "Proctoring Options",
      "Question Banks",
      "Custom Branding",
    ],
    useCases: [
      "Educational Institutions",
      "Certification Bodies",
      "Corporate Training",
      "Government Agencies",
      "Professional Licensing",
    ],
    gettingStarted: [
      "Contact sales",
      "Customize your assessment",
      "Set up proctoring",
      "Launch your first exam",
    ],
  },
  "innovasci-research-assistant": {
    name: "InnovaAI Research Assistant",
    slug: "innovasci-research-assistant",
    icon: Brain,
    shortDescription: "AI-powered research assistant for scientific literature review and hypothesis generation.",
    fullDescription: `## InnovaAI Research Assistant

InnovaAI Research Assistant is an advanced AI-powered tool designed to accelerate scientific research by automating literature review, identifying research trends, and assisting in hypothesis generation.

### Coming Soon

This powerful tool is currently in development. Join our waitlist to be among the first to access it when we launch.

### What to Expect

- Automated literature synthesis
- AI-assisted hypothesis generation
- Trend analysis across research domains
- Collaboration and citation tools`,
    category: "AI Tool",
    status: "Coming Soon",
    features: [
      "Smart Literature Search",
      "Automated Summarization",
      "Trend Analysis",
      "Hypothesis Generation",
      "Collaboration Features",
    ],
  },
};

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = products[slug];
  
  if (!product) {
    return { title: "Product Not Found" };
  }
  
  return {
    title: `${product.name} | InnovaSci AI Labs`,
    description: product.shortDescription,
  };
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = products[slug];
  
  if (!product) {
    notFound();
  }
  
  const IconComponent = product.icon;

  return (
    <div>
      {/* Hero Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 surface-gradient" />
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
        </div>

        <div className="container-wide relative z-10">
          <Link href="/products" className="inline-flex items-center text-muted-foreground hover:text-foreground mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Products
          </Link>
          
          <div className="flex flex-col lg:flex-row gap-12 items-start">
            <div className="lg:w-2/3">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-2xl gradient-bg flex items-center justify-center shadow-glow">
                  <IconComponent className="w-8 h-8 text-white" />
                </div>
                <Badge variant={product.status === "published" ? "success" : "warning"}>
                  {product.status}
                </Badge>
              </div>
              
              <h1 className="text-4xl md:text-5xl font-bold mb-6">{product.name}</h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                {product.shortDescription}
              </p>
            </div>
            
            <div className="lg:w-1/3">
              <Card className="bg-card border-border">
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-4">Get Started</h3>
                  {product.gettingStarted && (
                    <ul className="space-y-3 mb-6">
                      {product.gettingStarted.map((step, index) => (
                        <li key={index} className="flex items-start gap-3 text-sm">
                          <span className="w-6 h-6 rounded-full gradient-bg flex items-center justify-center text-xs text-white font-medium flex-shrink-0">
                            {index + 1}
                          </span>
                          <span className="text-muted-foreground">{step}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  <Button className="w-full group">
                    Request Demo
                    <ExternalLink className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-background-secondary">
        <div className="container-wide">
          <h2 className="text-3xl font-bold mb-12">Key Features</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {product.features.map((feature) => (
              <div key={feature} className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-success/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check className="w-4 h-4 text-success" />
                </div>
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Description Section */}
      <section className="py-16">
        <div className="container-wide">
          <div className="max-w-3xl">
            <div className="prose prose-invert">
              <div dangerouslySetInnerHTML={{ __html: product.fullDescription.replace(/\n/g, '<br/>').replace(/##\s(.+)/g, '<h2>$1</h2>').replace(/###\s(.+)/g, '<h3>$1</h3>').replace(/-\s(.+)/g, '<li>$1</li>') }} />
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      {product.useCases && (
        <section className="py-16 bg-background-secondary">
          <div className="container-wide">
            <h2 className="text-3xl font-bold mb-12">Use Cases</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {product.useCases.map((useCase) => (
                <Card key={useCase} className="bg-card border-border">
                  <CardContent className="p-6">
                    <p className="font-medium">{useCase}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 surface-gradient" />
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl" />
        </div>

        <div className="container-wide relative z-10">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">
              Ready to get started with {product.name}?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Contact our team to learn more about how {product.name} can transform your research or education workflow.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg">
                  Contact Sales
                </Button>
              </Link>
              <Link href="/products">
                <Button size="lg" variant="outline">
                  Explore Other Products
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
