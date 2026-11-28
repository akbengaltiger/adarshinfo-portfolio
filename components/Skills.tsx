"use client";

import { motion } from "framer-motion";

const capabilities = [
  { name: "Desktop & Laptop Support", detail: "Device setup, diagnostics and troubleshooting" },
  { name: "Network & Wi-Fi", detail: "Connectivity, LAN and wireless network support" },
  { name: "Server Administration", detail: "Windows Server and directory services" },
  { name: "Microsoft 365", detail: "Business email, accounts and collaboration" },
  { name: "Endpoint Security", detail: "Endpoint protection and security configuration" },
  { name: "Backup & Recovery", detail: "Backup planning and recovery readiness" },
  { name: "IT Asset Management", detail: "Inventory, lifecycle and documentation" },
  { name: "Monitoring & Maintenance", detail: "System health checks and preventive care" },
];

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="relative py-28">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.7 }} className="mb-14 text-center">
          <span className="inline-flex rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-sm font-semibold uppercase tracking-widest text-cyan-400">Our Capabilities</span>
          <h2 id="skills-heading" className="mt-6 text-4xl font-black text-white md:text-5xl">Business IT Solutions</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-400">
            Essential technology support to help your team work with fewer interruptions and stronger IT foundations.
          </p>
        </motion.div>
        <div className="grid gap-5 md:grid-cols-2">
          {capabilities.map((item, index) => (
            <motion.article key={item.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.45, delay: index * 0.04 }}
              className="rounded-2xl border border-cyan-500/10 bg-slate-900/60 p-6">
              <div className="flex items-start justify-between gap-4">
                <div><h3 className="font-semibold text-white">{item.name}</h3><p className="mt-2 text-sm leading-6 text-slate-400">{item.detail}</p></div>
                <span aria-hidden="true" className="mt-1 h-3 w-3 shrink-0 rounded-full bg-cyan-400 shadow-[0_0_15px_rgba(34,211,238,.5)]" />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}