import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, Clock, ArrowLeft, Share2, Globe } from "lucide-react";
import { Metadata } from "next";

// Static blog data - in production this would come from Supabase
const blogPosts: Record<string, {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  authorRole: string;
  publishedAt: string;
  category: string;
  readTime: string;
}> = {
  "future-ai-scientific-research": {
    slug: "future-ai-scientific-research",
    title: "The Future of AI in Scientific Research",
    excerpt: "Artificial intelligence is revolutionizing how we conduct scientific research. At InnovaSci, we are at the forefront of this transformation.",
    content: `## The Future of AI in Scientific Research

Artificial intelligence is revolutionizing how we conduct scientific research. At InnovaSci, we are at the forefront of this transformation, developing tools that help researchers work faster and more efficiently than ever before.

### Key Trends

**1. Automated Literature Review**: AI can now scan and summarize thousands of research papers in minutes. This dramatically reduces the time researchers spend on literature review, allowing them to focus on hypothesis generation and experimental design.

**2. Predictive Modeling**: Machine learning models can predict experimental outcomes with remarkable accuracy. From drug interactions to protein folding, AI is helping researchers narrow down promising avenues for investigation.

**3. Virtual Laboratories**: VR and AI combine to create immersive research environments. Researchers can conduct virtual experiments, test hypotheses in simulated environments, and collaborate with colleagues worldwide in shared virtual spaces.

**4. Collaborative Research**: AI platforms enable seamless global collaboration. Researchers can share data, models, and findings in real-time, accelerating the pace of discovery.

### Our Vision

We believe that AI should augment human creativity and expertise, not replace it. Our tools are designed to handle repetitive tasks while freeing researchers to focus on innovation and discovery.

At InnovaSci, we are building the next generation of research tools:

- **InnovaChem LabSuite**: Virtual chemistry experiments for researchers and students
- **InnovaAI Research Assistant**: Automated literature review and hypothesis generation
- **InnovaSci Virtual Labs**: Immersive VR environments for scientific education

### Looking Ahead

The next decade will see unprecedented advances in scientific research powered by AI. From drug discovery to climate science, AI will help us solve some of humanity's greatest challenges.

We are committed to:

1. Making AI tools accessible to researchers worldwide
2. Ensuring reproducibility and transparency in AI-assisted research
3. Building trust through open science and open-source tools
4. Training the next generation of AI-savvy researchers

The future of scientific research is collaborative, interdisciplinary, and AI-powered. We are excited to be part of this transformation.`,
    author: "Dr. Amanda Foster",
    authorRole: "Director of Research",
    publishedAt: "2024-06-15",
    category: "AI & Research",
    readTime: "8 min read",
  },
  "revolutionizing-education-virtual-labs": {
    slug: "revolutionizing-education-virtual-labs",
    title: "Revolutionizing Education Through Virtual Labs",
    excerpt: "Traditional laboratory education faces many challenges: expensive equipment, safety concerns, and limited access. Virtual labs are transforming this landscape.",
    content: `## Revolutionizing Education Through Virtual Labs

Traditional laboratory education faces many challenges: expensive equipment, safety concerns, and limited access for students in remote areas. Virtual labs are transforming this landscape.

### Breaking Barriers

Virtual laboratories democratize access to scientific education. Students anywhere can perform experiments that were previously only possible in well-funded institutions.

Consider the impact:

- A student in a rural school can now access the same virtual chemistry lab as a student at MIT
- Dangerous experiments can be conducted safely in virtual environments
- Limited lab equipment is no longer a barrier to hands-on learning

### Real-World Impact

Our InnovaSci Virtual Labs platform has already been adopted by over 500 educational institutions worldwide, enabling millions of students to engage in hands-on science learning.

**Key Statistics**:

- 500+ Educational Institutions
- 2M+ Students Served
- 50+ Countries
- 95% Student Satisfaction Rate

### The Technology Behind Virtual Labs

Modern virtual labs combine:

- **High-fidelity 3D rendering**: Photorealistic visualizations of scientific phenomena
- **Realistic physics simulations**: Accurate models of physical and chemical processes
- **AI-driven adaptive learning**: Personalized experiences based on student progress
- **Collaborative multiplayer environments**: Team-based experiments and projects

### The Future is Virtual

We predict that within the next decade, every student will have access to virtual laboratory experiences as part of their science education. This isn't about replacing physical labs—it's about enhancing them and making quality science education accessible to all.

Our commitment:

1. Continuous improvement of virtual lab fidelity
2. Expansion of subject coverage (Physics, Biology, Chemistry, Engineering)
3. Integration with existing educational systems
4. Teacher training and support resources

The virtual lab revolution is just beginning.`,
    author: "Dr. Robert Kim",
    authorRole: "Senior Research Scientist",
    publishedAt: "2024-06-10",
    category: "Education Technology",
    readTime: "6 min read",
  },
  "innovachem-one-year-open-source": {
    slug: "innovachem-one-year-open-source",
    title: "InnovaChem LabSuite: One Year of Open Source Innovation",
    excerpt: "One year ago, we released InnovaChem LabSuite as an open-source project. Today, we celebrate the incredible community that has grown around this platform.",
    content: `## InnovaChem LabSuite: One Year of Open Source Innovation

One year ago, we released InnovaChem LabSuite as an open-source project. Today, we celebrate the incredible community that has grown around this platform.

### Community Milestones

- **10,000+ Downloads**: The platform has been downloaded over 10,000 times
- **200+ Contributors**: Researchers from 50+ countries have contributed improvements
- **50+ Published Papers**: Research using LabSuite has been published in peer-reviewed journals
- **20+ Institutional Partners**: Universities and research centers have adopted the platform

### Technical Achievements

The open-source model has accelerated development significantly. Community contributions have added features we never imagined:

- Specialized reaction pathways for organic chemistry
- Integration with laboratory equipment
- Custom visualization plugins
- Internationalization support for 15 languages

### Open Source Philosophy

We believe that scientific tools should be freely available to the research community. By open-sourcing InnovaChem LabSuite, we've:

1. Reduced barriers to entry for resource-limited institutions
2. Accelerated innovation through community contributions
3. Improved code quality through public scrutiny
4. Built trust through transparency

### Join Our Community

We welcome researchers, educators, and developers to join our open-source community. Together, we can build the future of chemical research tools.

**How to Contribute**:

- Star and fork the repository on GitHub
- Report bugs and suggest features
- Submit pull requests for improvements
- Share your research using LabSuite

The open-source movement in scientific software is growing. InnovaChem LabSuite is proud to be at the forefront of this transformation.`,
    author: "Dr. Amanda Foster",
    authorRole: "Director of Research",
    publishedAt: "2024-06-05",
    category: "Open Source",
    readTime: "5 min read",
  },
};

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts[slug];
  
  if (!post) {
    return { title: "Post Not Found" };
  }
  
  return {
    title: `${post.title} | InnovaSci AI Labs Blog`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = blogPosts[slug];
  
  if (!post) {
    notFound();
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-dark" />
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
        </div>

        <div className="container-wide relative z-10">
          <Link href="/blog" className="inline-flex items-center text-muted-foreground hover:text-foreground mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Blog
          </Link>
          
          <div className="max-w-3xl">
            <Badge variant="secondary" className="mb-4">{post.category}</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">{post.title}</h1>
            <p className="text-xl text-muted-foreground mb-8">{post.excerpt}</p>
            
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full gradient-bg flex items-center justify-center text-white font-medium">
                  {post.author.split(" ").map((n) => n[0]).join("")}
                </div>
                <div>
                  <p className="font-medium">{post.author}</p>
                  <p className="text-sm text-muted-foreground">{post.authorRole}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {new Date(post.publishedAt).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {post.readTime}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-16">
        <div className="container-wide">
          <div className="max-w-3xl">
            <article className="prose prose-invert prose-lg">
              <div dangerouslySetInnerHTML={{ 
                __html: post.content
                  .replace(/##\s(.+)/g, '<h2>$1</h2>')
                  .replace(/###\s(.+)/g, '<h3>$1</h3>')
                  .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
                  .replace(/\n\n/g, '</p><p>')
                  .replace(/^- (.+)$/gm, '<li>$1</li>')
                  .replace(/(<li>[\s\S]*?<\/li>)/g, '<ul>$1</ul>')
              }} />
            </article>
          </div>
        </div>
      </section>

      {/* Share Section */}
      <section className="py-12 bg-background-secondary border-t border-border">
        <div className="container-wide">
          <div className="max-w-3xl flex items-center justify-between">
            <div>
              <h3 className="font-semibold mb-1">Share this article</h3>
              <p className="text-sm text-muted-foreground">Help us spread the word about AI in scientific research</p>
            </div>
            <div className="flex gap-3">
              <button className="w-10 h-10 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary transition-colors">
                <Globe className="w-5 h-5" />
              </button>
              <button className="w-10 h-10 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary transition-colors">
                <Globe className="w-5 h-5" />
              </button>
              <button className="w-10 h-10 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary transition-colors">
                <Share2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* More Articles */}
      <section className="py-24">
        <div className="container-wide">
          <h2 className="text-2xl font-bold mb-8">More Articles</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl">
            {Object.values(blogPosts)
              .filter((p) => p.slug !== slug)
              .slice(0, 2)
              .map((relatedPost) => (
                <Link key={relatedPost.slug} href={`/blog/${relatedPost.slug}`}>
                  <Card className="bg-card border-border h-full overflow-hidden group card-hover">
                    <CardContent className="p-6">
                      <Badge variant="secondary" className="mb-3">{relatedPost.category}</Badge>
                      <h3 className="text-lg font-semibold mb-3 group-hover:text-primary transition-colors">
                        {relatedPost.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                        {relatedPost.excerpt}
                      </p>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">{relatedPost.author}</span>
                        <span className="text-primary">Read more →</span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
          </div>
        </div>
      </section>
    </div>
  );
}