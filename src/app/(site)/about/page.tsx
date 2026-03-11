"use client";

import Image from "next/image";
import SectionReveal from "../../../components/SectionReveal";

const whyCards = [
  {
    title: "Product-Minded Development",
    description:
      "Because we build our own products, we treat your projects with the same rigorous standards for scalability, security, and market viability.",
  },
  {
    title: "Future-Proof Tech",
    description:
      "We don't rely on legacy systems. From intelligent data pipelines to seamless user interfaces, we deploy the modern stack your business needs to thrive.",
  },
  {
    title: "End-to-End Execution",
    description:
      "No fragmented teams. We handle the entire lifecycle—from the first line of code to server deployment and automated workflows.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-accent/5 blur-3xl" />
        <div className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-accent-purple/5 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 py-32">
          <div className="max-w-3xl animate-hero-in">
            <div className="mb-4 text-sm font-medium uppercase tracking-wider text-accent">
              About Us
            </div>
            <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Architecting the Intelligence{" "}
              <span className="gradient-text">of Tomorrow.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
              We don&apos;t just adapt to the future—we build it.
            </p>
          </div>
        </div>
      </section>

      {/* ── Our Story ── */}
      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="grid items-start gap-16 lg:grid-cols-2">
            <SectionReveal>
              <div>
                <h2 className="mb-2 text-sm font-medium uppercase tracking-wider text-accent">
                  Our Story
                </h2>
                <h3 className="text-3xl font-bold tracking-tight sm:text-4xl">
                  Born Product-First.{" "}
                  <span className="gradient-text">Evolved for Impact.</span>
                </h3>
              </div>
            </SectionReveal>

            <SectionReveal delay={0.15}>
              <div className="space-y-6 text-base leading-relaxed text-muted">
                <p>
                  At NeoNexus Innovations LLP, we believe that true digital
                  transformation happens at the intersection of raw
                  computational power and seamless human experience. Born as a
                  product-first technology company, our DNA is rooted in building
                  proprietary, scalable, and highly intelligent systems.
                </p>
                <p>
                  However, as the digital landscape evolved, so did our mission.
                  We realized that the same advanced architectures powering our
                  internal products could be leveraged to solve complex
                  challenges for businesses worldwide. Today, NeoNexus stands as
                  a dual-force engine: developing bleeding-edge tech products
                  while partnering with forward-thinking companies to deliver
                  custom AI, automation, and full-stack solutions.
                </p>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* ── Mission ── */}
      <section className="border-b border-border bg-surface/30">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <SectionReveal>
            <div className="glass-card relative overflow-hidden rounded-3xl p-12 sm:p-16">
              <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />
              <div className="relative z-10 mx-auto max-w-3xl text-center">
                <div className="mb-4 text-sm font-medium uppercase tracking-wider text-accent">
                  Our Mission
                </div>
                <p className="text-xl leading-relaxed text-foreground sm:text-2xl">
                  To bridge the gap between theoretical tech and real-world
                  application. We empower brands to{" "}
                  <span className="font-semibold text-accent">scale faster</span>,{" "}
                  <span className="font-semibold text-accent">operate smarter</span>,
                  and{" "}
                  <span className="font-semibold text-accent">dominate their markets</span>{" "}
                  through precision engineering and intelligent automation.
                </p>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* ── Why NeoNexus ── */}
      <section>
        <div className="mx-auto max-w-7xl px-6 py-24">
          <SectionReveal>
            <div className="mb-16 text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Why <span className="gradient-text">NeoNexus?</span>
              </h2>
            </div>
          </SectionReveal>

          <div className="grid gap-8 md:grid-cols-3">
            {whyCards.map((card, i) => (
              <SectionReveal key={card.title} delay={i * 0.15}>
                <div className="glass-card group rounded-2xl p-8 transition-all hover:border-accent/20">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-sm font-bold text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 className="mb-3 text-xl font-semibold">{card.title}</h3>
                  <p className="text-sm leading-relaxed text-muted">
                    {card.description}
                  </p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Leadership Profiles ── */}
      <section className="border-t border-border bg-surface/30">
        <div className="mx-auto max-w-7xl px-6 py-24 space-y-10">
          <SectionReveal>
            <div className="flex flex-col items-start gap-8 border-b border-border pb-10 md:flex-row md:items-center">
              <div className="relative h-32 w-32 overflow-hidden rounded-2xl border border-border bg-surface">
                <Image
                  src="/images/user.svg"
                  alt="Portrait placeholder for Mohsin Sir, CEO of NeoNexus"
                  fill
                  className="object-contain p-4"
                />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                  CEO
                </p>
                <h2 className="mt-1 text-2xl font-semibold tracking-tight">
                  Mohsin Shaikh
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
                  Sets the long-term vision for NeoNexus, aligning product innovation,
                  partnerships, and market strategy so every initiative compounds toward
                  a unified roadmap.
                </p>
              </div>
            </div>
          </SectionReveal>

          <SectionReveal>
            <div className="flex flex-col items-start gap-8 border-b border-border pb-10 md:flex-row md:items-center">
              <div className="relative h-32 w-32 overflow-hidden rounded-2xl border border-border bg-surface">
                <Image
                  src="/images/user.svg"
                  alt="Portrait placeholder for Abdulla Sir, COO of NeoNexus"
                  fill
                  className="object-contain p-4"
                />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                  COO
                </p>
                <h2 className="mt-1 text-2xl font-semibold tracking-tight">
                  Abdullah Shaikh
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
                  Oversees daily operations and delivery, ensuring that projects run smoothly,
                  processes stay efficient, and every client engagement lands with precision.
                </p>
              </div>
            </div>
          </SectionReveal>

          <SectionReveal>
            <div className="flex flex-col items-start gap-8 border-b border-border pb-10 md:flex-row md:items-center">
              <div className="relative h-32 w-32 overflow-hidden rounded-2xl border border-border bg-surface">
                <Image
                  src="/images/user.svg"
                  alt="Portrait placeholder for Suvam Das, CTO of NeoNexus"
                  fill
                  className="object-contain p-4"
                />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                  CTO
                </p>
                <h2 className="mt-1 text-2xl font-semibold tracking-tight">
                  Suvam Das
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
                  Leads the technical architecture behind Axiom and the wider product suite,
                  translating complex business problems into robust, scalable engineering systems.
                </p>
              </div>
            </div>
          </SectionReveal>

          <SectionReveal>
            <div className="flex flex-col items-start gap-8 md:flex-row md:items-center">
              <div className="relative h-32 w-32 overflow-hidden rounded-2xl border border-border bg-surface">
                <Image
                  src="/images/user.svg"
                  alt="Portrait placeholder for Ayesha, HR Head at NeoNexus"
                  fill
                  className="object-contain p-4"
                />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                  HR Head
                </p>
                <h2 className="mt-1 text-2xl font-semibold tracking-tight">
                  Ayesha Bhuniya
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
                  Builds and nurtures the culture at NeoNexus, focusing on people, growth,
                  and structured hiring so the team can operate at it's best.
                </p>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
