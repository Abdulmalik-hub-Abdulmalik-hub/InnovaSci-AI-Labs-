"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  DollarSign, TrendingUp, TrendingDown, Receipt, 
  CreditCard, Wallet, PiggyBank, ArrowUpRight, ArrowDownRight
} from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";

const financeStats = [
  { label: "Total Revenue", value: "$2.4M", change: "+18%", trend: "up", icon: DollarSign },
  { label: "Operating Costs", value: "$890K", change: "-5%", trend: "down", icon: Wallet },
  { label: "Net Profit", value: "$1.5M", change: "+24%", trend: "up", icon: TrendingUp },
  { label: "Cash Flow", value: "$2.1M", change: "+12%", trend: "up", icon: PiggyBank },
];

const revenueBreakdown = [
  { month: "Jan", subscription: 180, services: 45, licensing: 30 },
  { month: "Feb", subscription: 195, services: 52, licensing: 35 },
  { month: "Mar", subscription: 210, services: 48, licensing: 40 },
  { month: "Apr", subscription: 225, services: 55, licensing: 38 },
  { month: "May", subscription: 240, services: 60, licensing: 42 },
  { month: "Jun", subscription: 260, services: 65, licensing: 45 },
];

const expenseCategories = [
  { category: "Salaries & Benefits", amount: 450000, percentage: 51 },
  { category: "Infrastructure", amount: 180000, percentage: 20 },
  { category: "Marketing", amount: 90000, percentage: 10 },
  { category: "R&D", amount: 120000, percentage: 13 },
  { category: "Operations", amount: 50000, percentage: 6 },
];

const recentTransactions = [
  { id: 1, description: "Monthly SaaS Revenue - TechCorp", amount: 15000, type: "income", date: "June 18, 2026" },
  { id: 2, description: "AWS Infrastructure Payment", amount: -8500, type: "expense", date: "June 17, 2026" },
  { id: 3, description: "Subscription Revenue - University of Michigan", amount: 25000, type: "income", date: "June 16, 2026" },
  { id: 4, description: "Employee Salaries - June 2026", amount: -120000, type: "expense", date: "June 15, 2026" },
  { id: 5, description: "Software License Renewal", amount: -3500, type: "expense", date: "June 14, 2026" },
];

const pendingInvoices = [
  { client: "Stanford University", amount: 45000, dueDate: "June 25, 2026", status: "Pending" },
  { client: "TechCorp Industries", amount: 28000, dueDate: "June 28, 2026", status: "Pending" },
  { client: "Global Health Institute", amount: 35000, dueDate: "July 1, 2026", status: "Pending" },
];

export default function FinanceDashboard() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Finance Dashboard</h1>
          <p className="text-muted-foreground">Financial metrics and reporting</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline">Download Reports</Button>
          <Button>Record Transaction</Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {financeStats.map((stat) => (
          <Card key={stat.label} className="bg-card border-border">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <stat.icon className="w-8 h-8 text-primary" />
                <div className={`flex items-center gap-1 ${stat.trend === "up" ? "text-success" : "text-error"}`}>
                  {stat.trend === "up" ? (
                    <ArrowUpRight className="w-4 h-4" />
                  ) : (
                    <ArrowDownRight className="w-4 h-4" />
                  )}
                  <span className="text-sm font-medium">{stat.change}</span>
                </div>
              </div>
              <div className="text-3xl font-bold mb-1">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Revenue Trend */}
        <Card className="lg:col-span-2 bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              Revenue Breakdown (6 months)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueBreakdown}>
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
                  <Area type="monotone" dataKey="subscription" stackId="1" stroke="#8B5CF6" fill="#8B5CF6" />
                  <Area type="monotone" dataKey="services" stackId="1" stroke="#3B82F6" fill="#3B82F6" />
                  <Area type="monotone" dataKey="licensing" stackId="1" stroke="#14B8A6" fill="#14B8A6" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Expense Distribution */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Receipt className="w-5 h-5 text-primary" />
              Expense Distribution
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={expenseCategories} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#2d2d3a" />
                  <XAxis type="number" stroke="#a1a1aa" />
                  <YAxis dataKey="category" type="category" stroke="#a1a1aa" width={100} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#12121a', 
                      border: '1px solid #2d2d3a',
                      borderRadius: '0.5rem'
                    }}
                  />
                  <Bar dataKey="amount" fill="#8B5CF6" radius={[0, 8, 8, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Transactions & Invoices */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Transactions */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-primary" />
              Recent Transactions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentTransactions.map((transaction) => (
                <div key={transaction.id} className="flex items-center justify-between p-3 rounded-lg bg-background-secondary">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      transaction.type === "income" ? "bg-success/10" : "bg-error/10"
                    }`}>
                      {transaction.type === "income" ? (
                        <ArrowDownRight className="w-5 h-5 text-success" />
                      ) : (
                        <ArrowUpRight className="w-5 h-5 text-error" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-sm">{transaction.description}</p>
                      <p className="text-xs text-muted-foreground">{transaction.date}</p>
                    </div>
                  </div>
                  <span className={`font-semibold ${transaction.amount > 0 ? "text-success" : "text-error"}`}>
                    {transaction.amount > 0 ? "+" : ""}${Math.abs(transaction.amount).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Pending Invoices */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Receipt className="w-5 h-5 text-primary" />
              Pending Invoices
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {pendingInvoices.map((invoice, index) => (
                <div key={index} className="p-4 rounded-lg bg-background-secondary">
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-medium">{invoice.client}</p>
                    <Badge variant="warning">{invoice.status}</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-2xl font-bold">${invoice.amount.toLocaleString()}</p>
                    <p className="text-sm text-muted-foreground">Due: {invoice.dueDate}</p>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4">View All Invoices</Button>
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
              <Receipt className="w-6 h-6" />
              <span className="text-sm">New Invoice</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col gap-2">
              <CreditCard className="w-6 h-6" />
              <span className="text-sm">Record Payment</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col gap-2">
              <Wallet className="w-6 h-6" />
              <span className="text-sm">Payroll</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col gap-2">
              <TrendingUp className="w-6 h-6" />
              <span className="text-sm">Financial Report</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}