"use client";

import { motion } from "framer-motion";
import { ClipboardCheck, ShieldCheck, Network, Headset, Database, Server } from "lucide-react";

const principles = [
  { icon: Headset, title: "Business-first support", text: "Support is planned around user needs, business priorities and operational impact." },
  { icon: Network, title: "Reliable infrastructure", text: "Connectivity, endpoints and server environments receive practical attention." },
  { icon: ShieldCheck, title: "Security-aware operations", text: "Security practices are considered alongside availability and usability." },
  { icon: Database, title: "Data protection", text: "Backup readiness and recovery planning are part of a resilient IT approach." },
  { icon: ClipboardCheck, title: "Clear documentation", text: "Organised records and maintenance notes help teams understand their IT environment." },
  { icon: Server, title: "Ongoing improvement", text: "Recurring issues and infrastructure gaps can be identified for planned action." },
];

export default function FeaturedProject() {
  return (
    <section id="featured-project" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-sm font-semibold uppercase tracking-widest text-cyan-400">The DeskRakshak Approach</span>
          <h2 className="mt-6 max-w-4xl text-4xl font-black text-white md:text-5xl">
            Technology support built around <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">business continuity</span>
          </h2>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-400">
            Good IT support is more than fixing a device after it stops working. It means understanding
            dependencies, maintaining systems, protecting business data and communicating clearly.
          </p>
        </motion.div>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {principles.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.article key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.45, delay: index * 0.05 }}
                className="rounded-2xl border border-cyan-500/10 bg-slate-900/60 p-6">
                <Icon className="h-8 w-8 text-cyan-400" aria-hidden="true" />
                <h3 className="mt-4 text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-3 leading-7 text-slate-400">{item.text}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}