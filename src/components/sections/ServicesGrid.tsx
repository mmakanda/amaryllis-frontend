"use client";


import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { container, heading } from "./home-design";


const services = [
  {
    title: "Enterprise Architecture & AI",
    desc: "Solution architecture, cloud migration, AI development and system integration.",
    image: "/images/v1.1/enterprise.webp",
    href: "#enterprise",
  },
  {
    title: "Smart Agriculture & AgriTech",
    desc: "Built by people who farm. Crop advisory, livestock tools and farm technology.",
    image: "/images/v1.1/agriculture.webp",
    href: "#agriculture",
  },
  {
    title: "Construction & Engineering",
    desc: "Road and housing delivery with our construction partner, plus AI tools for estimating and planning.",
    image: "/images/v1.1/construction.webp",
    href: "#construction",
  },
];
export default function ServicesGrid() {
  return (
    <section id="services" className="scroll-mt-28 bg-[#f4f0e9] py-16 text-[#17151c] md:py-20">
      <div className={container}>
        <div className="grid items-end gap-4 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#7B2FBE]">What we do</p>
            <h2 className={heading}>Expertise with a practical point of view.</h2>
          </div>
          <p className="max-w-xl leading-7 text-[#514b58]">
            Enterprise technology, agriculture and construction,
            designed around real business needs.
          </p>
        </div>
        <div className="mt-9 grid gap-5 md:grid-cols-3">
          {services.map((service) => (
            <Link
              key={service.title}
              href={service.href}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#ddd6e2] bg-[#ffffff] text-[#17151c] focus-ring"
            >
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title + " illustrative concept"}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-semibold tracking-tight">{service.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-[#514b58]">{service.desc}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#7B2FBE]">
                  Explore services <ArrowUpRight size={16} aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
