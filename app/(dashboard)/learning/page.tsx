"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  GraduationCap, Users, BookOpen, Award, 
  Calendar, Clock, TrendingUp, Video
} from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";

const learningStats = [
  { label: "Active Students", value: "4,256", change: "+15%", icon: Users },
  { label: "Courses", value: "48", change: "+5", icon: BookOpen },
  { label: "Completions", value: "1,892", change: "+28%", icon: GraduationCap },
  { label: "Certifications", value: "856", change: "+32%", icon: Award },
];

const enrollmentData = [
  { month: "Jan", enrollments: 320 },
  { month: "Feb", enrollments: 450 },
  { month: "Mar", enrollments: 580 },
  { month: "Apr", enrollments: 720 },
  { month: "May", enrollments: 890 },
  { month: "Jun", enrollments: 1296 },
];

const coursePerformance = [
  { name: "Virtual Chemistry", students: 850, completion: 78 },
  { name: "AI Fundamentals", students: 620, completion: 82 },
  { name: "Data Science 101", students: 580, completion: 71 },
  { name: "Research Methods", students: 420, completion: 85 },
  { name: "Cloud Computing", students: 380, completion: 68 },
];

const upcomingClasses = [
  { title: "Introduction to Machine Learning", instructor: "Dr. Priya Sharma", date: "June 22, 2026", time: "10:00 AM PST", enrolled: "45/50" },
  { title: "Advanced Molecular Modeling", instructor: "Dr. Robert Kim", date: "June 23, 2026", time: "2:00 PM PST", enrolled: "38/40" },
  { title: "Virtual Lab Techniques", instructor: "Dr. Amanda Foster", date: "June 24, 2026", time: "11:00 AM PST", enrolled: "30/30" },
  { title: "Scientific Writing Workshop", instructor: "Mark Stevens", date: "June 25, 2026", time: "3:00 PM PST", enrolled: "25/35" },
];

const recentCertifications = [
  { student: "Sarah Johnson", course: "AI Fundamentals", date: "June 18, 2026", grade: "A" },
  { student: "Michael Chen", course: "Virtual Chemistry", date: "June 17, 2026", grade: "A+" },
  { student: "Emily Davis", course: "Data Science 101", date: "June 16, 2026", grade: "B+" },
  { student: "David Wilson", course: "Research Methods", date: "June 15, 2026", grade: "A" },
];

export default function LearningDashboard() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Learning Dashboard</h1>
          <p className="text-muted-foreground">Course management and student tracking</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline">View Reports</Button>
          <Button>
            <BookOpen className="w-4 h-4 mr-2" />
            Create Course
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {learningStats.map((stat) => (
          <Card key={stat.label} className="bg-card border-border">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <stat.icon className="w-8 h-8 text-primary" />
                <Badge variant="success">{stat.change}</Badge>
              </div>
              <div className="text-3xl font-bold mb-1">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Enrollment Trend */}
        <Card className="lg:col-span-2 bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              Enrollment Trend (6 months)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={enrollmentData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2d2d3a" />
                  <XAxis dataKey="month" stroke="#a1a1aa" />
                  <YAxis stroke="#a1a1aa" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#12121a', 
                      border: '1px solid #2d2d3a',
                      borderRadius: '0.5rem'
                    }}
                  />
                  <Area type="monotone" dataKey="enrollments" stroke="#8B5CF6" fill="url(#enrollmentGradient)" strokeWidth={2} />
                  <defs>
                    <linearGradient id="enrollmentGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#8B5CF6" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="#8B5CF6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Top Courses */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-primary" />
              Top Courses
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {coursePerformance.slice(0, 4).map((course, index) => (
                <div key={course.name} className="p-3 rounded-lg bg-background-secondary">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-sm">{course.name}</span>
                    <Badge variant="secondary">{course.students}</Badge>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full gradient-bg rounded-full" style={{ width: `${course.completion}%` }} />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{course.completion}% completion</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Classes & Certifications */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Upcoming Classes */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-primary" />
              Upcoming Classes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingClasses.map((cls, index) => (
                <div key={index} className="p-4 rounded-lg bg-background-secondary">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="font-medium">{cls.title}</p>
                      <p className="text-sm text-muted-foreground">{cls.instructor}</p>
                    </div>
                    <Badge variant={cls.enrolled.split("/")[0] === cls.enrolled.split("/")[1] ? "error" : "secondary"}>
                      {cls.enrolled}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {cls.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {cls.time}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Certifications */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="w-5 h-5 text-primary" />
              Recent Certifications
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentCertifications.map((cert, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-background-secondary">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full gradient-bg flex items-center justify-center text-white font-medium">
                      {cert.student.split(" ").map((n) => n[0]).join("")}
                    </div>
                    <div>
                      <p className="font-medium">{cert.student}</p>
                      <p className="text-sm text-muted-foreground">{cert.course}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant="success">Grade: {cert.grade}</Badge>
                    <p className="text-xs text-muted-foreground mt-1">{cert.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-20 flex flex-col gap-2">
              <BookOpen className="w-6 h-6" />
              <span className="text-sm">Create Course</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col gap-2">
              <Video className="w-6 h-6" />
              <span className="text-sm">Schedule Class</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col gap-2">
              <Users className="w-6 h-6" />
              <span className="text-sm">Manage Students</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col gap-2">
              <Award className="w-6 h-6" />
              <span className="text-sm">Issue Certificates</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}