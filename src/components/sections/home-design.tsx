"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export const container =
  "mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8 xl:px-10";

export const heading =
  "text-3xl font-semibold tracking-tight leading-tight sm:text-4xl lg:text-5xl";

export function Photo({
  name, alt, className = "", priority = false, sizes,
}: {
  name: string; alt: string; className?: string;
  priority?: boolean; sizes?: string;
}) {
  return (
    <div className={`relative aspect-video overflow-hidden rounded-2xl ${className}`}>
      <Image
        src={`/images/v1.1/${name}.webp`}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes || "(max-width: 1024px) 100vw, 50vw"}
        className="object-cover"
      />
    </div>
  );
}

export function Action({
  href, label, secondary = false,
}: {
  href: string; label: string; secondary?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-12 items-center justify-center gap-2
        rounded-xl px-5 py-3 text-sm font-semibold
        focus-visible:outline focus-visible:outline-2
        focus-visible:outline-offset-4 focus-visible:outline-[#C2449F]
        motion-safe:transition-transform motion-safe:hover:-translate-y-0.5
        ${secondary
          ? "border border-current"
          : "bg-gradient-to-r from-[#6326A2] via-[#9c287c] to-[#ac4c0d] text-white"}`}
    >
      {label} <ArrowRight size={17} aria-hidden="true" />
    </Link>
  );
}

type Offering = {
  icon: LucideIcon; title: string; desc: string;
};

export function OfferingGrid({
  items, tone,
}: {
  items: Offering[];
  tone: "enterprise" | "agriculture" | "construction";
}) {
  const theme = {
    enterprise: {
      card: "bg-[#1b2030] border-[#353d50]",
      icon: "text-[#8cbcff] bg-[#253650]",
      title: "text-white",
      body: "text-[#c3cada]",
    },
    agriculture: {
      card: "bg-[#ffffff] border-[#cdddcf]",
      icon: "text-[#236b40] bg-[#e3f0e5]",
      title: "text-[#17291c]",
      body: "text-[#405347]",
    },
    construction: {
      card: "bg-[#ffffff] border-[#e4d7c8]",
      icon: "text-[#955415] bg-[#f5e5d3]",
      title: "text-[#302318]",
      body: "text-[#605348]",
    },
  }[tone];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <article
          key={item.title}
          className={`rounded-2xl border p-5 sm:p-6 ${theme.card}`}
        >
          <div className={`mb-4 grid h-11 w-11 place-items-center rounded-xl ${theme.icon}`}>
            <item.icon size={22} aria-hidden="true" />
          </div>
          <h3 className={`font-semibold ${theme.title}`}>
            {item.title}
          </h3>
          <p className={`mt-2 text-sm leading-6 ${theme.body}`}>
            {item.desc}
          </p>
        </article>
      ))}
    </div>
  );
}
