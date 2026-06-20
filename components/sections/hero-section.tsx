"use client";

import Link from "next/link";
import { ArrowRight, Zap, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function HeroSection() {
  return (
    <section className="relative min-h-screen pt-24 md:pt-32 pb-12 md:pb-20 flex items-center overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 z-0">
        {/* Main gradient background */}
        <div className="absolute inset-0 surface-gradient-dark" />

        {/* Animated orbs */}
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary/15 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-accent/15 rounded-full blur-3xl animate-float delay-200" />
        <div className="absolute top-1/2 right-1/5 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-float delay-400" />

        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: `
              linear-gradient(0deg, transparent 24%, rgba(109, 40, 217, 0.05) 25%, rgba(109, 40, 217, 0.05) 26%, transparent 27%, transparent 74%, rgba(109, 40, 217, 0.05) 75%, rgba(109, 40, 217, 0.05) 76%, transparent 77%, transparent),
              linear-gradient(90deg, transparent 24%, rgba(109, 40, 217, 0.05) 25%, rgba(109, 40, 217, 0.05) 26%, transparent 27%, transparent 74%, rgba(109, 40, 217, 0.05) 75%, rgba(109, 40, 217, 0.05) 76%, transparent 77%, transparent)
            `,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Content */}
      <div className="container-wide relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div className="mb-8 flex justify-center md:justify-start">
            <Badge
              variant="outline"
              className="px-4 py-2 text-sm font-medium rounded-full border-primary/30 bg-primary/5 hover:bg-primary/10 transition-colors"
            >
              <Zap className="w-3.5 h-3.5 mr-2 text-primary" />
              Pioneering the Future of Scientific Research
            </Badge>
          </div>

          {/* Main heading */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight text-balance">
            <span className="gradient-text">Intelligence</span>
            <br />
            <span className="text-foreground">at the Speed of</span>
            <br />
            <span className="gradient-text">Science</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-foreground-secondary mb-12 max-w-3xl leading-relaxed text-balance">
            Empowering the next era of discovery by integrating precision-engineered AI with empirical scientific research. Access 6+ platforms spanning virtual labs, advanced learning, and research acceleration.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-16">
            <Link href="/products">
              <Button
                size="lg"
                className="group bg-gradient-to-r from-primary via-blue-600 to-accent text-white text-base md:text-lg px-8 py-6 h-auto rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Explore Products
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="#demo">
              <Button
                size="lg"
                variant="outline"
                className="group text-base md:text-lg px-8 py-6 h-auto rounded-full border-2"
              >
                <Play className="w-5 h-5 mr-2" />
                Watch Demo
              </Button>
            </Link>
          </div>

          {/* Trust badges */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 pt-8 border-t border-border/30">
            <div className="text-sm text-foreground-secondary font-medium">Trusted by:</div>
            <div className="flex gap-8 text-foreground-secondary text-sm font-medium">
              <div>2000+ Researchers</div>
              <div>•</div>
              <div>500+ Deployments</div>
              <div>•</div>
              <div>45+ Countries</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-primary/40 flex justify-center pt-2">
          <div className="w-1 h-2 bg-primary rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
}
