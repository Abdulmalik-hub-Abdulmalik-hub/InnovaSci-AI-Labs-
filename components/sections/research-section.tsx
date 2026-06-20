import { Calendar, ExternalLink, BookOpen, Zap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

const publications = [
  {
    title: "AI-Accelerated Scientific Discovery: A Framework for Research Integration",
    authors: "Smith, J., et al.",
    journal: "Nature Machine Intelligence",
    date: "2024",
    category: "AI Research",
    impact: "High",
    link: "#",
  },
  {
    title: "Virtual Laboratories in STEM Education: Effectiveness and Scalability",
    authors: "Johnson, M., Williams, K.",
    journal: "Journal of Educational Technology",
    date: "2024",
    category: "Education",
    impact: "High",
    link: "#",
  },
  {
    title: "Decentralized Learning Platforms: Architecture and Implementation",
    authors: "Chen, L., Brown, R.",
    journal: "IEEE Transactions on Education",
    date: "2023",
    category: "Technology",
    impact: "Medium",
    link: "#",
  },
  {
    title: "Open Science Infrastructure: Building Collaborative Research Networks",
    authors: "Davis, A., Wilson, S.",
    journal: "Science & Society Review",
    date: "2023",
    category: "Open Science",
    impact: "High",
    link: "#",
  },
  {
    title: "Machine Learning for Research Hypothesis Generation",
    authors: "Martinez, P., Thompson, D.",
    journal: "Artificial Intelligence Review",
    date: "2023",
    category: "AI Research",
    impact: "Medium",
    link: "#",
  },
  {
    title: "Computer-Based Assessment: Modern Approaches and Adaptive Testing",
    authors: "Taylor, B., Anderson, E.",
    journal: "Assessment Review Quarterly",
    date: "2022",
    category: "Assessment",
    impact: "Medium",
    link: "#",
  },
];

const categories = ["All", "AI Research", "Education", "Technology", "Open Science", "Assessment"];

export function ResearchSection() {
  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="container-wide">
        {/* Header */}
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            Research & Publications
          </h2>
          <p className="text-xl text-foreground-secondary max-w-3xl">
            Peer-reviewed research and publications from our team of researchers and collaborators advancing scientific innovation.
          </p>
        </div>

        {/* Category Filter */}
        <div className="mb-12 flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                category === "All"
                  ? "bg-primary text-white"
                  : "bg-secondary text-foreground hover:bg-primary/10"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Publications Grid */}
        <div className="space-y-4 md:space-y-6">
          {publications.map((pub, index) => (
            <Link key={index} href={pub.link}>
              <Card className="group cursor-pointer hover:shadow-lg transition-all duration-300 hover:border-primary/50 bg-background-secondary/50 border-border/50">
                <CardContent className="p-6 md:p-8">
                  <div className="flex flex-col md:flex-row md:items-start gap-6">
                    {/* Icon */}
                    <div className="flex-shrink-0">
                      <div className="p-3 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 group-hover:from-primary/20 group-hover:to-accent/20 transition-colors">
                        <BookOpen className="w-6 h-6 text-primary" />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-grow">
                      <div className="mb-3 flex flex-wrap gap-2">
                        <Badge variant="secondary" className="text-xs">
                          {pub.category}
                        </Badge>
                        <Badge
                          variant={pub.impact === "High" ? "default" : "outline"}
                          className="text-xs"
                        >
                          {pub.impact} Impact
                        </Badge>
                      </div>

                      <h3 className="text-lg md:text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                        {pub.title}
                      </h3>

                      <p className="text-sm text-foreground-secondary mb-4">
                        {pub.authors}
                      </p>

                      <div className="flex flex-wrap gap-4 text-sm text-foreground-secondary">
                        <div className="flex items-center gap-2">
                          <BookOpen className="w-4 h-4" />
                          {pub.journal}
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          {pub.date}
                        </div>
                      </div>
                    </div>

                    {/* Link Icon */}
                    <div className="flex-shrink-0">
                      <ExternalLink className="w-5 h-5 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
