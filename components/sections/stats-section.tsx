"use client";

import { Users, BookOpen, Rocket, Globe } from "lucide-react";
import { AnimatedCounter } from "@/components/ui/animated-counter";

const stats = [
  { label: "Active Researchers", value: 50000, icon: Users, suffix: "+" },
  { label: "Research Papers", value: 12000, icon: BookOpen, suffix: "+" },
  { label: "Platform Deployments", value: 500, icon: Rocket, suffix: "+" },
  { label: "Countries Reached", value: 45, icon: Globe, suffix: "+" },
];

export function StatsSection() {
  return (
    <section className="py-20 md:py-32 bg-background border-y border-border/50">
      <div className="container-wide">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="group flex flex-col items-center sm:items-start text-center sm:text-left p-6 rounded-2xl bg-background-secondary/50 hover:bg-background-secondary transition-all duration-300 hover:shadow-md"
              >
                <div className="mb-6 p-3 rounded-xl bg-primary/10 group-hover:bg-primary/15 transition-colors">
                  <Icon className="w-7 h-7 text-primary" />
                </div>
                <div className="mb-3">
                  <AnimatedCounter
                    value={stat.value}
                    duration={2.5}
                    suffix={stat.suffix}
                  />
                </div>
                <p className="text-sm font-medium text-foreground-secondary">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
