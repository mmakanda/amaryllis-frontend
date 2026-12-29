"use client";


import { Shield, Lightbulb, TrendingUp, Award } from "lucide-react";
import { Action, container, heading } from "./home-design";


const values = [
  { icon: Shield, title: "Integrity", description: "Transparent delivery, honest advice and clear accountability." },
  { icon: Lightbulb, title: "Innovation", description: "Modern technology applied to problems that actually matter." },
  { icon: TrendingUp, title: "Impact", description: "Solutions measured by outcomes, not by how impressive they sound." },
  { icon: Award, title: "Excellence", description: "High standards across product, engineering and client experience." },
];
export default function AboutSection() {
  return (
    <section id="about" className="scroll-mt-28 bg-[#f4f0e9] py-16 text-[#17151c] md:py-20">
      <div className={`${container} grid items-center gap-9 lg:grid-cols-2 lg:gap-14`}>
        <div>
          <p className="mb-3 text-sm font-semibold text-[#7B2FBE]">Why Amaryllis</p>
          <h2 className={heading}>Built for African reality.</h2>
          <p className="mt-5 leading-7 text-[#514b58]">
            The best technology is not the most complicated.
            It is the technology that works in the environment where it is deployed.
          </p>
          <p className="mt-4 leading-7 text-[#514b58]">
            We combine local context, strong engineering and practical
            product thinking to build systems that can start here and scale beyond Zimbabwe.
          </p>
          <div className="mt-6">
            <Action href="/about" label="Our story" />
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {values.map((value) => (
            <article key={value.title} className="rounded-2xl border border-[#ddd6e2] bg-[#ffffff] p-6">
              <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-[#f0e6f7] text-[#7B2FBE]">
                <value.icon size={22} aria-hidden="true" />
              </div>
              <h3 className="text-lg font-semibold">{value.title}</h3>
              <p className="mt-2 text-sm leading-6 text-[#514b58]">{value.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
