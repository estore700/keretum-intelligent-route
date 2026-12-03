import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  BrainCircuit,
  Building2,
  Check,
  Compass,
  Link2,
  Menu,
  Network,
  Package,
  Route,
  Scale,
  ShieldCheck,
  Ship,
  Sparkles,
  Store,
  Truck,
  UsersRound,
  Workflow,
  X,
  type LucideIcon,
} from "lucide-react";

import { KERETUM_LINKS, KERETUM_PAYMENT_POLICY } from "@/lib/keretum-config";

type Pillar = {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
  accent: "teal" | "amber" | "graphite";
};

const navigation = [
  { label: "Home", href: "#home" },
  { label: "About KERETUM", href: "#about" },
  { label: "Platform", href: "#platform" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "FAQ", href: "#faq" },
];

const pillars: Pillar[] = [
  {
    id: "smart-matching",
    number: "01",
    title: "Smart Matching",
    description:
      "Intelligent connections between relevant logistics opportunities and available service providers, helping participants discover suitable matches more efficiently.",
    icon: Link2,
    accent: "teal",
  },
  {
    id: "smart-marketplace",
    number: "02",
    title: "Smart Marketplace",
    description:
      "A connected logistics marketplace that makes it easier to discover opportunities, services and business relationships within the logistics ecosystem.",
    icon: Store,
    accent: "amber",
  },
  {
    id: "titi-ai-pillar",
    number: "03",
    title: "Titi AI",
    description:
      "KERETUM’s intelligent AI assistant helps users navigate the platform, access relevant assistance and make better use of available capabilities.",
    icon: BrainCircuit,
    accent: "graphite",
  },
  {
    id: "trust-engine",
    number: "04",
    title: "Trust Engine",
    description:
      "Trust-oriented platform capabilities designed to support confidence, accountability and more dependable interactions between participating users.",
    icon: ShieldCheck,
    accent: "teal",
  },
  {
    id: "cargobooks",
    number: "05",
    title: "CargoBooks",
    description:
      "An intelligent logistics record-management capability that helps users organise and manage relevant operational and business records.",
    icon: BookOpen,
    accent: "amber",
  },
];

const steps = [
  {
    number: "01",
    title: "Join KERETUM",
    description: "Access the platform and establish your workspace.",
    icon: UsersRound,
  },
  {
    number: "02",
    title: "Discover Opportunities",
    description: "Explore relevant logistics opportunities and connections.",
    icon: Compass,
  },
  {
    number: "03",
    title: "Connect Intelligently",
    description: "Use Smart Matching and the Smart Marketplace to discover suitable connections.",
    icon: Network,
  },
  {
    number: "04",
    title: "Manage Operations",
    description: "Organise relevant activities and records with available platform tools.",
    icon: Workflow,
  },
  {
    number: "05",
    title: "Move Forward",
    description: "Build better-organised logistics relationships and business operations.",
    icon: ArrowUpRight,
  },
];

const audiences = [
  { label: "Shippers and cargo owners", icon: Package },
  { label: "Haulage and transport operators", icon: Truck },
  { label: "Fleet owners and logistics businesses", icon: Building2 },
  { label: "Logistics professionals", icon: Route },
  { label: "Businesses seeking smarter logistics coordination", icon: Ship },
];

const principles = [
  "Intelligent connections",
  "Better-organised logistics activities",
  "Connected marketplace capabilities",
  "AI-assisted platform support",
  "Trust-oriented interactions",
  "Centralised operational workspace",
];

