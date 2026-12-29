"use client";


import { Bug, Droplets, HeartPulse, Radio, Smartphone, TrendingUp } from "lucide-react";
import { Photo, Action, OfferingGrid, container, heading } from "./home-design";


const features = [
  {
    icon: Bug,
    title: "Crop Advisory & Disease Detection",
    desc: "AI-assisted crop identification and advisory, subject to qualified agricultural review.",
  },
  {
    icon: Droplets,
    title: "Irrigation Management",
    desc: "Smart water scheduling based on soil moisture and weather forecasts.",
  },
  {
    icon: HeartPulse,
    title: "Livestock & Piggery Management",
    desc: "Herd records, feed, health and breeding tracking for livestock and piggery operations.",
  },
  {
    icon: TrendingUp,
    title: "Farm Data & Yield Forecasting",
    desc: "Turn farm records into forecasts and planning decisions.",
  },
  {
    icon: Smartphone,
    title: "Farm Management Software",
    desc: "Custom mobile and web tools for records, inputs, labour and market prices.",
  },
  {
    icon: Radio,
    title: "IoT & Sensor Deployment",
    desc: "Soil, weather and livestock monitoring with low-power networks.",
  },
];
export default function AgricultureSection() {
  return (
    <section id="agriculture" className="scroll-mt-28 bg-[#eef4ed] py-16 text-[#17291c] md:py-20">
      <div className={container}>
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <Photo name="agriculture" alt="Illustration of a farmer using mobile technology in a maize field" />
          <div>
            <p className="mb-3 text-sm font-semibold text-[#236b40]">Smart Agriculture & AgriTech</p>
            <h2 className={heading}>
              Practical technology for <span className="text-[#236b40]">better farming.</span>
            </h2>
            <p className="mt-5 leading-7 text-[#405347]">
              Agricultural technology designed around Zimbabwean
              conditions, from crop advisory to livestock tools and farm management.
            </p>
            <div className="mt-6 rounded-2xl border border-[#cdddcf] bg-[#dcebdc] p-5 sm:p-6">
              <h3 className="text-xl font-semibold">Mudhumeni</h3>
              <p className="mt-2 text-sm leading-6 text-[#405347]">
                AI-assisted crop identification and farming advisory.
                Verify recommendations with qualified agricultural professionals.
              </p>
              <div className="mt-4">
                <Action href="/products/mudhumeni" label="Explore Mudhumeni" />
              </div>
            </div>
          </div>
        </div>
        <div className="mt-10">
          <OfferingGrid items={features} tone="agriculture" />
        </div>
        <div className="mt-8 flex flex-col justify-between gap-5 rounded-2xl bg-[#dcebdc] p-6 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-semibold">Running a farm or livestock operation?</h3>
            <p className="mt-2 text-sm leading-6 text-[#405347]">
              Let&apos;s discuss the practical technology your operation needs.
            </p>
          </div>
          <Action href="/contact?subject=Agriculture+Enquiry" label="Talk to us" />
        </div>
      </div>
    </section>
  );
}
