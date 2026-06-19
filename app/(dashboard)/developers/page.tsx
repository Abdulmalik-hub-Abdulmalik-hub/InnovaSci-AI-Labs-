"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Code2, GitBranch, GitCommit, AlertCircle, CheckCircle, 
  Clock, Bug, Zap, Server, Activity
} from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, AreaChart, Area } from "recharts";

const devStats = [
  { label: "Active Sprints", value: "2", icon: Zap },
  { label: "Open Issues", value: "23", change: "-5", icon: Bug },
  { label: "Deployments", value: "47", change: "+12", icon: Server },
  { label: "Build Success", value: "98.5%", icon: CheckCircle },
];

const sprintTasks = [
  { id: 1, title: "Implement user authentication flow", status: "in_progress", priority: "high", assignee: "Chris Johnson" },
  { id: 2, title: "Database optimization for queries", status: "todo", priority: "medium", assignee: "Nina Patel" },
  { id: 3, title: "API rate limiting implementation", status: "in_progress", priority: "high", assignee: "Alex Rivera" },
  { id: 4, title: "Frontend component library update", status: "review", priority: "low", assignee: "Chris Johnson" },
  { id: 5, title: "CI/CD pipeline improvements", status: "todo", priority: "medium", assignee: "Tom Wilson" },
  { id: 6, title: "Documentation for API endpoints", status: "in_progress", priority: "low", assignee: "Mark Stevens" },
];

const commitActivity = [
  { day: "Mon", commits: 12 },
  { day: "Tue", commits: 18 },
  { day: "Wed", commits: 15 },
  { day: "Thu", commits: 22 },
  { day: "Fri", commits: 8 },
  { day: "Sat", commits: 5 },
  { day: "Sun", commits: 3 },
];

const deploymentHistory = [
  { id: 1, version: "v2.4.1", environment: "production", status: "success", time: "10 min ago", by: "Tom Wilson" },
  { id: 2, version: "v2.4.0", environment: "staging", status: "success", time: "1 hour ago", by: "Alex Rivera" },
  { id: 3, version: "v2.4.0-rc1", environment: "preview", status: "success", time: "3 hours ago", by: "Chris Johnson" },
  { id: 4, version: "v2.3.9", environment: "production", status: "success", time: "1 day ago", by: "Tom Wilson" },
];

const systemLogs = [
  { level: "info", message: "API server started on port 3000", time: "2 min ago" },
  { level: "info", message: "Database connection pool initialized", time: "2 min ago" },
  { level: "warning", message: "High memory usage detected: 78%", time: "15 min ago" },
  { level: "error", message: "Failed login attempt from IP 192.168.1.100", time: "1 hour ago" },
  { level: "info", message: "Scheduled backup completed successfully", time: "3 hours ago" },
];

export default function DevelopersDashboard() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Developers Dashboard</h1>
          <p className="text-muted-foreground">Sprint tracking and system status</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline">
            <GitBranch className="w-4 h-4 mr-2" />
            View Repository
          </Button>
          <Button>New Task</Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {devStats.map((stat) => (
          <Card key={stat.label} className="bg-card border-border">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <stat.icon className="w-8 h-8 text-primary" />
                {stat.change && (
                  <Badge variant={stat.change.startsWith("+") ? "success" : "success"}>{stat.change}</Badge>
                )}
              </div>
              <div className="text-3xl font-bold mb-1">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Current Sprint Tasks */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Code2 className="w-5 h-5 text-primary" />
            Current Sprint Tasks
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Task</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Status</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Priority</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Assignee</th>
                </tr>
              </thead>
              <tbody>
                {sprintTasks.map((task) => (
                  <tr key={task.id} className="border-b border-border/50 hover:bg-background-secondary">
                    <td className="py-3 px-4">
                      <p className="font-medium">{task.title}</p>
                    </td>
                    <td className="py-3 px-4">
                      <Badge variant={
                        task.status === "in_progress" ? "default" :
                        task.status === "review" ? "warning" : "secondary"
                      }>
                        {task.status.replace("_", " ")}
                      </Badge>
                    </td>
                    <td className="py-3 px-4">
                      <Badge variant={
                        task.priority === "high" ? "error" :
                        task.priority === "medium" ? "warning" : "secondary"
                      }>
                        {task.priority}
                      </Badge>
                    </td>
                    <td className="py-3 px-4 text-muted-foreground">{task.assignee}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Commit Activity */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <GitCommit className="w-5 h-5 text-primary" />
              Commit Activity (This Week)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={commitActivity}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2d2d3a" />
                  <XAxis dataKey="day" stroke="#a1a1aa" />
                  <YAxis stroke="#a1a1aa" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#12121a', 
                      border: '1px solid #2d2d3a',
                      borderRadius: '0.5rem'
                    }}
                  />
                  <Bar dataKey="commits" fill="#8B5CF6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Deployment History */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Server className="w-5 h-5 text-primary" />
              Recent Deployments
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {deploymentHistory.map((deploy) => (
                <div key={deploy.id} className="flex items-center justify-between p-3 rounded-lg bg-background-secondary">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                      deploy.status === "success" ? "bg-success/10" : "bg-error/10"
                    }`}>
                      {deploy.status === "success" ? (
                        <CheckCircle className="w-4 h-4 text-success" />
                      ) : (
                        <AlertCircle className="w-4 h-4 text-error" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-sm">{deploy.version}</p>
                      <p className="text-xs text-muted-foreground">{deploy.environment}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">{deploy.time}</p>
                    <p className="text-xs text-muted-foreground">by {deploy.by}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* System Logs */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-primary" />
            System Logs
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="font-mono text-sm space-y-2">
            {systemLogs.map((log, index) => (
              <div key={index} className="flex items-start gap-3 p-2 rounded bg-background-secondary">
                <span className={`w-2 h-2 rounded-full mt-1.5 ${
                  log.level === "error" ? "bg-error" :
                  log.level === "warning" ? "bg-warning" : "bg-success"
                }`} />
                <span className="text-muted-foreground shrink-0">[{log.time}]</span>
                <span className={
                  log.level === "error" ? "text-error" :
                  log.level === "warning" ? "text-warning" : "text-foreground"
                }>
                  {log.message}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}