"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Users, FlaskConical, Activity, Server, TrendingUp, Clock, 
  AlertCircle, CheckCircle, Globe, Zap
} from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from "recharts";

const userStats = [
  { name: "Total Users", value: "156", change: "+12%", icon: Users, color: "text-primary" },
  { name: "Active Sessions", value: "43", change: "+8%", icon: Activity, color: "text-success" },
  { name: "Products", value: "6", change: "+1", icon: FlaskConical, color: "text-accent" },
  { name: "Server Uptime", value: "99.9%", change: "0%", icon: Server, color: "text-warning" },
];

const recentActivity = [
  { id: 1, action: "New user registration", user: "john.doe@university.edu", time: "2 minutes ago", status: "success" },
  { id: 2, action: "Product updated", user: "admin@innovasci.ai", time: "15 minutes ago", status: "success" },
  { id: 3, action: "Failed login attempt", user: "unknown@external.com", time: "1 hour ago", status: "warning" },
  { id: 4, action: "New blog post published", user: "research_director@innovasci.ai", time: "2 hours ago", status: "success" },
  { id: 5, action: "System backup completed", user: "System", time: "3 hours ago", status: "success" },
];

const userGrowthData = [
  { month: "Jan", users: 45 },
  { month: "Feb", users: 52 },
  { month: "Mar", users: 61 },
  { month: "Apr", users: 78 },
  { month: "May", users: 95 },
  { month: "Jun", users: 156 },
];

const userDistribution = [
  { name: "Executive", value: 4, color: "#8B5CF6" },
  { name: "Research", value: 15, color: "#3B82F6" },
  { name: "Developers", value: 45, color: "#14B8A6" },
  { name: "HR", value: 12, color: "#F59E0B" },
  { name: "Finance", value: 8, color: "#EF4444" },
  { name: "Learning", value: 72, color: "#10B981" },
];

const systemMetrics = [
  { label: "API Requests (24h)", value: "1.2M", status: "healthy" },
  { label: "Database Connections", value: "23/100", status: "healthy" },
  { label: "Storage Used", value: "2.4 TB / 5 TB", status: "healthy" },
  { label: "CDN Bandwidth", value: "450 GB", status: "healthy" },
];

const COLORS = ['#8B5CF6', '#3B82F6', '#14B8A6', '#F59E0B', '#EF4444', '#10B981'];

export default function AdminDashboard() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <p className="text-muted-foreground">System overview and management</p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="success" className="flex items-center gap-1">
            <CheckCircle className="w-3 h-3" />
            All Systems Operational
          </Badge>
          <Button>System Settings</Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {userStats.map((stat) => (
          <Card key={stat.name} className="bg-card border-border">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <stat.icon className={`w-8 h-8 ${stat.color}`} />
                <Badge variant={stat.change.startsWith("+") ? "success" : "secondary"}>
                  {stat.change}
                </Badge>
              </div>
              <div className="text-3xl font-bold mb-1">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.name}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* User Growth Chart */}
        <Card className="lg:col-span-2 bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              User Growth (6 months)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={userGrowthData}>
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
                  <Bar dataKey="users" fill="url(#gradient)" radius={[8, 8, 0, 0]} />
                  <defs>
                    <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#8B5CF6" />
                      <stop offset="100%" stopColor="#3B82F6" />
                    </linearGradient>
                  </defs>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* User Distribution */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5 text-primary" />
              Users by Division
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={userDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {userDistribution.map((entry, index) => (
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
              {userDistribution.map((item, index) => (
                <div key={item.name} className="flex items-center gap-2 text-xs">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index] }} />
                  <span className="text-muted-foreground">{item.name}: {item.value}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Activity & System Metrics */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-primary" />
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-start gap-4 p-3 rounded-lg bg-background-secondary">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    activity.status === "success" ? "bg-success/10" : "bg-warning/10"
                  }`}>
                    {activity.status === "success" ? (
                      <CheckCircle className="w-4 h-4 text-success" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-warning" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm">{activity.action}</p>
                    <p className="text-xs text-muted-foreground">{activity.user}</p>
                  </div>
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {activity.time}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* System Metrics */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Server className="w-5 h-5 text-primary" />
              System Metrics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {systemMetrics.map((metric) => (
                <div key={metric.label} className="p-4 rounded-lg bg-background-secondary">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">{metric.label}</span>
                    <Badge variant="success" className="text-xs">
                      <Zap className="w-3 h-3 mr-1" />
                      {metric.status}
                    </Badge>
                  </div>
                  <div className="text-2xl font-bold">{metric.value}</div>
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
              <Users className="w-6 h-6" />
              <span className="text-sm">Manage Users</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col gap-2">
              <FlaskConical className="w-6 h-6" />
              <span className="text-sm">Edit Products</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col gap-2">
              <Globe className="w-6 h-6" />
              <span className="text-sm">View Analytics</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col gap-2">
              <Server className="w-6 h-6" />
              <span className="text-sm">System Logs</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}