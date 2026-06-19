import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Code2, FlaskConical, Users } from "lucide-react";

// Static team data - in production this would come from Supabase
const teamMembers = {
  executive: [
    {
      name: "Sarah Chen",
      role: "CEO",
      title: "Chief Executive Officer",
      bio: "Sarah Chen is a visionary leader with over 20 years of experience in technology and scientific research. She founded InnovaSci AI Labs with the mission to democratize scientific research through AI-powered tools.",
      photoUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400",
    },
    {
      name: "Michael Rodriguez",
      role: "CTO",
      title: "Chief Technology Officer",
      bio: "Michael Rodriguez leads InnovaSci technical strategy and innovation. With a PhD in Computer Science from MIT and extensive experience at leading tech companies, he brings deep technical expertise.",
      photoUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400",
    },
    {
      name: "Emily Watson",
      role: "CPO",
      title: "Chief Product Officer",
      bio: "Emily Watson oversees product development and user experience at InnovaSci. Her background in educational technology and user-centered design ensures our products meet evolving needs.",
      photoUrl: "https://images.unsplash.com/photo-1580480874175-15a19d654956?w=400",
    },
    {
      name: "James Liu",
      role: "COO",
      title: "Chief Operating Officer",
      bio: "James Liu manages day-to-day operations and global expansion efforts. His operational expertise has been instrumental in scaling InnovaSci platforms to serve users across multiple continents.",
      photoUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400",
    },
  ],
  research: [
    {
      name: "Dr. Amanda Foster",
      role: "Research Director",
      title: "Director of Research",
      bio: "Dr. Amanda Foster leads InnovaSci research initiatives with expertise in computational chemistry and machine learning applications. She holds a PhD from Stanford and has published over 50 peer-reviewed papers.",
      photoUrl: "https://images.unsplash.com/photo-1598550874175-4d0ef436c909?w=400",
    },
    {
      name: "Dr. Robert Kim",
      role: "Research Scientist",
      title: "Senior Research Scientist",
      bio: "Dr. Robert Kim specializes in AI-driven drug discovery and molecular modeling. His research has contributed to breakthrough findings in protein structure prediction.",
      photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
    },
    {
      name: "Dr. Priya Sharma",
      role: "Research Scientist",
      title: "Research Scientist - AI/ML",
      bio: "Dr. Priya Sharma focuses on developing machine learning models for scientific data analysis. Her work bridges the gap between cutting-edge AI research and practical scientific applications.",
      photoUrl: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400",
    },
  ],
  developers: [
    {
      name: "David Park",
      role: "PM",
      title: "Senior Product Manager",
      bio: "David Park drives product roadmap and development priorities. With a background in both engineering and product management, he ensures our platforms deliver maximum value to users.",
      photoUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400",
    },
    {
      name: "Lisa Thompson",
      role: "Architect",
      title: "Solutions Architect",
      bio: "Lisa Thompson designs the technical architecture powering InnovaSci platforms. Her expertise in distributed systems and cloud architecture ensures our solutions are scalable and reliable.",
      photoUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
    },
    {
      name: "Chris Johnson",
      role: "FE Engineer",
      title: "Senior Frontend Engineer",
      bio: "Chris Johnson crafts the user interfaces that make InnovaSci platforms intuitive and beautiful. His expertise in React and modern web technologies creates exceptional user experiences.",
      photoUrl: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=400",
    },
    {
      name: "Alex Rivera",
      role: "BE Engineer",
      title: "Senior Backend Engineer",
      bio: "Alex Rivera builds the robust backend systems that power our platforms. With deep expertise in Node.js and distributed systems, Alex ensures our APIs are fast, secure, and scalable.",
      photoUrl: "https://images.unsplash.com/photo-1463453091185-61582044d556?w=400",
    },
    {
      name: "Nina Patel",
      role: "DB Engineer",
      title: "Database Engineer",
      bio: "Nina Patel manages our data infrastructure and ensures data integrity across all platforms. Her expertise in PostgreSQL and data modeling keeps our systems running smoothly.",
      photoUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400",
    },
    {
      name: "Tom Wilson",
      role: "DevOps",
      title: "DevOps Engineer",
      bio: "Tom Wilson maintains our CI/CD pipelines and cloud infrastructure. His work ensures that new features reach users quickly and reliably through automated deployment processes.",
      photoUrl: "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=400",
    },
    {
      name: "Jessica Lee",
      role: "QA",
      title: "QA Engineer",
      bio: "Jessica Lee ensures quality across all InnovaSci products through comprehensive testing strategies. Her attention to detail and testing expertise maintains our high quality standards.",
      photoUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400",
    },
  ],
};

