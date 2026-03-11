"use client";

import Link from "next/link";
import Image from "next/image";
import SectionReveal from "../../../components/SectionReveal";

const services = [
  {
    id: "ai",
    number: "01",
    title: "AI & Automation Solutions",
    tagline: "Stop doing manual work. Let intelligent systems handle the heavy lifting.",
    description:
      "We design custom automation ecosystems that integrate seamlessly into your daily operations. Whether it's deploying Agentic AI for context-aware customer support, integrating robust LLMs into your existing software, or building complex, low-code data workflows, we turn bottlenecks into automated pipelines.",
    capabilities: [
      "Workflow Automations",
      "Custom LLM Integrations",
      "Smart Data Processing",
      "Conversational AI Agents",
    ],
  },
  {
    id: "web",
    number: "02",
    title: "End-to-End Web Development",
    tagline: "High-performance web applications built for scale and speed.",
    description:
      "A website should be more than a digital brochure; it should be a dynamic engine for your business. We architect secure, full-stack web platforms tailored specifically to your operational needs. Using modern frameworks and cinematic UI/UX principles, we ensure your digital presence is both visually striking and technically flawless.",
    capabilities: [
      "Custom SaaS Platforms",
      "Corporate Web Applications",
      "Dashboard & Admin Panels",
      "API Architecture",
    ],
  },
  {
    id: "mobile",
    number: "03",
    title: "Mobile App Development",
    tagline: "Your business, in the palm of their hands.",
    description:
      "We build native and cross-platform mobile applications that offer uncompromising performance and intuitive user experiences. Whether you are launching a new consumer app or an internal enterprise tool, our mobile solutions are designed to engage users and retain them.",
    capabilities: [
      "iOS & Android App Development",
      "Cross-Platform Solutions",
      "UI/UX Mobile Design",
      "API Integration",
    ],
  },
  {
    id: "products",
    number: "04",
    title: "Proprietary NeoNexus Products",
    tagline: "Innovation engineered in-house.",
    description:
      "As a product-based company, we are continuously developing our own suite of tools designed to push the boundaries of what's possible in the tech space. Our products are built with the same enterprise-grade standards we apply to every client solution.",
    capabilities: [],
    ctaLabel: "View Our Products",
    ctaHref: "/products",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-accent-purple/5 blur-3xl" />
        <div className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-accent/5 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 py-32">
          <div className="max-w-3xl animate-hero-in">
            <div className="mb-4 text-sm font-medium uppercase tracking-wider text-accent">
              Services
            </div>
            <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Comprehensive Digital{" "}
              <span className="gradient-text">Engineering.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
              From intelligent algorithms to pixel-perfect interfaces, we
              engineer solutions that drive measurable growth.
            </p>
          </div>
        </div>
      </section>

      {/* ── Service Blocks ── */}
      {services.map((service, i) => (
        <section
          key={service.id}
          id={service.id}
          className={`border-b border-border ${
            i % 2 === 0 ? "bg-surface/30" : ""
          }`}
        >
          <div className="mx-auto max-w-7xl px-6 py-24">
            <div className="grid items-start gap-16 lg:grid-cols-2">
              {/* Text side */}
              <SectionReveal>
                <div className={i % 2 !== 0 ? "lg:order-2" : ""}>
                  <span className="mb-2 block font-mono text-sm text-accent/60">
                    {service.number}
                  </span>
                  <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                    {service.title}
                  </h2>
                  <p className="mt-4 text-lg font-medium text-accent/80">
                    {service.tagline}
                  </p>
                  <p className="mt-6 leading-relaxed text-muted">
                    {service.description}
                  </p>

                  {service.capabilities.length > 0 && (
                    <div className="mt-8">
                      <h4 className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted">
                        Capabilities
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {service.capabilities.map((cap) => (
                          <span
                            key={cap}
                            className="rounded-full border border-border bg-surface/60 px-4 py-1.5 text-sm text-foreground"
                          >
                            {cap}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {service.ctaHref && (
                    <Link
                      href={service.ctaHref}
                      className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-accent/80"
                    >
                      {service.ctaLabel}
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                      </svg>
                    </Link>
                  )}
                </div>
              </SectionReveal>

              {/* Visual */}
              <SectionReveal delay={0.2}>
                <div
                  className={`glass-card relative aspect-[4/3] overflow-hidden rounded-2xl ${
                    i % 2 !== 0 ? "lg:order-1" : ""
                  }`}
                >
                  <Image
                    src={`/images/service-${service.id}.svg`}
                    alt={service.title}
                    fill
                    className="object-contain p-4"
                  />
                </div>
              </SectionReveal>
            </div>
          </div>
        </section>
      ))}

      {/* ── CTA ── */}
      <section>
        <div className="mx-auto max-w-7xl px-6 py-24">
          <SectionReveal>
            <div className="glass-card glow-accent relative overflow-hidden rounded-3xl p-12 text-center sm:p-16">
              <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />
              <div className="relative z-10">
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                  Have a Complex Challenge?
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-muted">
                  Tell us about your project and let our engineering team design
                  the architecture to solve it.
                </p>
                <Link
                  href="/connect"
                  className="glow-accent mt-8 inline-block rounded-lg bg-accent px-8 py-3.5 text-sm font-semibold text-white transition-all hover:bg-accent/90"
                >
                  Start the Conversation
                </Link>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
