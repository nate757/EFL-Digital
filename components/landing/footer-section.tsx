"use client";

import {
  ArrowUpRight,
  Github,
  Linkedin,
  Youtube,
  Twitter,
} from "lucide-react";
import { AnimatedWave } from "./animated-wave";

const footerLinks = {
  Company: [
    { name: "Home", href: "#" },
    { name: "About Us", href: "#about" },
    { name: "Our Process", href: "#how-it-works" },
    { name: "Portfolio", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ],

  Solutions: [
    { name: "Custom Software", href: "#services" },
    { name: "Web Development", href: "#services" },
    { name: "Mobile Applications", href: "#services" },
    { name: "UI/UX Design", href: "#services" },
    { name: "Business Systems", href: "#services" },
    { name: "Digital Solutions", href: "#services" },
  ],

  Resources: [
    { name: "How It Works", href: "#how-it-works" },
    { name: "Technologies", href: "#integrations" },
    { name: "Integrations", href: "#integrations" },
    { name: "Testimonials", href: "#TestimonialsSection" },
    { name: "Support", href: "#contact" },
  ],
};

const socialLinks = [
  {
    name: "LinkedIn",
    href: "#",
    icon: Linkedin,
  },
  {
    name: "GitHub",
    href: "#",
    icon: Github,
  },
  {
    name: "YouTube",
    href: "#",
    icon: Youtube,
  },
  {
    name: "X",
    href: "#",
    icon: Twitter,
  },
];

export function FooterSection() {
  return (
    <footer
      id="footer"
      className="relative border-t border-foreground/10"
    >
      {/* Animated wave background */}
      <div className="absolute inset-0 h-64 opacity-20 pointer-events-none overflow-hidden">
        <AnimatedWave />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12">

        {/* Main Footer */}
        <div className="py-16 lg:py-24">
          <div className="grid grid-cols-2 md:grid-cols-6 gap-12 lg:gap-8">

            {/* Brand / Company Info */}
            <div className="col-span-2">
              <a
                href="#"
                className="inline-flex items-center gap-2 mb-6"
              >
                <span className="text-2xl font-display">
                  EFL
                </span>

                <span className="text-xs text-muted-foreground font-mono">
                  TM
                </span>
              </a>

              <p className="text-muted-foreground leading-relaxed mb-8 max-w-xs">
                We design and build practical digital solutions
                that help businesses work smarter, operate
                efficiently, and grow.
              </p>

              {/* Social Links */}
              <div className="flex items-center gap-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon;

                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      className="
                        w-9 h-9
                        rounded-full
                        border border-foreground/10
                        flex items-center justify-center
                        text-muted-foreground
                        hover:text-foreground
                        hover:border-foreground/30
                        transition-all duration-200
                      "
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Link Columns */}
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <h3 className="text-sm font-medium mb-6">
                  {title}
                </h3>

                <ul className="space-y-4">
                  {links.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        className="
                          group
                          text-sm
                          text-muted-foreground
                          hover:text-foreground
                          transition-colors
                          inline-flex
                          items-center
                          gap-2
                        "
                      >
                        {link.name}

                        <ArrowUpRight
                          className="
                            w-3 h-3
                            opacity-0
                            -translate-x-1
                            group-hover:opacity-100
                            group-hover:translate-x-0
                            transition-all
                          "
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Contact Column */}
            <div>
              <h3 className="text-sm font-medium mb-6">
                Contact
              </h3>

              <div className="space-y-5">

                {/* Location */}
                {/* <div>
                  <p className="text-sm text-muted-foreground">
                    Addis Ababa
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Ethiopia
                  </p>
                </div> */}

                {/* Email */}
                <div>
                  <p className="text-xs text-muted-foreground mb-1">
                    Email
                  </p>

                  <a
                    href="mailto:hello@efldigitalsolutions.com"
                    className="
                      group
                      text-sm
                      text-foreground
                      inline-flex
                      items-center
                      gap-1
                      hover:opacity-70
                      transition-opacity
                    "
                  >
                    hello@efldigitalsolutions.com

                    <ArrowUpRight
                      className="
                        w-3 h-3
                        opacity-0
                        -translate-x-1
                        group-hover:opacity-100
                        group-hover:translate-x-0
                        transition-all
                      "
                    />
                  </a>
                </div>

                {/* Start a Project */}
                <a
                  href="#contact"
                  className="
                    group
                    inline-flex
                    items-center
                    gap-2
                    text-sm
                    text-foreground
                    hover:opacity-70
                    transition-opacity
                  "
                >
                  Start a project

                  <ArrowUpRight
                    className="
                      w-4 h-4
                      transition-transform
                      group-hover:translate-x-0.5
                      group-hover:-translate-y-0.5
                    "
                  />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className="
            py-8
            border-t border-foreground/10
            flex flex-col md:flex-row
            items-center
            justify-between
            gap-4
          "
        >
          {/* Copyright */}
          <p className="text-sm text-muted-foreground">
            © 2026 Efl Digital Solutions. All rights reserved.
          </p>

          {/* Legal Links + Status */}
          <div className="flex flex-wrap items-center justify-center gap-5 text-sm">

            <a
              href="#"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Privacy Policy
            </a>

            <a
              href="#"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Terms of Service
            </a>

            <a
              href="#"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Security
            </a>

            <span className="flex items-center gap-2 text-muted-foreground">
              <span className="w-2 h-2 rounded-full bg-green-500" />
              Available for new projects
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}