const faqItems = [
  {
    question: "What is KERETUM?",
    answer:
      "KERETUM is an intelligent logistics technology platform that brings connected tools, trusted connections and operational capabilities together for the logistics ecosystem.",
  },
  {
    question: "Who can use KERETUM?",
    answer:
      "KERETUM is designed for shippers and cargo owners, transport operators, fleet owners, logistics businesses, logistics professionals and businesses seeking smarter logistics coordination.",
  },
  {
    question: "What is Smart Matching?",
    answer:
      "Smart Matching helps connect relevant logistics opportunities with available service providers so participants can discover suitable matches more efficiently.",
  },
  {
    question: "What is the Smart Marketplace?",
    answer:
      "The Smart Marketplace is a connected place to discover logistics opportunities, services and business relationships within the wider logistics ecosystem.",
  },
  {
    question: "What is Titi AI?",
    answer:
      "Titi AI is KERETUM’s AI assistant, designed to help users navigate the platform, access assistance and make better use of its connected logistics capabilities.",
  },
  {
    question: "What is CargoBooks?",
    answer:
      "CargoBooks is an intelligent logistics record-management capability that helps users organise and manage relevant operational and business records.",
  },
  {
    question: "Does KERETUM handle freight payments or escrow?",
    answer: `KERETUM’s revenue model is based on ${KERETUM_PAYMENT_POLICY.revenueModel}. Freight and escrow payments are handled separately by the relevant parties, ${KERETUM_PAYMENT_POLICY.externalPaymentsBoundary}. KERETUM does not receive or hold freight or escrow funds.`,
  },
  {
    question: "How do I access my KERETUM workspace?",
    answer:
      "Use the Access Your Workspace button. Its destination is a clearly marked integration placeholder and will be connected to the existing KERETUM platform access entry point when the landing page is integrated.",
  },
];

const accentStyles: Record<Pillar["accent"], string> = {
  teal: "bg-keretum-teal/10 text-keretum-teal",
  amber: "bg-keretum-amber/20 text-keretum-graphite",
  graphite: "bg-keretum-graphite/10 text-keretum-graphite",
};

function BrandLockup({ inverse = false }: { inverse?: boolean }) {
  return (
    <a
      aria-label="KERETUM home"
      className={`inline-flex items-center gap-3 ${inverse ? "text-keretum-ivory" : "text-keretum-graphite"}`}
      href="#home"
    >
      <span
        aria-hidden="true"
        className={`flex size-11 items-center justify-center rounded-md ${inverse ? "bg-keretum-ivory text-keretum-graphite" : "bg-keretum-graphite text-keretum-ivory"}`}
      >
        <Route className="size-6" strokeWidth={1.8} />
      </span>
      <span className="flex flex-col leading-tight">
        <span className="text-lg font-bold">KERETUM</span>
        <span className={`mt-1 text-xs ${inverse ? "text-keretum-ivory/70" : "text-muted-foreground"}`}>
          The Intelligent Route.
        </span>
      </span>
    </a>
  );
}

