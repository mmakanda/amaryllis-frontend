"use client";


import { BrainCircuit, Calculator, ClipboardList, FileText, Home, Route } from "lucide-react";
import { Photo, Action, OfferingGrid, container, heading } from "./home-design";


const solutions = [
  {
    icon: Route,
    title: "Road Rehabilitation & Civil Works",
    desc: "Delivered with our construction partner: road rehabilitation, drainage and kerbing.",
  },
  {
    icon: Home,
    title: "Housing & Building Construction",
    desc: "Residential construction delivered with our construction partner, from site set-up to handover.",
  },
  {
    icon: BrainCircuit,
    title: "AI-Powered BOQ Generation",
    desc: "Generate structured bills of quantities faster with AutoBOQ from project requirements and technical documentation.",
  },
  {
    icon: Calculator,
    title: "Cost Estimation & Analysis",
    desc: "Support project budgeting with structured quantities, cost analysis, and clearer estimation workflows.",
  },
  {
    icon: ClipboardList,
    title: "Project Planning",
    desc: "Turn project requirements into organised plans, work packages, schedules, and supporting documentation.",
  },
  {
    icon: FileText,
    title: "Construction Documentation",
    desc: "Keep technical documentation and project information structured, accessible, and easy to manage.",
  },
];
export default function ConstructionSection() {
  return (
    <section id="construction" className="scroll-mt-28 bg-[#f5eee5] py-16 text-[#302318] md:py-20">
      <div className={container}>
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <div>
            <p className="mb-3 text-sm font-semibold text-[#955415]">Construction & Engineering</p>
            <h2 className={heading}>
              Site-tested engineering, <span className="text-[#955415]">backed by smarter tools.</span>
            </h2>
            <p className="mt-5 leading-7 text-[#605348]">
              Civil works delivered with our construction partner,
              from road rehabilitation to housing, plus AI tools
              for estimating, planning and documentation.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Action href="/construction" label="Explore engineering services" />
              <Action href="/contact?subject=Construction+Quote" label="Start a project" secondary />
            </div>
          </div>
          <Photo name="construction" alt="Illustration of engineers reviewing plans at a civil works site" />
        </div>
        <div className="mt-10">
          <OfferingGrid items={solutions} tone="construction" />
        </div>
        <div className="mt-8 grid items-center gap-6 rounded-2xl bg-[#2b231e] p-6 text-white lg:grid-cols-[1fr_2fr] lg:p-8">
          <Photo name="autoboq" alt="Illustration of digital quantity surveying" />
          <div>
            <span className="inline-flex rounded-full border border-[#a97d40] px-3 py-1 text-xs font-semibold text-[#ffcf8b]">
              Temporarily unavailable
            </span>
            <h3 className="mt-3 text-2xl font-semibold">AutoBOQ</h3>
            <p className="mt-2 leading-7 text-[#e3d5c8]">
              AI-assisted Bill of Quantities generation from engineering
              drawings and project requirements. Quantities and rates
              require professional review before submission.
            </p>
            <div className="mt-5">
              <Action href="/products/boq-generator" label="Learn about AutoBOQ" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
