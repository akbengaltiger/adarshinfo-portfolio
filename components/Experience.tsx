"use client";

import { motion } from "framer-motion";
import { ClipboardList, SearchCheck, Wrench, ShieldCheck } from "lucide-react";

const steps = [
  { icon: ClipboardList, title: "Understand", text: "We learn about your business, users, devices and current IT challenges." },
  { icon: SearchCheck, title: "Assess", text: "We review the issue or requirement and identify practical next steps." },
  { icon: Wrench, title: "Resolve & Maintain", text: "We coordinate support, implement the agreed solution and document relevant work." },
  { icon: ShieldCheck, title: "Improve", text: "We help identify recurring issues and opportunities to strengthen reliability and security." },
];

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="py-28">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <span className="inline-flex rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-sm font-semibold uppercase tracking-widest text-cyan-400">How We Work</span>
          <h2 id="experience-heading" className="mt-6 text-4xl font-black text-white md:text-5xl">
            IT support with a <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">clear process</span>
          </h2>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-400">
            A straightforward approach helps keep support work transparent, prioritised and aligned with your business needs.
          </p>
        </motion.div>
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.article key={step.title} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.07 }}
                className="rounded-2xl border border-cyan-500/10 bg-slate-900/60 p-7">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10"><Icon className="h-6 w-6 text-cyan-400" /></div>
                <p className="mt-5 text-xs font-bold uppercase tracking-widest text-cyan-400">Step 0{index + 1}</p>
                <h3 className="mt-2 text-2xl font-bold text-white">{step.title}</h3>
                <p className="mt-3 leading-7 text-slate-400">{step.text}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}