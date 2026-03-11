"use client";

import Link from "next/link";
import SectionReveal from "../../components/SectionReveal";
import HeroBackground from "../../components/HeroBackground";

const serviceCards = [
  {
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 0 1-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 0 1 4.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0 1 12 15a9.065 9.065 0 0 0-6.23.693L5 14.5m14.8.8 1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0 1 12 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
      </svg>
    ),
    title: "AI & Automation",
    description:
      "Replace operational bottlenecks with seamless, automated ecosystems powered by LLMs, conversational agents, and data-driven workflows.",
  },
  {
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0 0 21 18V6a2.25 2.25 0 0 0-2.25-2.25H5.25A2.25 2.25 0 0 0 3 6v12a2.25 2.25 0 0 0 2.25 2.25z" />
      </svg>
    ),
    title: "Web Development",
    description:
      "High-performance, responsive web platforms and custom SaaS applications built with modern frameworks and cinematic UI/UX principles.",
  },
  {
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 0 0 6 3.75v16.5a2.25 2.25 0 0 0 2.25 2.25h7.5A2.25 2.25 0 0 0 18 20.25V3.75a2.25 2.25 0 0 0-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
      </svg>
    ),
    title: "Mobile App Development",
    description:
      "Native and cross-platform mobile applications with uncompromising performance and intuitive user experiences across iOS and Android.",
  },
];

const valueProps = [
  {
    title: "Product-Led Innovation",
    description:
      "We don't just write code; we build scalable, proprietary tech products. That same rigorous, product-first mindset is injected into every client solution we architect.",
  },
  {
    title: "Full-Stack Mastery",
    description:
      "Delivering high-performance, responsive web platforms and native mobile applications tailored perfectly to your operational needs.",
  },
  {
    title: "Intelligent Automation",
    description:
      "We replace operational bottlenecks with seamless, automated ecosystems—integrating LLMs, conversational agents, and data-driven workflows directly into your business logic.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ── Hero Section ── */}
      <section className="relative flex min-h-[90vh] items-center overflow-hidden">
        <HeroBackground />

        {/* Gradient overlays */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/60 via-transparent to-background" />
        <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-accent/5 blur-3xl" />
        <div className="pointer-events-none absolute -right-40 bottom-20 h-96 w-96 rounded-full bg-accent-purple/5 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 py-32">
          <div className="max-w-3xl animate-hero-in">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-4 py-1.5 text-xs font-medium text-muted backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
              NeoNexus Innovations LLP
            </div>

            <h1 className="text-5xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
              Innovate Your Future{" "}
              <span className="gradient-text">with AI.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
              We architect intelligent products and engineer custom, full-stack
              solutions. From seamless web and mobile applications to advanced
              workflow automations, we build the digital infrastructure of
              tomorrow.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/products"
                className="rounded-lg border border-border bg-surface/60 px-6 py-3 text-sm font-semibold text-foreground backdrop-blur-sm transition-all hover:border-accent/40 hover:bg-surface"
              >
                Explore Our Products
              </Link>
              <Link
                href="/connect"
                className="glow-accent rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-accent/90 hover:shadow-xl hover:shadow-accent/20"
              >
                Partner With Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── About Snapshot ── */}
      <section className="border-t border-border bg-surface/30">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <SectionReveal>
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Built at the Intersection of{" "}
                <span className="gradient-text">Power &amp; Experience</span>
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-muted">
                NeoNexus Innovations LLP is a product-first technology company
                that builds proprietary, scalable, and intelligent systems. We
                leverage the same advanced architectures powering our internal
                products to solve complex challenges for businesses worldwide —
                delivering custom AI, automation, and full-stack solutions.
              </p>
              <Link
                href="/about"
                className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-accent/80"
              >
                Learn more about us
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                </svg>
              </Link>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* ── Value Proposition ── */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <SectionReveal>
            <div className="mb-16 text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Precision Engineering.{" "}
                <span className="gradient-text">Intelligent Execution.</span>
              </h2>
            </div>
          </SectionReveal>

          <div className="grid gap-8 md:grid-cols-3">
            {valueProps.map((prop, i) => (
              <SectionReveal key={prop.title} delay={i * 0.15}>
                <div className="glass-card group rounded-2xl p-8 transition-all hover:border-accent/20">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-sm font-bold text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 className="mb-3 text-xl font-semibold">{prop.title}</h3>
                  <p className="text-sm leading-relaxed text-muted">
                    {prop.description}
                  </p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Service Highlights ── */}
      <section className="border-t border-border bg-surface/30">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <SectionReveal>
            <div className="mb-16">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                What We <span className="gradient-text">Build</span>
              </h2>
              <p className="mt-4 max-w-2xl text-lg text-muted">
                From intelligent algorithms to pixel-perfect interfaces, we
                engineer solutions that drive measurable growth.
              </p>
            </div>
          </SectionReveal>

          <div className="grid gap-8 md:grid-cols-3">
            {serviceCards.map((card, i) => (
              <SectionReveal key={card.title} delay={i * 0.12}>
                <div className="glass-card group flex flex-col rounded-2xl p-8 transition-all hover:border-accent/20">
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors group-hover:bg-accent/20">
                    {card.icon}
                  </div>
                  <h3 className="mb-3 text-xl font-semibold">{card.title}</h3>
                  <p className="flex-1 text-sm leading-relaxed text-muted">
                    {card.description}
                  </p>
                  <Link
                    href="/services"
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent/80"
                  >
                    Learn more
                    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                    </svg>
                  </Link>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <SectionReveal>
            <div className="glass-card glow-accent relative overflow-hidden rounded-3xl p-12 text-center sm:p-16">
              <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-accent-purple/10 blur-3xl" />
              <div className="relative z-10">
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                  Ready to Build the Future?
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-muted">
                  Let&apos;s discuss how NeoNexus can accelerate your digital
                  transformation with precision engineering and intelligent
                  automation.
                </p>
                <Link
                  href="/connect"
                  className="glow-accent mt-8 inline-block rounded-lg bg-accent px-8 py-3.5 text-sm font-semibold text-white transition-all hover:bg-accent/90"
                >
                  Initialize Project
                </Link>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
