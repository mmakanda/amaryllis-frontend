"use client";


import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Photo, Action, container } from "./home-design";



const tiles = [
  {
    name: "enterprise",
    label: "Enterprise Technology & AI",
    alt: "Illustration of technology professionals collaborating in an office",
    href: "/it-consultancy",
    featured: true,
  },
  {
    name: "agriculture",
    label: "Smart Agriculture",
    alt: "Illustration of a farmer using a smartphone in a crop field",
    href: "/agriculture",
    featured: false,
  },
  {
    name: "construction",
    label: "Construction & Engineering",
    alt: "Illustration of engineers reviewing drawings at a road construction site",
    href: "/construction",
    featured: false,
  },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#09090f] text-white">
      <div className="pointer-events-none absolute inset-0 bg-hero-mesh" />
      <div className={`${container} relative grid items-center gap-10 pb-16 pt-28 lg:grid-cols-[1fr_1fr] lg:gap-14 lg:pb-20 lg:pt-32`}>
        <div>
          <p className="mb-5 text-xs font-semibold uppercase tracking-[.16em] text-[#d4a9ec]">
            AI & Digital Engineering · Zimbabwe
          </p>
          <h1 className="text-[clamp(2.6rem,5.4vw,5rem)] font-semibold leading-[1.04] tracking-[-.05em]">
            Practical technology.
            <span className="mt-2 block text-gradient">Built for Africa.</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-8 text-[#d2cfd9]">
            Intelligent AI products and expert engineering solutions
            for enterprise, agriculture and construction.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Action href="/products" label="Explore our products" />
            <Action href="/contact" label="Talk to our team" secondary />
          </div>
          <div className="mt-9 border-t border-white/15 pt-5">
            <p className="text-sm font-medium text-[#c3bfcb]">
              Explore our AI portfolio
            </p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium">
              <Link className="hover:underline focus-ring" href="/products/lexizw">LexiZW</Link>
              <Link className="hover:underline focus-ring" href="/products/mudhumeni">Mudhumeni</Link>
              <Link className="hover:underline focus-ring" href="/products/boq-generator">AutoBOQ</Link>
              <Link className="hover:underline focus-ring" href="/products/amara">Amara</Link>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {tiles.map((tile) => (
            <Link
              key={tile.name}
              href={tile.href}
              className={`group overflow-hidden rounded-2xl border border-[#35313f] bg-[#18151f] focus-ring ${tile.featured ? "sm:col-span-2" : ""}`}
            >
              <Photo
                name={tile.name}
                alt={tile.alt}
                priority={tile.featured}
                sizes={tile.featured ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 640px) 100vw, 25vw"}
                className="!rounded-none"
              />
              <div className="flex items-center justify-between gap-3 px-4 py-3 text-sm font-medium">
                <span>{tile.label}</span>
                <ArrowUpRight size={17} className="shrink-0 text-[#d8a5f1]" aria-hidden="true" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
