"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  TrendingUp, DollarSign, Users, FlaskConical, Target, 
  BarChart3, ArrowUpRight, ArrowDownRight, Calendar
} from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, AreaChart, Area } from "recharts";

const kpis = [
  { label: "Revenue", value: "$2.4M", change: "+18%", trend: "up" },
  { label: "Active Users", value: "50,000+", change: "+23%", trend: "up" },
  { label: "Products", value: "5", change: "+1", trend: "up" },
  { label: "NPS Score", value: "72", change: "+5", trend: "up" },
];

const revenueData = [
  { month: "Jan", revenue: 180, expenses: 120 },
  { month: "Feb", revenue: 210, expenses: 130 },
  { month: "Mar", revenue: 195, expenses: 125 },
  { month: "Apr", revenue: 240, expenses: 140 },
  { month: "May", revenue: 280, expenses: 150 },
  { month: "Jun", revenue: 320, expenses: 160 },
];

const userGrowthData = [
  { month: "Jan", users: 8500 },
  { month: "Feb", users: 12000 },
  { month: "Mar", users: 18000 },
  { month: "Apr", users: 28000 },
  { month: "May", users: 38000 },
  { month: "Jun", users: 50000 },
];

const productPerformance = [
  { name: "Virtual Labs", users: 25000, revenue: 850000 },
  { name: "Open University", users: 15000, revenue: 620000 },
  { name: "Smart CBT", users: 8000, revenue: 450000 },
  { name: "Open Academy", users: 1500, revenue: 280000 },
  { name: "LabSuite", users: 500, revenue: 200000 },
];

const upcomingEvents = [
  { title: "Q2 Board Meeting", date: "June 25, 2026", type: "Meeting" },
  { title: "Product Launch - Research Assistant", date: "July 15, 2026", type: "Launch" },
  { title: "Investor Presentation", date: "July 20, 2026", type: "Presentation" },
];

export default function ExecutiveDashboard() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Executive Dashboard</h1>
          <p className="text-muted-foreground">Business performance and KPIs</p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            Q2 2026
          </Badge>
          <Button variant="outline">Export Report</Button>
          <Button>Generate Report</Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi) => (
          <Card key={kpi.label} className="bg-card border-border">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-muted-foreground">{kpi.label}</span>
                {kpi.trend === "up" ? (
                  <ArrowUpRight className="w-5 h-5 text-success" />
                ) : (
                  <ArrowDownRight className="w-5 h-5 text-error" />
                )}
              </div>
              <div className="text-3xl font-bold mb-2">{kpi.value}</div>
              <div className="flex items-center gap-1">
                <Badge variant={kpi.trend === "up" ? "success" : "error"} className="text-xs">
                  {kpi.change}
                </Badge>
                <span className="text-xs text-muted-foreground">vs last quarter</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-primary" />
              Revenue vs Expenses
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueData}>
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
                  <Area type="monotone" dataKey="revenue" stroke="#8B5CF6" fill="url(#revenueGradient)" strokeWidth={2} />
                  <Area type="monotone" dataKey="expenses" stroke="#3B82F6" fill="url(#expenseGradient)" strokeWidth={2} />
                  <defs>
                    <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#8B5CF6" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="#8B5CF6" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="expenseGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="#3B82F6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* User Growth */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5 text-primary" />
              User Growth
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={userGrowthData}>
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
                  <Line type="monotone" dataKey="users" stroke="#14B8A6" strokeWidth={3} dot={{ fill: '#14B8A6', strokeWidth: 2 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Product Performance & Events */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Product Performance */}
        <Card className="lg:col-span-2 bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FlaskConical className="w-5 h-5 text-primary" />
              Product Performance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={productPerformance} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#2d2d3a" />
                  <XAxis type="number" stroke="#a1a1aa" />
                  <YAxis dataKey="name" type="category" stroke="#a1a1aa" width={100} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#12121a', 
                      border: '1px solid #2d2d3a',
                      borderRadius: '0.5rem'
                    }}
                  />
                  <Bar dataKey="users" fill="#8B5CF6" radius={[0, 8, 8, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Events */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-primary" />
              Upcoming Events
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingEvents.map((event, index) => (
                <div key={index} className="p-4 rounded-lg bg-background-secondary">
                  <Badge variant="secondary" className="mb-2">{event.type}</Badge>
                  <p className="font-medium mb-1">{event.title}</p>
                  <p className="text-sm text-muted-foreground">{event.date}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Strategic Goals */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="w-5 h-5 text-primary" />
            Strategic Goals Progress
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Revenue Target ($3M)</span>
                <span className="text-primary">80%</span>
              </div>
              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-primary to-accent rounded-full" style={{ width: "80%" }} />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>User Acquisition (60K)</span>
                <span className="text-primary">83%</span>
              </div>
              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-primary to-accent rounded-full" style={{ width: "83%" }} />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Product Launches (6)</span>
                <span className="text-primary">83%</span>
              </div>
              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-primary to-accent rounded-full" style={{ width: "83%" }} />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}