function SectionLead({
  number,
  eyebrow,
  title,
  description,
  centered = false,
  headingId,
}: {
  number: string;
  eyebrow: string;
  title: string;
  description?: string;
  centered?: boolean;
  headingId?: string;
}) {
  return (
    <div className={`max-w-3xl ${centered ? "mx-auto text-center" : ""}`}>
      <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase text-primary">
        <span className="font-mono text-keretum-amber">{number}</span>
        <span aria-hidden="true" className="h-px w-8 bg-primary/40" />
        {eyebrow}
      </p>
      <h2 className="font-display text-4xl leading-tight text-foreground md:text-5xl" id={headingId}>
        {title}
      </h2>
      {description ? (
        <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}

function PrimaryLink({
  href,
  children,
  inverse = false,
}: {
  href: string;
  children: string;
  inverse?: boolean;
}) {
  return (
    <Button
      asChild
      className={`min-h-12 rounded-md px-5 py-3 ${inverse ? "border-keretum-ivory/45 bg-transparent text-keretum-ivory hover:bg-keretum-ivory hover:text-keretum-graphite" : "bg-keretum-teal text-keretum-ivory hover:bg-keretum-teal/90"}`}
      size="lg"
      variant={inverse ? "outline" : "default"}
    >
      <a href={href}>
        {children}
        <ArrowUpRight aria-hidden="true" className="size-4" />
      </a>
    </Button>
  );
}

export function KeretumLandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-border/80 bg-keretum-ivory/95 backdrop-blur-md">
        <div className="mx-auto flex min-h-[76px] max-w-[1440px] items-center justify-between gap-5 px-5 md:px-8 xl:px-12">
          <BrandLockup />
          <nav aria-label="Main navigation" className="hidden items-center gap-5 xl:flex">
            {navigation.map((item) => (
              <a
                className="whitespace-nowrap text-sm font-medium text-foreground/80 transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                href={item.href}
                key={item.label}
              >
                {item.label}
              </a>
            ))}
            <Button
              asChild
              className="min-h-10 rounded-md bg-keretum-teal px-4 text-keretum-ivory hover:bg-keretum-teal/90"
              size="sm"
            >
              <a href={KERETUM_LINKS.workspace}>
                Access Workspace <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
          </nav>
          <Button
            aria-controls="mobile-navigation"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="xl:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            size="icon"
            variant="outline"
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
        <nav
          aria-label="Mobile navigation"
          className={`${menuOpen ? "grid" : "hidden"} gap-1 border-t border-border bg-keretum-ivory px-5 py-4 xl:hidden`}
          id="mobile-navigation"
        >
          {navigation.map((item) => (
            <a
              className="rounded-md px-3 py-3 text-sm font-medium text-foreground hover:bg-keretum-teal/10 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              href={item.href}
              key={item.label}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <Button
            asChild
            className="mt-2 min-h-11 justify-between rounded-md bg-keretum-teal px-4 text-keretum-ivory hover:bg-keretum-teal/90"
          >
            <a href={KERETUM_LINKS.workspace} onClick={() => setMenuOpen(false)}>
              Access Your Workspace <ArrowUpRight aria-hidden="true" />
            </a>
          </Button>
        </nav>
      </header>

      <main>
        <section
          aria-labelledby="hero-title"
          className="keretum-hero relative isolate flex items-center overflow-hidden bg-keretum-graphite text-keretum-ivory"
          id="home"
        >
          <img
            alt="A modern freight truck travelling past port cranes, containers and a cargo ship along a connected transport route."
            className="absolute inset-0 size-full object-cover object-[62%_center]"
            decoding="async"
            fetchPriority="high"
            height="864"
            src="/keretum-logistics-network.webp"
            width="1536"
          />
          <div aria-hidden="true" className="keretum-hero-shade absolute inset-0" />
          <div className="relative mx-auto w-full max-w-[1440px] px-5 py-16 md:px-8 md:py-20 xl:px-12">
            <div className="keretum-hero-copy max-w-3xl">
              <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase text-keretum-ivory/80">
                <span className="size-2 rounded-full bg-keretum-amber" />
                KERETUM <span className="text-keretum-amber">/</span> The Intelligent Route
              </p>
              <h1 className="font-display text-6xl leading-[0.98] text-keretum-ivory md:text-7xl" id="hero-title">
                The Intelligent
                <span className="mt-2 block text-keretum-amber">Route.</span>
              </h1>
              <p className="mt-8 max-w-2xl text-xl font-semibold leading-8 text-keretum-ivory md:text-2xl">
                Smarter logistics. Better connections. Greater control.
              </p>
              <p className="mt-4 max-w-2xl text-base leading-7 text-keretum-ivory/80 md:text-lg">
                KERETUM brings intelligent logistics technology, trusted connections and smarter
                operational tools together to help businesses and logistics professionals move with
                greater confidence.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <PrimaryLink href={KERETUM_LINKS.explore}>Explore KERETUM</PrimaryLink>
                <PrimaryLink href={KERETUM_LINKS.workspace} inverse>
                  Access Your Workspace
                </PrimaryLink>
              </div>
            </div>
            <a
              className="mt-14 inline-flex items-center gap-3 text-sm font-medium text-keretum-ivory/75 transition-colors hover:text-keretum-ivory"
              href="#about"
            >
              A smarter way to move business forward
              <ArrowDown aria-hidden="true" className="size-4 text-keretum-amber" />
            </a>
          </div>
        </section>

        <section aria-labelledby="about-title" className="scroll-mt-24 bg-keretum-ivory py-20 md:py-28" id="about">
          <div className="mx-auto grid max-w-[1280px] gap-10 px-5 md:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 xl:px-12">
            <div>
              <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase text-primary">
                <span className="font-mono text-keretum-amber">01</span>
                <span aria-hidden="true" className="h-px w-8 bg-primary/40" />
                About KERETUM
              </p>
              <h2 className="font-display text-4xl leading-tight text-foreground md:text-5xl" id="about-title">
                A Smarter Way to Move Business Forward
              </h2>
            </div>
            <div className="space-y-5 border-l-2 border-keretum-amber/70 pl-6 md:pl-8">
              <p className="text-lg leading-8 text-foreground/90">
                Logistics requires more than finding a vehicle or locating cargo. It calls for
                coordination, visibility, intelligent matching, trusted participants and effective
                operational management.
              </p>
              <p className="text-base leading-7 text-muted-foreground md:text-lg">
                KERETUM is a connected technology environment designed to improve how logistics
                participants discover opportunities, coordinate operations and manage their
                activities — bringing smarter tools and more considered connections into one
                ecosystem.
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="platform-title" className="scroll-mt-24 bg-background py-20 md:py-28" id="platform">
          <div className="mx-auto max-w-[1280px] px-5 md:px-8 xl:px-12">
            <SectionLead
              number="02"
              eyebrow="The platform"
              headingId="platform-title"
              title="Five Pillars. One Connected Ecosystem."
              description="Core capabilities designed to bring more intelligence and organisation to everyday logistics activity."
            />
            <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {pillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <article
                    className="group scroll-mt-28 border border-border bg-card p-6 transition-transform duration-300 hover:-translate-y-1 hover:border-primary/35 md:p-7"
                    id={pillar.id}
                    key={pillar.id}
                  >
                    <div className="flex items-start justify-between gap-5">
                      <span className={`flex size-12 items-center justify-center rounded-md ${accentStyles[pillar.accent]}`}>
                        <Icon aria-hidden="true" className="size-6" strokeWidth={1.8} />
                      </span>
                      <span className="font-mono text-xs text-muted-foreground">{pillar.number}</span>
                    </div>
                    <h3 className="mt-7 text-xl font-semibold text-foreground">{pillar.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">{pillar.description}</p>
                    <a
                      aria-label={`Learn about ${pillar.title}`}
                      className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-all group-hover:gap-3"
                      href={pillar.id === "titi-ai-pillar" ? "#titi-ai" : "#why-keretum"}
                    >
                      Explore the platform <ArrowRight aria-hidden="true" className="size-4" />
                    </a>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section aria-labelledby="capabilities-title" className="bg-keretum-graphite py-20 text-keretum-ivory md:py-24">
          <div className="mx-auto max-w-[1280px] px-5 md:px-8 xl:px-12">
            <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-end lg:gap-20">
              <div>
                <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase text-keretum-amber">
                  <span className="font-mono">03</span>
                  <span aria-hidden="true" className="h-px w-8 bg-keretum-amber/60" />
                  Beyond the pillars
                </p>
                <h2 className="font-display text-4xl leading-tight md:text-5xl" id="capabilities-title">
                  Operational tools for the wider ecosystem.
                </h2>
              </div>
              <p className="max-w-2xl text-base leading-7 text-keretum-ivory/70 md:text-lg">
                Additional capabilities support the organisation of logistics activity and the
                processes around it.
              </p>
            </div>
            <div className="mt-12 grid border-y border-keretum-ivory/15 md:grid-cols-2">
              <article className="py-8 md:pr-10 md:py-10">
                <div className="flex items-center gap-4">
                  <span className="flex size-12 items-center justify-center rounded-md bg-keretum-amber/15 text-keretum-amber">
                    <Truck aria-hidden="true" className="size-6" strokeWidth={1.8} />
                  </span>
                  <h3 className="text-xl font-semibold">Fleet &amp; Workspace Management</h3>
                </div>
                <p className="mt-5 max-w-xl leading-7 text-keretum-ivory/70">
                  Tools designed to help users organise fleet-related activities, workspaces and
                  operational information.
                </p>
              </article>
              <article className="border-keretum-ivory/15 py-8 md:border-l md:py-10 md:pl-10">
                <div className="flex items-center gap-4">
                  <span className="flex size-12 items-center justify-center rounded-md bg-keretum-teal/25 text-keretum-ivory">
                    <Scale aria-hidden="true" className="size-6" strokeWidth={1.8} />
                  </span>
                  <h3 className="text-xl font-semibold">Intelligent Dispute Resolution</h3>
                </div>
                <p className="mt-5 max-w-xl leading-7 text-keretum-ivory/70">
                  Structured, technology-assisted processes to help manage logistics-related
                  disputes and support more organised resolution workflows.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section aria-labelledby="how-title" className="scroll-mt-24 bg-keretum-ivory py-20 md:py-28" id="how-it-works">
          <div className="mx-auto max-w-[1280px] px-5 md:px-8 xl:px-12">
            <SectionLead
              number="04"
              eyebrow="How KERETUM works"
              headingId="how-title"
              title="A clearer path from connection to coordination."
              description="Five considered steps bring platform capabilities together around the way logistics participants work."
            />
            <ol className="mt-14 grid gap-9 md:grid-cols-2 lg:grid-cols-5 lg:gap-5">
              {steps.map((step) => {
                const Icon = step.icon;
                return (
                  <li className="keretum-flow-step relative" key={step.number}>
                    <div className="relative z-10 flex size-12 items-center justify-center rounded-md border border-primary/25 bg-keretum-ivory text-primary">
                      <Icon aria-hidden="true" className="size-5" strokeWidth={1.8} />
                    </div>
                    <p className="mt-5 font-mono text-xs text-keretum-amber">STEP {step.number}</p>
                    <h3 className="mt-2 text-lg font-semibold leading-6 text-foreground">{step.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">{step.description}</p>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        <section aria-labelledby="audience-title" className="scroll-mt-24 border-y border-border bg-card py-20 md:py-24" id="who-we-serve">
          <div className="mx-auto grid max-w-[1280px] gap-12 px-5 md:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center xl:px-12">
            <SectionLead
              number="05"
              eyebrow="Who KERETUM serves"
              headingId="audience-title"
              title="For the people and businesses that keep logistics moving."
              description="A connected environment for participants across the logistics ecosystem."
            />
            <ul className="divide-y divide-border">
              {audiences.map((audience) => {
                const Icon = audience.icon;
                return (
                  <li className="flex items-center gap-4 py-4 first:pt-0 last:pb-0" key={audience.label}>
                    <Icon aria-hidden="true" className="size-5 shrink-0 text-primary" strokeWidth={1.8} />
                    <span className="text-base font-medium text-foreground">{audience.label}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section aria-labelledby="why-title" className="scroll-mt-24 bg-background py-20 md:py-28" id="why-keretum">
          <div className="mx-auto max-w-[1280px] px-5 md:px-8 xl:px-12">
            <SectionLead
              number="06"
              eyebrow="Why KERETUM"
              headingId="why-title"
              title="Built Around the Intelligence of Movement"
              description="A platform shaped around clearer connections, connected capabilities and better-organised logistics activity."
            />
            <ul className="mt-12 grid border-t border-border sm:grid-cols-2 lg:grid-cols-3">
              {principles.map((principle) => (
                <li className="flex min-h-24 items-center gap-4 border-b border-border py-5 sm:pr-5" key={principle}>
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-keretum-teal/10 text-primary">
                    <Check aria-hidden="true" className="size-4" strokeWidth={2.2} />
                  </span>
                  <span className="font-medium text-foreground">{principle}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="titi-title" className="scroll-mt-24 overflow-hidden bg-keretum-teal py-20 text-keretum-ivory md:py-28" id="titi-ai">
          <div className="mx-auto grid max-w-[1280px] items-center gap-12 px-5 md:px-8 lg:grid-cols-[1fr_0.9fr] lg:gap-20 xl:px-12">
            <div>
              <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase text-keretum-ivory/80">
                <span className="font-mono text-keretum-amber">07</span>
                <span aria-hidden="true" className="h-px w-8 bg-keretum-ivory/50" />
                Meet Titi AI
              </p>
              <h2 className="font-display text-4xl leading-tight md:text-5xl" id="titi-title">
                Meet Titi AI — Your Intelligent Logistics Assistant
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-7 text-keretum-ivory/85 md:text-lg">
                Titi AI is KERETUM’s AI assistant, designed to help users navigate the platform,
                access assistance and make better use of KERETUM’s connected logistics capabilities.
              </p>
              <div className="mt-8">
                <Button
                  asChild
                  className="min-h-12 rounded-md bg-keretum-ivory px-5 text-keretum-graphite hover:bg-keretum-ivory/90"
                  size="lg"
                >
                  <a href={KERETUM_LINKS.explore}>
                    Discover KERETUM <ArrowUpRight aria-hidden="true" />
                  </a>
                </Button>
              </div>
            </div>
            <div className="keretum-titi-grid rounded-md border border-keretum-ivory/20 p-6 md:p-8">
              <div className="flex items-center justify-between gap-4 border-b border-keretum-ivory/20 pb-5">
                <div className="flex items-center gap-4">
                  <span className="flex size-14 items-center justify-center rounded-md bg-keretum-amber text-keretum-graphite">
                    <BrainCircuit aria-hidden="true" className="size-7" strokeWidth={1.7} />
                  </span>
                  <div>
                    <p className="font-semibold">Titi AI</p>
                    <p className="mt-1 text-sm text-keretum-ivory/70">Platform assistance</p>
                  </div>
                </div>
                <Sparkles aria-hidden="true" className="size-5 text-keretum-amber" />
              </div>
              <div className="space-y-4 py-6">
                <p className="max-w-sm text-sm leading-6 text-keretum-ivory/75">
                  One assistant. A more connected way to find your way around KERETUM.
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="flex items-center gap-3 border border-keretum-ivory/15 bg-keretum-graphite/15 px-4 py-3">
                    <Compass aria-hidden="true" className="size-4 shrink-0 text-keretum-amber" />
                    <span className="text-sm">Navigate the platform</span>
                  </div>
                  <div className="flex items-center gap-3 border border-keretum-ivory/15 bg-keretum-graphite/15 px-4 py-3">
                    <Sparkles aria-hidden="true" className="size-4 shrink-0 text-keretum-amber" />
                    <span className="text-sm">Access assistance</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 border-t border-keretum-ivory/20 pt-4 text-xs text-keretum-ivory/65">
                <span className="size-2 rounded-full bg-keretum-amber" />
                Built into the KERETUM ecosystem
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="faq-title" className="scroll-mt-24 bg-keretum-ivory py-20 md:py-28" id="faq">
          <div className="mx-auto grid max-w-[1280px] gap-12 px-5 md:px-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20 xl:px-12">
            <SectionLead
              number="08"
              eyebrow="Frequently asked"
              headingId="faq-title"
              title="Clear answers, before your next move."
              description="A little more about the platform, its capabilities and how to connect to the existing workspace."
            />
            <Accordion className="w-full" collapsible type="single">
              {faqItems.map((item, index) => (
                <AccordionItem className="border-border" key={item.question} value={`faq-${index}`}>
                  <AccordionTrigger className="gap-5 py-5 text-left text-base font-semibold leading-6 text-foreground hover:no-underline md:text-lg">
                    <span className="flex items-start gap-4">
                      <span className="mt-0.5 font-mono text-xs text-keretum-amber">0{index + 1}</span>
                      {item.question}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 pl-9 text-sm leading-7 text-muted-foreground md:text-base">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        <section aria-labelledby="cta-title" className="scroll-mt-24 bg-keretum-graphite py-20 text-keretum-ivory md:py-28" id="workspace-access">
          <div className="mx-auto flex max-w-[1280px] flex-col gap-8 px-5 md:px-8 lg:flex-row lg:items-end lg:justify-between xl:px-12">
            <div className="max-w-3xl">
              <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase text-keretum-amber">
                <span className="font-mono">09</span>
                <span aria-hidden="true" className="h-px w-8 bg-keretum-amber/60" />
                The next move
              </p>
              <h2 className="font-display text-5xl leading-tight md:text-6xl" id="cta-title">
                Your Next Move Starts Here.
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-7 text-keretum-ivory/75 md:text-lg">
                Discover a more intelligent way to connect, coordinate and manage logistics
                activities.
              </p>
              <p className="mt-4 max-w-2xl border-l-2 border-keretum-amber pl-4 text-sm leading-6 text-keretum-ivory/65">
                Workspace access will connect to the existing KERETUM platform entry point during
                integration. No new login is created here.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3 lg:justify-end">
              <PrimaryLink href={KERETUM_LINKS.explore}>Explore KERETUM</PrimaryLink>
              <PrimaryLink href={KERETUM_LINKS.workspace} inverse>
                Access Your Workspace
              </PrimaryLink>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-keretum-graphite text-keretum-ivory">
        <div className="mx-auto max-w-[1280px] px-5 py-14 md:px-8 md:py-16 xl:px-12">
          <div className="grid gap-10 border-b border-keretum-ivory/15 pb-10 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.8fr_0.8fr]">
            <div className="max-w-sm">
              <BrandLockup inverse />
              <p className="mt-5 text-sm leading-6 text-keretum-ivory/65">
                Intelligent logistics technology for better connections, clearer coordination and
                more organised movement.
              </p>
            </div>
            <div>
              <h2 className="text-sm font-semibold">Explore</h2>
              <ul className="mt-4 space-y-3 text-sm text-keretum-ivory/70">
                <li><a className="transition-colors hover:text-keretum-ivory" href="#home">Home</a></li>
                <li><a className="transition-colors hover:text-keretum-ivory" href="#about">About KERETUM</a></li>
                <li><a className="transition-colors hover:text-keretum-ivory" href="#how-it-works">How It Works</a></li>
                <li><a className="transition-colors hover:text-keretum-ivory" href="#faq">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h2 className="text-sm font-semibold">Platform</h2>
              <ul className="mt-4 space-y-3 text-sm text-keretum-ivory/70">
                <li><a className="transition-colors hover:text-keretum-ivory" href="#smart-matching">Smart Matching</a></li>
                <li><a className="transition-colors hover:text-keretum-ivory" href="#smart-marketplace">Smart Marketplace</a></li>
                <li><a className="transition-colors hover:text-keretum-ivory" href="#titi-ai">Titi AI</a></li>
                <li><a className="transition-colors hover:text-keretum-ivory" href="#cargobooks">CargoBooks</a></li>
              </ul>
            </div>
            <div>
              <h2 className="text-sm font-semibold">Connect</h2>
              <ul className="mt-4 space-y-3 text-sm text-keretum-ivory/70">
                <li><a className="transition-colors hover:text-keretum-ivory" href={KERETUM_LINKS.workspace}>Access Workspace</a></li>
                <li><a className="transition-colors hover:text-keretum-ivory" href={KERETUM_LINKS.contact}>Contact</a></li>
                <li><a className="transition-colors hover:text-keretum-ivory" href={KERETUM_LINKS.privacy}>Privacy Policy <span className="text-keretum-ivory/45">(to be configured)</span></a></li>
                <li><a className="transition-colors hover:text-keretum-ivory" href={KERETUM_LINKS.terms}>Terms of Service <span className="text-keretum-ivory/45">(to be configured)</span></a></li>
              </ul>
              <p className="mt-5 text-xs leading-5 text-keretum-ivory/45" id="contact-placeholder">
                Contact details and legal links are placeholders for integration.
              </p>
            </div>
          </div>
          <p className="pt-6 text-xs text-keretum-ivory/55" id="legal-placeholders">
            © 2026 Keretum | eStore700 Limited. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}