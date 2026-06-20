import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { FlaskConical, Globe, GraduationCap, Award, Monitor, Brain, ArrowRight, Search } from "lucide-react";

// Static product data - in production this would come from Supabase
const products = [
  {
    name: "InnovaChem LabSuite",
    slug: "innovachem-labsuite",
    icon: FlaskConical,
    shortDescription: "Open-source virtual chemistry platform for researchers and educators.",
    fullDescription: "InnovaChem LabSuite is a pioneering open-source virtual chemistry platform designed to democratize chemical research and education. Our platform enables researchers, students, and educators to conduct complex chemical simulations, molecular modeling, and reaction analysis in a fully virtual environment.",
    category: "Research Platform",
    status: "published",
    features: [
      "Molecular Modeling Engine",
      "Reaction Simulation",
      "Virtual Lab Bench",
      "Collaboration Tools",
      "Open Source",
    ],
  },
  {
    name: "InnovaSci Virtual Labs",
    slug: "innovasci-virtual-labs",
    icon: Globe,
    shortDescription: "High-fidelity VR-supported virtual labs covering STEAM, Engineering, Health Sciences, and more.",
    fullDescription: "InnovaSci Virtual Labs is a comprehensive high-fidelity virtual reality laboratory platform that transforms how we approach scientific education and research. Our platform supports a wide range of disciplines including STEAM, Engineering, Health/Medical Sciences, Agriculture, and Corporate Training.",
    category: "VR Platform",
    status: "published",
    features: [
      "VR Integration",
      "Multi-Discipline Coverage",
      "Real-time Collaboration",
      "Assessment Tools",
      "Scalable Architecture",
    ],
  },
  {
    name: "InnovaSci Open University",
    slug: "innovasci-open-university",
    icon: GraduationCap,
    shortDescription: "Decentralized distance-learning institutional portal for global education access.",
    fullDescription: "InnovaSci Open University is a decentralized distance-learning institutional portal designed to provide accessible, high-quality education to learners worldwide. Our platform breaks down barriers to education by leveraging cutting-edge AI and cloud technologies.",
    category: "Education Platform",
    status: "published",
    features: [
      "Decentralized Architecture",
      "AI-Powered Personalization",
      "Global Campus",
      "Flexible Programs",
      "Industry Partnerships",
    ],
  },
  {
    name: "InnovaSci Open Academy",
    slug: "innovasci-open-academy",
    icon: Award,
    shortDescription: "Skill-accelerator platform providing certified courses for career advancement.",
    fullDescription: "InnovaSci Open Academy is a skill-accelerator platform designed to help professionals rapidly acquire new competencies and earn industry-recognized certifications. Our comprehensive curriculum covers emerging technologies, scientific methodologies, and professional skills.",
    category: "Learning Platform",
    status: "published",
    features: [
      "Rapid Learning Paths",
      "Industry Certifications",
      "Hands-on Projects",
      "Expert Instructors",
      "Career Services",
    ],
  },
  {
    name: "InnovaSci Smart CBT",
    slug: "innovasci-smart-cbt",
    icon: Monitor,
    shortDescription: "Scalable subscription-based computer-based testing platform for assessments.",
    fullDescription: "InnovaSci Smart CBT is a scalable, subscription-based computer-based testing platform designed for educational institutions, certification bodies, and corporate training programs. Our platform combines security, accessibility, and advanced analytics to deliver exceptional assessment experiences.",
    category: "Assessment Platform",
    status: "published",
    features: [
      "Secure Testing Environment",
      "Adaptive Testing",
      "Comprehensive Analytics",
      "Multi-Language Support",
      "API Integration",
    ],
  },
  {
    name: "InnovaAI Research Assistant",
    slug: "innovasci-research-assistant",
    icon: Brain,
    shortDescription: "AI-powered research assistant for scientific literature review and hypothesis generation.",
    fullDescription: "InnovaAI Research Assistant is an advanced AI-powered tool designed to accelerate scientific research by automating literature review, identifying research trends, and assisting in hypothesis generation.",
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
];

const categories = ["All", "Research Platform", "VR Platform", "Education Platform", "Learning Platform", "Assessment Platform", "AI Tool"];

export default function ProductsPage() {
  const publishedProducts = products.filter(p => p.status === "published");

  return (
    <div>
      {/* Hero Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 surface-gradient" />
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
          <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-accent/20 rounded-full blur-3xl" />
        </div>

        <div className="container-wide relative z-10">
          <div className="max-w-3xl">
            <Badge variant="outline" className="mb-6">Our Products</Badge>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Research & Education
              <span className="gradient-text"> Tools</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Explore our suite of AI-powered tools designed to accelerate scientific discovery and transform education.
            </p>
          </div>
        </div>
      </section>

      {/* Search & Filter */}
      <section className="py-8 border-b border-border">
        <div className="container-wide">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search products..."
                className="w-full h-11 pl-10 pr-4 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    category === "All"
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16">
        <div className="container-wide">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {publishedProducts.map((product) => (
              <Link key={product.slug} href={`/products/${product.slug}`}>
                <Card className="card-hover h-full bg-card border-border group overflow-hidden">
                  <div className="h-2 gradient-bg" />
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <product.icon className="w-7 h-7 text-primary" />
                      </div>
                      <Badge variant="secondary">{product.category}</Badge>
                    </div>
                    <h2 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                      {product.name}
                    </h2>
                    <p className="text-muted-foreground mb-6 line-clamp-3">
                      {product.shortDescription}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {product.features.slice(0, 3).map((feature) => (
                        <span
                          key={feature}
                          className="px-2 py-1 rounded-md bg-secondary text-xs text-muted-foreground"
                        >
                          {feature}
                        </span>
                      ))}
                      {product.features.length > 3 && (
                        <span className="px-2 py-1 rounded-md bg-secondary text-xs text-muted-foreground">
                          +{product.features.length - 3} more
                        </span>
                      )}
                    </div>
                    <div className="flex items-center text-primary font-medium text-sm group-hover:gap-2 transition-all">
                      Learn more
                      <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Coming Soon Section */}
      <section className="py-16 bg-background-secondary">
        <div className="container-wide">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Coming Soon</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We&apos;re constantly innovating. Here&apos;s what&apos;s next on our roadmap.
            </p>
          </div>
          <div className="max-w-2xl mx-auto">
            {products.filter(p => p.status === "Coming Soon").map((product) => (
              <Card key={product.slug} className="bg-card border-border opacity-75">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center">
                      <product.icon className="w-6 h-6 text-muted-foreground" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold">{product.name}</h3>
                      <p className="text-sm text-muted-foreground">{product.shortDescription}</p>
                    </div>
                    <Badge variant="warning">Coming Soon</Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
