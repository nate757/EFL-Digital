"use client";

import { useState, useEffect } from "react";
import Link from "next/link"; // Fixed: Imported the correct Next.js Link router component
import { Button } from "@/components/ui/button";
import { Menu, X, ArrowRight } from "lucide-react"; // Combined Lucide imports cleanly

const navLinks = [
  { name: "Services", href: "#features" },
  { name: "Process", href: "#how-it-works" },
  { name: "Industries", href: "#developers" },
  { name: "Testimonials", href: "#TestimonialsSection" },
];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed z-50 transition-all duration-500 ${
        isScrolled 
          ? "top-4 left-4 right-4" 
          : "top-0 left-0 right-0"
      }`}
    >
      <nav 
        className={`mx-auto transition-all duration-500 w-full ${
          isScrolled || isMobileMenuOpen
            ? "bg-background/80 backdrop-blur-xl border border-foreground/10 rounded-2xl shadow-lg max-w-[1200px]"
            : "bg-transparent max-w-[1400px]"
        }`}
      >
        <div 
          className={`flex items-center justify-between transition-all duration-500 px-6 lg:px-8 ${
            isScrolled ? "h-14" : "h-20"
          }`}
        >
          {/* Logo */}
          <Link href="#" className="flex items-center gap-3 group"> 
            <img
              src="/EFL_Digital_Solutions_Navigation_Logo.svg"
              alt="EFL logo"
              className={`h-8 transition-all duration-500 ${isScrolled ? "h-7" : "h-8"}`}
            />
            <span className={`text-muted-foreground font-mono transition-all duration-500 ${isScrolled ? "text-[10px] mt-0.5" : "text-xs mt-1"}`}>
              TM
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link 
                key={link.href} 
                href={link.href} 
                className="text-sm font-medium hover:text-foreground/80 transition-colors"
              >
                {link.name} {/* Fixed: Using link.name from your data array */}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <Button
              asChild
              size="lg"
              className="bg-foreground hover:bg-foreground/90 text-background px-8 h-14 text-base rounded-full group"
            >
              <Link href="#contact">
                Start a project
                <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-foreground"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu - Full Screen Overlay */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-foreground/5 bg-background transition-all duration-500 flex flex-col p-6 space-y-4 rounded-b-2xl">
            <div className="flex flex-col gap-4 text-base font-medium">
              {navLinks.map((link) => (
                <Link 
                  key={link.href} 
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="hover:text-foreground/80 transition-colors"
                >
                  {link.name} {/* Fixed: Using link.name here too */}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
