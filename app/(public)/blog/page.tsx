import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, ArrowRight } from "lucide-react";

// Static blog data - in production this would come from Supabase
const blogPosts = [
  {
    slug: "future-ai-scientific-research",
    title: "The Future of AI in Scientific Research",
    excerpt: "Artificial intelligence is revolutionizing how we conduct scientific research. At InnovaSci, we are at the forefront of this transformation.",
    content: "",
    author: "Dr. Amanda Foster",
    authorRole: "Director of Research",
    publishedAt: "2024-06-15",
    category: "AI & Research",
    readTime: "8 min read",
  },
  {
    slug: "revolutionizing-education-virtual-labs",
    title: "Revolutionizing Education Through Virtual Labs",
    excerpt: "Traditional laboratory education faces many challenges: expensive equipment, safety concerns, and limited access. Virtual labs are transforming this landscape.",
    content: "",
    author: "Dr. Robert Kim",
    authorRole: "Senior Research Scientist",
    publishedAt: "2024-06-10",
    category: "Education Technology",
    readTime: "6 min read",
  },
  {
    slug: "innovachem-one-year-open-source",
    title: "InnovaChem LabSuite: One Year of Open Source Innovation",
    excerpt: "One year ago, we released InnovaChem LabSuite as an open-source project. Today, we celebrate the incredible community that has grown around this platform.",
    content: "",
    author: "Dr. Amanda Foster",
    authorRole: "Director of Research",
    publishedAt: "2024-06-05",
    category: "Open Source",
    readTime: "5 min read",
  },
];

export default function BlogPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-dark" />
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/20 rounded-full blur-3xl" />
        </div>

        <div className="container-wide relative z-10">
          <div className="max-w-3xl">
            <Badge variant="outline" className="mb-6">Blog</Badge>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Insights &
              <span className="gradient-text"> Discoveries</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Stay updated with the latest developments in AI-powered scientific research, education technology, and innovation.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-12">
        <div className="container-wide">
          <Link href={`/blog/${blogPosts[0].slug}`}>
            <Card className="bg-card border-border overflow-hidden card-hover group">
              <div className="grid md:grid-cols-2">
                <div className="aspect-video md:aspect-auto bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                  <div className="text-6xl font-bold gradient-text opacity-50">01</div>
                </div>
                <CardContent className="p-8 flex flex-col justify-center">
                  <Badge variant="secondary" className="w-fit mb-4">{blogPosts[0].category}</Badge>
                  <h2 className="text-3xl font-bold mb-4 group-hover:text-primary transition-colors">
                    {blogPosts[0].title}
                  </h2>
                  <p className="text-muted-foreground mb-6 line-clamp-3">
                    {blogPosts[0].excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full gradient-bg flex items-center justify-center text-white font-medium">
                        {blogPosts[0].author.split(" ").map((n) => n[0]).join("")}
                      </div>
                      <div>
                        <p className="font-medium text-sm">{blogPosts[0].author}</p>
                        <p className="text-xs text-muted-foreground">{blogPosts[0].authorRole}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {new Date(blogPosts[0].publishedAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                      <span>{blogPosts[0].readTime}</span>
                    </div>
                  </div>
                </CardContent>
              </div>
            </Card>
          </Link>
        </div>
      </section>

      {/* All Posts */}
      <section className="py-12 bg-background-secondary">
        <div className="container-wide">
          <h2 className="text-2xl font-bold mb-8">All Articles</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.slice(1).map((post, index) => (
              <Link key={post.slug} href={`/blog/${post.slug}`}>
                <Card className="bg-card border-border h-full overflow-hidden group card-hover">
                  <div className="h-40 bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                    <div className="text-4xl font-bold gradient-text opacity-50">0{index + 2}</div>
                  </div>
                  <CardContent className="p-6">
                    <Badge variant="secondary" className="mb-3">{post.category}</Badge>
                    <h3 className="text-lg font-semibold mb-3 group-hover:text-primary transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">{post.author}</span>
                      <span className="flex items-center gap-1 text-primary">
                        Read more
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-24">
        <div className="container-wide">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
            <p className="text-muted-foreground mb-8">
              Subscribe to our newsletter to receive the latest insights, research, and product updates.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 h-12 px-4 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button
                type="submit"
                className="h-12 px-6 rounded-lg gradient-bg text-white font-medium shadow-glow hover:shadow-glow-lg transition-all"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}