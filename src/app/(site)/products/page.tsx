import Link from "next/link";
import Image from "next/image";
import SectionReveal from "../../../components/SectionReveal";

const products = [
  {
    name: "Axiom",
    tagline: "Multimodal AI Automation Core",
    description:
      "Axiom is the central AI engine of NeoNexus — a multimodal intelligence layer that orchestrates every automation across our product ecosystem. It securely connects data, workflows, and agents to deliver reliable, scalable decision-making for real-world operations.",
    features: [
      "Unified AI layer powering all NeoNexus products",
      "Multimodal intelligence across text, data, and more",
      "Configurable automation for diverse business workflows",
      "Enterprise-ready security and reliability",
    ],
    image: "/images/axiom.png",
    imageAlt: "Axiom multimodal AI core illustration",
  },
  {
    name: "Orion",
    tagline: "Stock Intelligence & Report Automation",
    description:
      "Orion, powered by Axiom, is an intelligent stock insights and automation platform. Users explore listed stocks, generate detailed and summary reports on demand, and receive podcast-style breakdowns that help them make informed decisions and manage their portfolio with confidence.",
    features: [
      "On-demand detailed and summary stock reports",
      "AI‑generated podcast-style briefings for each stock",
      "Portfolio tracking with scheduled quarterly updates",
      "Timely notifications on WhatsApp and within the platform",
    ],
    image: "/images/product-neosight.jpeg",
    imageAlt: "Orion stock intelligence dashboard illustration",
  },
  {
    name: "Sentinal",
    tagline: "AI-Powered School Automation",
    description:
      "Sentinal, powered by Axiom, is a school automation platform designed to streamline every operational touchpoint. From student onboarding and admissions workflows to fee reminders and routine communication, Sentinal reduces manual work and keeps administration, staff, and parents in sync.",
    features: [
      "Automated student onboarding and admission workflows",
      "Smart notifications to parents for fees and updates",
      "Task and workflow automation for school staff",
      "Centralized operations dashboard for school management",
    ],
    image: "/images/about-team.jpeg",
    imageAlt: "Sentinal school automation platform illustration",
  },
  {
    name: "Tabio",
    tagline: "Smart Ordering & Operations Analytics",
    description:
      "Our Tabio platform, powered by Axiom, reimagines ordering and operations for modern dining. Guests scan a QR code to access the menu and place orders directly, while restaurants gain a live dashboard with order flows, inventory insights, and customer behavior analytics.",
    features: [
      "QR code menu access and digital ordering",
      "Real-time order stream to the Tabio dashboard",
      "Inventory and performance insights for popular items",
      "Customer and visit analytics to understand loyalty",
    ],
    image: "/images/product-neoflow.svg",
    imageAlt: "Tabio QR ordering and analytics illustration",
  },
] as const;

export default function ProductsPage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-accent/5 blur-3xl" />
        <div className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-accent-purple/5 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 py-32">
          <div className="max-w-3xl animate-hero-in">
            <div className="mb-4 text-sm font-medium uppercase tracking-wider text-accent">
              Products
            </div>
            <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Innovation Engineered{" "}
              <span className="gradient-text">In-House.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
              Our proprietary product suite pushes the boundaries of what&apos;s
              possible — built with the same enterprise-grade standards we bring
              to every client engagement.
            </p>
          </div>
        </div>
      </section>

      {/* ── Product Blocks ── */}
      {products.map((product, index) => (
        <section
          key={product.name}
          className={`border-b border-border ${
            index % 2 === 0 ? "bg-surface/30" : ""
          }`}
        >
          <div className="mx-auto max-w-7xl px-6 py-24">
            <div className="grid items-center gap-16 lg:grid-cols-2">
              {/* Text */}
              <SectionReveal>
                <div className={index % 2 !== 0 ? "lg:order-2" : ""}>
                  <div className="mb-4 flex items-center gap-3">
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                      {product.name}
                    </h2>
                  </div>
                  <p className="text-lg font-medium text-accent/80">
                    {product.tagline}
                  </p>
                  <p className="mt-6 leading-relaxed text-muted">
                    {product.description}
                  </p>

                  <div className="mt-8 space-y-3">
                    {product.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-start gap-3 text-sm text-muted"
                      >
                        <svg
                          className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="m4.5 12.75 6 6 9-13.5"
                          />
                        </svg>
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>
              </SectionReveal>

              {/* Visual placeholder */}
              <SectionReveal delay={0.2}>
                <div
                  className={`glass-card relative aspect-[4/3] overflow-hidden rounded-2xl ${
                    index % 2 !== 0 ? "lg:order-1" : ""
                  }`}
                >
                  <Image
                    src={product.image}
                    alt={product.imageAlt}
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
              <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent-purple/10 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />
              <div className="relative z-10">
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                  Interested in Our Products?
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-muted">
                  Whether you want early access to our beta tools or want to
                  discuss enterprise licensing, our team is ready to connect.
                </p>
                <Link
                  href="/connect"
                  className="glow-accent mt-8 inline-block rounded-lg bg-accent px-8 py-3.5 text-sm font-semibold text-white transition-all hover:bg-accent/90"
                >
                  Request Access
                </Link>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}

