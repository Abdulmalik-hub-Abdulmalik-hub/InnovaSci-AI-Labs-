"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Users, UserPlus, UserCheck, Clock, Calendar, 
  TrendingUp, Award, Briefcase
} from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const hrStats = [
  { label: "Total Employees", value: "156", change: "+8", icon: Users },
  { label: "New Hires (Month)", value: "12", change: "+3", icon: UserPlus },
  { label: "Open Positions", value: "6", icon: Briefcase },
  { label: "Retention Rate", value: "94%", change: "+2%", icon: UserCheck },
];

const recentHires = [
  { name: "Sarah Johnson", role: "Senior Engineer", department: "Engineering", startDate: "June 15, 2026", status: "Onboarding" },
  { name: "Michael Chen", role: "Product Manager", department: "Product", startDate: "June 10, 2026", status: "Active" },
  { name: "Emily Davis", role: "Research Scientist", department: "Research", startDate: "June 5, 2026", status: "Active" },
  { name: "David Wilson", role: "DevOps Engineer", department: "Engineering", startDate: "June 1, 2026", status: "Active" },
];

const departmentDistribution = [
  { name: "Engineering", value: 45, color: "#8B5CF6" },
  { name: "Research", value: 25, color: "#3B82F6" },
  { name: "Executive", value: 8, color: "#14B8A6" },
  { name: "HR", value: 12, color: "#F59E0B" },
  { name: "Finance", value: 8, color: "#EF4444" },
  { name: "Learning", value: 58, color: "#10B981" },
];

const leaveRequests = [
  { employee: "Chris Johnson", type: "Annual Leave", dates: "June 20-25, 2026", status: "Pending" },
  { employee: "Jessica Lee", type: "Sick Leave", dates: "June 18-19, 2026", status: "Approved" },
  { employee: "Alex Rivera", type: "Annual Leave", dates: "July 1-5, 2026", status: "Pending" },
  { employee: "Nina Patel", type: "Personal Day", dates: "June 22, 2026", status: "Approved" },
];

const COLORS = ['#8B5CF6', '#3B82F6', '#14B8A6', '#F59E0B', '#EF4444', '#10B981'];

export default function HRDashboard() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">HR Dashboard</h1>
          <p className="text-muted-foreground">Employee management and recruitment</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline">View All Employees</Button>
          <Button>
            <UserPlus className="w-4 h-4 mr-2" />
            Add Employee
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {hrStats.map((stat) => (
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

      {/* Charts Row */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Department Distribution */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5 text-primary" />
              Employees by Department
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={departmentDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {departmentDistribution.map((entry, index) => (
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
              {departmentDistribution.map((item, index) => (
                <div key={item.name} className="flex items-center gap-2 text-xs">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index] }} />
                  <span className="text-muted-foreground">{item.name}: {item.value}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Hires */}
        <Card className="lg:col-span-2 bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <UserPlus className="w-5 h-5 text-primary" />
              Recent Hires
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentHires.map((hire, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-background-secondary">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full gradient-bg flex items-center justify-center text-white font-medium">
                      {hire.name.split(" ").map((n) => n[0]).join("")}
                    </div>
                    <div>
                      <p className="font-medium">{hire.name}</p>
                      <p className="text-sm text-muted-foreground">{hire.role} - {hire.department}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant={hire.status === "Active" ? "success" : "warning"}>
                      {hire.status}
                    </Badge>
                    <p className="text-xs text-muted-foreground mt-1">Started: {hire.startDate}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Leave Requests */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-primary" />
            Leave Requests
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Employee</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Type</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Dates</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Status</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {leaveRequests.map((request, index) => (
                  <tr key={index} className="border-b border-border/50">
                    <td className="py-3 px-4 font-medium">{request.employee}</td>
                    <td className="py-3 px-4 text-muted-foreground">{request.type}</td>
                    <td className="py-3 px-4 text-muted-foreground">{request.dates}</td>
                    <td className="py-3 px-4">
                      <Badge variant={request.status === "Approved" ? "success" : "warning"}>
                        {request.status}
                      </Badge>
                    </td>
                    <td className="py-3 px-4">
                      {request.status === "Pending" && (
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">Deny</Button>
                          <Button size="sm">Approve</Button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-20 flex flex-col gap-2">
              <UserPlus className="w-6 h-6" />
              <span className="text-sm">Add Employee</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col gap-2">
              <Briefcase className="w-6 h-6" />
              <span className="text-sm">Post Job</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col gap-2">
              <Calendar className="w-6 h-6" />
              <span className="text-sm">View Calendar</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col gap-2">
              <Award className="w-6 h-6" />
              <span className="text-sm">Performance</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}