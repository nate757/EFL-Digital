"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { AnimatedTetrahedron } from "./animated-tetrahedron";

export function CtaSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (status === "success") return;

    const rect = e.currentTarget.getBoundingClientRect();

    setMousePosition({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setStatus("loading");

    // Stop the request if it takes longer than 10 seconds
    const controller = new AbortController();
    const timeout = setTimeout(() => {
      controller.abort();
    }, 10000);

    try {
      const res = await fetch("https://formspree.io/f/mkolaayl", {
        method: "POST",

        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),

        signal: controller.signal,
      });

      clearTimeout(timeout);

      if (res.ok) {
        setStatus("success");

        setFormData({
          name: "",
          email: "",
          message: "",
        });
      } else {
        const data = await res.json().catch(() => null);

        console.error("Formspree error:", data);

        setStatus("error");
      }
    } catch (err) {
      clearTimeout(timeout);

      if (err instanceof DOMException && err.name === "AbortError") {
        console.error("Formspree request timed out.");
      } else {
        console.error("Formspree Submission Error:", err);
      }

      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div
          className={`relative border transition-all duration-1000 ${
            status === "success"
              ? "border-emerald-500 bg-emerald-500/5 dark:bg-emerald-950/10 shadow-[0_0_50px_rgba(16,185,129,0.1)]"
              : "border-foreground"
          } ${
            isVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
          onMouseMove={handleMouseMove}
        >
          {/* Spotlight effect */}
          <div
            className={`absolute inset-0 pointer-events-none transition-opacity duration-700 ${
              status === "success" ? "opacity-0" : "opacity-10"
            }`}
            style={{
              background: `radial-gradient(
                600px circle at ${mousePosition.x}% ${mousePosition.y}%,
                rgba(0,0,0,0.15),
                transparent 40%
              )`,
            }}
          />

          <div className="relative z-10 px-8 lg:px-16 py-16 lg:py-24">
            <div className="flex flex-col lg:flex-row items-start justify-between gap-12 lg:gap-24">
              
              {/* Left content: Headline + Contact Form */}
              <div className="flex-1 w-full max-w-2xl">
                <h2
                  className={`text-4xl lg:text-6xl font-display tracking-tight mb-8 leading-[0.95] transition-colors duration-700 ${
                    status === "success"
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-foreground"
                  }`}
                >
                  {status === "success" ? (
                    <>
                      Project request received.
                      <br />
                      we are on it!
                    </>
                  ) : (
                    <>
                      Tell us what you need.
                      <br />
                      let's build something great?
                    </>
                  )}
                </h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div
                    className={`space-y-6 transition-all duration-700 ${
                      status === "success"
                        ? "opacity-40 pointer-events-none"
                        : "opacity-100"
                    }`}
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      
                      {/* Name Field */}
                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor="name"
                          className="text-xs uppercase font-mono tracking-wider text-muted-foreground"
                        >
                          Your Name
                        </label>

                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          disabled={status === "success"}
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="John Doe"
                          className="bg-transparent border border-foreground/20 rounded-lg p-3 text-sm focus:outline-none focus:border-foreground transition-colors"
                        />
                      </div>

                      {/* Email Field */}
                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor="email"
                          className="text-xs uppercase font-mono tracking-wider text-muted-foreground"
                        >
                          Email Address
                        </label>

                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          disabled={status === "success"}
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="john@example.com"
                          className="bg-transparent border border-foreground/20 rounded-lg p-3 text-sm focus:outline-none focus:border-foreground transition-colors"
                        />
                      </div>
                    </div>

                    {/* Message Field */}
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="message"
                        className="text-xs uppercase font-mono tracking-wider text-muted-foreground"
                      >
                        Project Details
                      </label>

                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={4}
                        disabled={status === "success"}
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="Tell us a little about your project, timeline, or idea..."
                        className="bg-transparent border border-foreground/20 rounded-lg p-3 text-sm focus:outline-none focus:border-foreground transition-colors resize-none"
                      />
                    </div>
                  </div>

                  {/* Submit and Feedback section */}
                  <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center gap-6">
                    
                    <Button
                      type="submit"
                      size="lg"
                      disabled={
                        status === "loading" || status === "success"
                      }
                      className={`px-8 h-14 text-base rounded-full group w-full sm:w-auto transition-all duration-500 ${
                        status === "success"
                          ? "bg-emerald-600 hover:bg-emerald-600 text-white cursor-not-allowed"
                          : "bg-foreground hover:bg-foreground/90 text-background"
                      }`}
                    >
                      {status === "loading" && "Sending Request..."}

                      {status === "success" && (
                        <span className="flex items-center gap-2">
                          Request Sent
                          <CheckCircle2 className="w-5 h-5 animate-bounce" />
                        </span>
                      )}

                      {status === "idle" && (
                        <>
                          Start building free
                          <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                        </>
                      )}

                      {status === "error" && "Try Submitting Again"}
                    </Button>

                    <div>
                      {status === "success" && (
                        <p className="text-sm font-mono text-emerald-600 dark:text-emerald-400 font-semibold animate-pulse">
                          ✓ Awesome! We have received your data and will review
                          it shortly.
                        </p>
                      )}

                      {status === "error" && (
                        <p className="text-sm font-mono text-destructive">
                          ✕ Failed to send. Please check network connection and
                          try again.
                        </p>
                      )}

                      {status === "idle" && (
                        <p className="text-xs text-muted-foreground font-mono">
                          No credit card required
                        </p>
                      )}
                    </div>
                  </div>
                </form>
              </div>

              {/* Right animation */}
              <div className="hidden lg:flex items-center justify-center w-[500px] h-[500px] -mr-16 sticky top-24 self-start">
                <AnimatedTetrahedron />
              </div>
            </div>
          </div>

          {/* Decorative corner lines */}
          <div className="absolute top-0 left-0 w-16 h-px bg-foreground/30" />
          <div className="absolute top-0 left-0 w-px h-16 bg-foreground/30" />
          <div className="absolute bottom-0 right-0 w-16 h-px bg-foreground/30" />
          <div className="absolute bottom-0 right-0 w-px h-16 bg-foreground/30" />
        </div>
      </div>
    </section>
  );
}