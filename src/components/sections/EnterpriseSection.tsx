"use client";


import { Bot, Brain, Cloud, Code2, Network, Plug } from "lucide-react";
import { Photo, Action, OfferingGrid, container, heading } from "./home-design";


const offerings = [
  {
    icon: Network,
    title: "Solution & Enterprise Architecture",
    desc: "Target architectures, roadmaps and technology decisions you can act on.",
  },
  {
    icon: Cloud,
    title: "Cloud Migration",
    desc: "Move workloads to AWS, Azure or private cloud, from assessment to cutover.",
  },
  {
    icon: Brain,
    title: "AI Development & Data",
    desc: "Custom and fine-tuned models for your domain, with the data pipelines behind them.",
  },
  {
    icon: Bot,
    title: "LLM & Agent Integration",
    desc: "Chatbots, assistants and automation inside your existing processes and channels.",
  },
  {
    icon: Plug,
    title: "System Integration",
    desc: "Connect legacy systems with modern APIs and services.",
  },
  {
    icon: Code2,
    title: "Custom Software & Web Platforms",
    desc: "Web and mobile platforms built from requirements to production.",
  },
];
const steps = [
  { title: "Discover", desc: "Understand the problem, the systems and the constraints." },
  { title: "Architect", desc: "Design the target solution and agree a fixed scope." },
  { title: "Build", desc: "Develop and integrate in short, reviewable cycles." },
  { title: "Hand over", desc: "Documentation, training and full ownership of the code." },
];
export default function EnterpriseSection() {
  return (
    <section id="enterprise" className="relative scroll-mt-28 bg-[#101522] py-16 text-white md:py-20">
      <span id="it-services" className="absolute top-0 scroll-mt-28" aria-hidden="true" />
      <span id="ai-services" className="absolute top-0 scroll-mt-28" aria-hidden="true" />
      <div className={container}>
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <div>
            <p className="mb-3 text-sm font-semibold text-[#8cbcff]">
              Enterprise Architecture & AI
            </p>
            <h2 className={heading}>
              Architecture that turns into <span className="text-[#8cbcff]">working systems.</span>
            </h2>
            <p className="mt-5 max-w-xl leading-7 text-[#c3cada]">
              We design the solution, then build and integrate it.
              From cloud migration and AI development to modern
              platforms and system integration.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Action href="/it-consultancy" label="Explore enterprise solutions" />
              <Action href="/managed-services" label="Managed services" secondary />
            </div>
          </div>
          <Photo name="enterprise" alt="Illustration of an enterprise technology team" />
        </div>
        <div className="mt-10">
          <OfferingGrid items={offerings} tone="enterprise" />
        </div>
        <div className="mt-10 border-t border-[#353d50] pt-8">
          <h3 className="text-xl font-semibold">How we work</h3>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <article key={step.title} className="border-t-2 border-[#7096d5] bg-[#1b2030] p-5">
                <h4 className="font-semibold text-[#a5caff]">{step.title}</h4>
                <p className="mt-2 text-sm leading-6 text-[#c3cada]">{step.desc}</p>
              </article>
            ))}
          </div>
          <p className="mt-6 text-sm text-[#c3cada]">
            TOGAF-aligned architecture and ArchiMate modelling.
          </p>
          <div className="mt-6">
            <Action href="/contact?subject=Architecture+Conversation" label="Book an architecture conversation" />
          </div>
        </div>
      </div>
    </section>
  );
}