export default function TeamPage() {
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
            <Badge variant="outline" className="mb-6">Our Team</Badge>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              World-Class
              <span className="gradient-text"> Innovators</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Meet the talented researchers, engineers, and leaders driving innovation at InnovaSci AI Labs.
            </p>
          </div>
        </div>
      </section>

      {/* Team Stats */}
      <section className="py-12 bg-background-secondary border-y border-border">
        <div className="container-wide">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold gradient-text mb-2">150+</div>
              <div className="text-muted-foreground">Team Members</div>
            </div>
            <div>
              <div className="text-4xl font-bold gradient-text mb-2">40%</div>
              <div className="text-muted-foreground">PhD Holders</div>
            </div>
            <div>
              <div className="text-4xl font-bold gradient-text mb-2">25+</div>
              <div className="text-muted-foreground">Countries</div>
            </div>
            <div>
              <div className="text-4xl font-bold gradient-text mb-2">50+</div>
              <div className="text-muted-foreground">Publications</div>
            </div>
          </div>
        </div>
      </section>

      {/* Executive Team */}
      <section className="py-24">
        <div className="container-wide">
          <div className="flex items-center gap-3 mb-12">
            <Users className="w-8 h-8 text-primary" />
            <h2 className="text-3xl font-bold">Executive Leadership</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.executive.map((member) => (
              <Card key={member.name} className="bg-card border-border overflow-hidden group">
                <div className="aspect-square relative overflow-hidden">
                  <img
                    src={member.photoUrl}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-60" />
                </div>
                <CardContent className="p-6">
                  <Badge variant="secondary" className="mb-2">{member.role}</Badge>
                  <h3 className="text-lg font-semibold mb-1">{member.name}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{member.title}</p>
                  <p className="text-sm text-muted-foreground line-clamp-3">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Research Team */}
      <section className="py-24 bg-background-secondary">
        <div className="container-wide">
          <div className="flex items-center gap-3 mb-12">
            <FlaskConical className="w-8 h-8 text-primary" />
            <h2 className="text-3xl font-bold">Research Team</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {teamMembers.research.map((member) => (
              <Card key={member.name} className="bg-card border-border overflow-hidden group">
                <div className="aspect-square relative overflow-hidden">
                  <img
                    src={member.photoUrl}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-60" />
                </div>
                <CardContent className="p-6">
                  <Badge variant="secondary" className="mb-2">{member.role}</Badge>
                  <h3 className="text-lg font-semibold mb-1">{member.name}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{member.title}</p>
                  <p className="text-sm text-muted-foreground line-clamp-3">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Developers Team */}
      <section className="py-24">
        <div className="container-wide">
          <div className="flex items-center gap-3 mb-12">
            <Code2 className="w-8 h-8 text-primary" />
            <h2 className="text-3xl font-bold">Developers Team</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {teamMembers.developers.map((member) => (
              <Card key={member.name} className="bg-card border-border overflow-hidden group">
                <div className="aspect-square relative overflow-hidden">
                  <img
                    src={member.photoUrl}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-60" />
                </div>
                <CardContent className="p-6">
                  <Badge variant="secondary" className="mb-2">{member.role}</Badge>
                  <h3 className="text-lg font-semibold mb-1">{member.name}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{member.title}</p>
                  <p className="text-sm text-muted-foreground line-clamp-3">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Join Team CTA */}
      <section className="py-24 bg-background-secondary">
        <div className="container-wide">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">
              Join Our Growing Team
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              We&apos;re always looking for talented individuals who share our passion for advancing scientific research through technology.
            </p>
            <a href="/careers">
              <button className="px-8 py-4 rounded-lg gradient-bg text-white font-medium shadow-glow hover:shadow-glow-lg transition-all">
                View Open Positions
              </button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}