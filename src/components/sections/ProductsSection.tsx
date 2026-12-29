"use client";


import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PRODUCTS } from "@/lib/constants";
import { Photo, container, heading } from "./home-design";



const visuals: Record<string, string> = {
  lexizw: "lexizw",
  mudhumeni: "mudhumeni",
  "boq-generator": "autoboq",
  researchmind: "researchmind",
  amara: "amara",
  inzwi: "inzwi",
};

function availability(id: string, status: string) {
  if (id === "boq-generator") return {
    label: "Temporarily unavailable",
    color: "text-[#ffd18d] bg-[#3c2d1b]",
  };
  if (status === "live") return {
    label: "Live product",
    color: "text-[#9be7b8] bg-[#183326]",
  };
  if (status === "beta") return {
    label: "Revamp in progress",
    color: "text-[#a5d6ff] bg-[#213549]",
  };
  return {
    label: "In development",
    color: "text-[#e8c6ff] bg-[#362746]",
  };
}

export default function ProductsSection() {
  return (
    <section id="products" className="scroll-mt-28 bg-[#09090f] py-16 text-white md:py-20">
      <div className={container}>
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-sm font-semibold text-[#d8a5f1]">AI products</p>
            <h2 className={`${heading} max-w-3xl`}>Practical AI built for real-world problems.</h2>
            <p className="mt-4 max-w-2xl leading-7 text-[#c3bfcb]">
              Software built around the needs of legal professionals,
              farmers, engineers, researchers and businesses.
            </p>
          </div>
          <Link href="/products" className="inline-flex shrink-0 items-center gap-2 font-semibold text-[#d8a5f1] focus-ring">
            View all products <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((product) => {
            const image = visuals[product.id];
            if (!image) return null;
            const state = availability(product.id, product.status);
            return (
              <Link key={product.id}
                href={product.href}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#35313f] bg-[#18151f] focus-ring motion-safe:transition-transform motion-safe:hover:-translate-y-1">
                <Photo name={image}
                  alt={product.label + " illustrative concept"}
                  className="!rounded-none"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="h-1" style={{ backgroundColor: product.color }} />
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-medium text-[#c3bfcb]">{product.tag}</span>
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${state.color}`}>
                      {state.label}
                    </span>
                  </div>
                  <h3 className="mt-4 text-2xl font-semibold tracking-tight">{product.label}</h3>
                  <p className="mt-2 text-sm font-medium text-[#e5e0eb]">{product.tagline}</p>
                  <p className="mt-3 flex-1 text-sm leading-6 text-[#c3bfcb]">{product.description}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#e1b5f5]">
                    {product.id === "boq-generator" ? "Learn about AutoBOQ" : product.ctaLabel}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
