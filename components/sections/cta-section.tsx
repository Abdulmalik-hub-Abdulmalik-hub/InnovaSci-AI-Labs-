import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const benefits = [
  "Access to all 6 platforms",
  "Premium support & training",
  "Custom integrations",
  "Dedicated account manager",
];

export function CTASection() {
  return (
    <section className="py-20 md:py-32 bg-background relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 -left-48 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float delay-200" />
      </div>

      <div className="container-wide relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-balance">
            Ready to Transform
            <br />
            <span className="gradient-text">Scientific Research?</span>
          </h2>

          <p className="text-xl text-foreground-secondary mb-12 max-w-2xl mx-auto leading-relaxed">
            Join thousands of researchers and institutions using InnovaSci to accelerate discovery and advance scientific education globally.
          </p>

          {/* Benefits Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12 max-w-2xl mx-auto">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center justify-center sm:justify-start gap-3 text-foreground-secondary">
                <Check className="w-5 h-5 text-accent flex-shrink-0" />
                <span className="text-sm md:text-base">{benefit}</span>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link href="/contact">
              <Button
                size="lg"
                className="group bg-gradient-to-r from-primary via-blue-600 to-accent text-white text-base md:text-lg px-8 py-6 h-auto rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Get Started Now
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="/about">
              <Button
                size="lg"
                variant="outline"
                className="text-base md:text-lg px-8 py-6 h-auto rounded-full border-2"
              >
                Learn More
              </Button>
            </Link>
          </div>

          {/* Trust statement */}
          <p className="text-sm text-foreground-secondary">
            No credit card required. Free trial available for all institutions.
          </p>
        </div>
      </div>
    </section>
  );
}
