"use client";


import { Action, container } from "./home-design";



export default function CTASection() {
  return (
    <section id="contact" className="scroll-mt-28 bg-[#f4f0e9] pb-16 md:pb-20">
      <div className={container}>
        <div className="relative overflow-hidden rounded-3xl border border-[#55416b] bg-gradient-to-br from-[#211231] to-[#452044] px-6 py-12 text-center text-white sm:px-12 md:py-16">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">
            Let&apos;s build something useful.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl leading-7 text-[#e3d5eb]">
            Tell us about your challenge. We will help you identify
            the right technology, product or engineering solution.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Action href="/contact" label="Discuss your project" />
            <Action href="/products" label="Explore products" secondary />
          </div>
        </div>
      </div>
    </section>
  );
}
