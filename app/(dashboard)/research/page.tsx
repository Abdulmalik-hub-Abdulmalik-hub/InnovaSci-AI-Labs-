"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  FlaskConical, BookOpen, Users, TrendingUp, FileText, 
  Play, Pause, CheckCircle, Clock, Target
} from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from "recharts";

const researchStats = [
  { label: "Active Experiments", value: "24", status: "running", icon: FlaskConical },
  { label: "Papers Published", value: "12", change: "+3", icon: FileText },
  { label: "Collaborations", value: "8", change: "+2", icon: Users },
  { label: "Citations", value: "1,240", change: "+180", icon: BookOpen },
];

const experimentPipeline = [
  { id: 1, name: "Molecular Dynamics Simulation", status: "running", progress: 75, deadline: "2 days" },
  { id: 2, name: "Protein Folding Analysis", status: "running", progress: 45, deadline: "5 days" },
  { id: 3, name: "Drug Interaction Study", status: "pending", progress: 10, deadline: "10 days" },
  { id: 4, name: "Quantum Chemistry Calc", status: "completed", progress: 100, deadline: "Done" },
  { id: 5, name: "Neural Network Training", status: "running", progress: 60, deadline: "3 days" },
];

const researchOutput = [
  { month: "Jan", papers: 1, citations: 45 },
  { month: "Feb", papers: 2, citations: 120 },
  { month: "Mar", papers: 1, citations: 180 },
  { month: "Apr", papers: 3, citations: 310 },
  { month: "May", papers: 2, citations: 280 },
  { month: "Jun", papers: 3, citations: 305 },
];

const projectDistribution = [
  { name: "Chemistry", value: 35, color: "#8B5CF6" },
  { name: "Biology", value: 25, color: "#3B82F6" },
  { name: "Physics", value: 20, color: "#14B8A6" },
  { name: "AI/ML", value: 15, color: "#F59E0B" },
  { name: "Other", value: 5, color: "#EF4444" },
];

const COLORS = ['#8B5CF6', '#3B82F6', '#14B8A6', '#F59E0B', '#EF4444'];

const upcomingPublications = [
  { title: "Advances in AI-Driven Drug Discovery", journal: "Nature AI", status: "Under Review", date: "Expected: July 2026" },
  { title: "Virtual Laboratory Environments for STEM Education", journal: "Science Education", status: "Accepted", date: "Publication: August 2026" },
  { title: "Quantum Computing Applications in Chemistry", journal: "JACS", status: "Draft", date: "Target: September 2026" },
];

export default function ResearchDashboard() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Research Dashboard</h1>
          <p className="text-muted-foreground">Research pipeline and publications</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline">New Experiment</Button>
          <Button>Submit Publication</Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {researchStats.map((stat) => (
          <Card key={stat.label} className="bg-card border-border">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <stat.icon className="w-8 h-8 text-primary" />
                {stat.change && (
                  <Badge variant="success">{stat.change}</Badge>
                )}
              </div>
              <div className="text-3xl font-bold mb-1">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Experiment Pipeline */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FlaskConical className="w-5 h-5 text-primary" />
            Experiment Pipeline
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {experimentPipeline.map((experiment) => (
              <div key={experiment.id} className="p-4 rounded-lg bg-background-secondary">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      experiment.status === "running" ? "bg-primary/20" :
                      experiment.status === "completed" ? "bg-success/20" : "bg-secondary"
                    }`}>
                      {experiment.status === "running" ? (
                        <Play className="w-5 h-5 text-primary" />
                      ) : experiment.status === "completed" ? (
                        <CheckCircle className="w-5 h-5 text-success" />
                      ) : (
                        <Pause className="w-5 h-5 text-muted-foreground" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium">{experiment.name}</p>
                      <p className="text-sm text-muted-foreground flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {experiment.deadline}
                      </p>
                    </div>
                  </div>
                  <Badge variant={experiment.status === "running" ? "default" : experiment.status === "completed" ? "success" : "secondary"}>
                    {experiment.status}
                  </Badge>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full ${
                      experiment.status === "completed" ? "bg-success" : "gradient-bg"
                    }`}
                    style={{ width: `${experiment.progress}%` }}
                  />
                </div>
                <div className="flex justify-between mt-2 text-xs text-muted-foreground">
                  <span>Progress</span>
                  <span>{experiment.progress}%</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Research Output */}
        <Card className="lg:col-span-2 bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              Research Output (6 months)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={researchOutput}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2d2d3a" />
                  <XAxis dataKey="month" stroke="#a1a1aa" />
                  <YAxis yAxisId="left" stroke="#a1a1aa" />
                  <YAxis yAxisId="right" orientation="right" stroke="#a1a1aa" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#12121a', 
                      border: '1px solid #2d2d3a',
                      borderRadius: '0.5rem'
                    }}
                  />
                  <Bar yAxisId="left" dataKey="papers" fill="#8B5CF6" radius={[8, 8, 0, 0]} />
                  <Line yAxisId="right" type="monotone" dataKey="citations" stroke="#14B8A6" strokeWidth={2} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Project Distribution */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5 text-primary" />
              Research Focus Areas
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[180px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={projectDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={70}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {projectDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#12121a', 
                      border: '1px solid #2d2d3a',
                      borderRadius: '0.5rem'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-4">
              {projectDistribution.map((item, index) => (
                <div key={item.name} className="flex items-center gap-2 text-xs">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index] }} />
                  <span className="text-muted-foreground">{item.name}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Upcoming Publications */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-primary" />
            Upcoming Publications
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {upcomingPublications.map((pub, index) => (
              <div key={index} className="p-4 rounded-lg bg-background-secondary flex items-center justify-between">
                <div>
                  <p className="font-medium mb-1">{pub.title}</p>
                  <p className="text-sm text-muted-foreground">{pub.journal}</p>
                </div>
                <div className="text-right">
                  <Badge variant={pub.status === "Accepted" ? "success" : pub.status === "Under Review" ? "default" : "secondary"}>
                    {pub.status}
                  </Badge>
                  <p className="text-xs text-muted-foreground mt-1">{pub.date}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}