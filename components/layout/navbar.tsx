"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X, Zap, ChevronDown, Sparkles, BookOpen, Users, Target, Mail } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const navigation = [
  { name: "Home", href: "/" },
  {
    name: "Products",
    href: "/products",
    submenu: [
      { name: "Open Academy", href: "/products/academy", icon: BookOpen },
      { name: "Open University", href: "/products/university", icon: Users },
      { name: "Smart CBT", href: "/products/smart-cbt", icon: Sparkles },
    ],
  },
  {
    name: "Resources",
    href: "#resources",
    submenu: [
      { name: "Research", href: "/research", icon: Target },
      { name: "Blog", href: "/blog", icon: BookOpen },
      { name: "Documentation", href: "/docs", icon: BookOpen },
    ],
  },
  { name: "About", href: "/about" },
  { name: "Careers", href: "/careers" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "glass elevated shadow-md border-b border-border/50"
          : "border-b border-border/30 bg-background/80 backdrop-blur-sm"
      )}
    >
      <nav className="container-wide flex items-center justify-between py-3 md:py-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center shadow-glow group-hover:shadow-glow-lg transition-all duration-300">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-bold tracking-tight">InnovaSci</span>
            <span className="text-xs text-muted-foreground -mt-1">AI Labs</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-1">
          {navigation.map((item) => (
            <div
              key={item.name}
              className="relative group"
              onMouseEnter={() => setActiveSubmenu(item.name)}
              onMouseLeave={() => setActiveSubmenu(null)}
            >
              <Link
                href={item.href}
                className={cn(
                  "px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 flex items-center gap-1",
                  pathname === item.href
                    ? "text-primary"
                    : "text-foreground-secondary hover:text-foreground"
                )}
              >
                {item.name}
                {"submenu" in item && (
                  <ChevronDown className="w-4 h-4 transition-transform duration-200 group-hover:rotate-180" />
                )}
              </Link>

              {/* Mega Menu */}
              {"submenu" in item && item.submenu && (
                <div className="absolute left-0 top-full pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <div className="glass rounded-xl shadow-lg border border-border/50 p-4 min-w-[240px]">
                    <div className="space-y-2">
                      {item.submenu.map((subitem) => {
                        const Icon = subitem.icon;
                        return (
                          <Link
                            key={subitem.name}
                            href={subitem.href}
                            className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-secondary transition-colors duration-200"
                          >
                            <Icon className="w-4 h-4 text-primary" />
                            <span className="text-sm font-medium">{subitem.name}</span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <Link href="/login">
            <Button
              variant="ghost"
              size="sm"
              className="hover:bg-primary/10 hover:text-primary"
            >
              Sign In
            </Button>
          </Link>
          <Link href="/contact">
            <Button
              size="sm"
              className="bg-gradient-to-r from-primary via-blue-600 to-accent text-white shadow-md hover:shadow-lg"
            >
              Get Started
            </Button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 text-foreground"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden animate-slide-down glass border-t border-border/50">
          <div className="container-wide py-4 space-y-2">
            {navigation.map((item) => (
              <div key={item.name}>
                <Link
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "block px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200",
                    pathname === item.href
                      ? "text-primary bg-primary/10"
                      : "text-foreground-secondary hover:text-foreground hover:bg-secondary"
                  )}
                >
                  {item.name}
                </Link>
                {"submenu" in item && item.submenu && (
                  <div className="ml-2 mt-1 pl-2 border-l border-border/50 space-y-1">
                    {item.submenu.map((subitem) => (
                      <Link
                        key={subitem.name}
                        href={subitem.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="block px-3 py-2 text-xs text-foreground-secondary hover:text-foreground hover:bg-secondary rounded transition-colors"
                      >
                        {subitem.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="flex gap-3 pt-4 border-t border-border/50 mt-4">
              <Link href="/login" className="flex-1">
                <Button variant="outline" className="w-full">
                  Sign In
                </Button>
              </Link>
              <Link href="/contact" className="flex-1">
                <Button className="w-full bg-gradient-to-r from-primary to-accent">
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
