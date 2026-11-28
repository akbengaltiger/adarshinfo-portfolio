"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Headset, Network, Server, ClipboardCheck, Database } from "lucide-react";

const strengths = [
  { icon: Headset, title: "Responsive Support", text: "Practical assistance for everyday user, device and business IT issues." },
  { icon: Network, title: "Connected Workplace", text: "Support for business networks, Wi-Fi, connectivity and infrastructure." },
  { icon: Server, title: "Reliable Systems", text: "Server, endpoint and productivity platform administration." },
  { icon: ShieldCheck, title: "Security Mindset", text: "Security-conscious configuration, endpoint protection and monitoring." },
  { icon: ClipboardCheck, title: "Planned Maintenance", text: "Structured IT checks, documentation and preventive maintenance." },
  { icon: Database, title: "Data Protection", text: "Backup planning and recovery readiness for important business data." },
];

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="relative py-28">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
          <span className="inline-flex rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-sm font-semibold uppercase tracking-widest text-cyan-400">About DeskRakshak</span>
          <h2 id="about-heading" className="mt-6 max-w-4xl text-4xl font-black leading-tight text-white md:text-5xl">
            A dependable IT partner for <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">everyday business operations</span>
          </h2>
          <p className="mt-8 max-w-4xl text-lg leading-8 text-slate-300">
            DeskRakshak is focused on helping businesses keep their technology dependable, secure and ready for work.
            From user devices and connectivity to servers, security and maintenance, we bring essential IT support
            together around your operational needs.
          </p>
          <p className="mt-5 max-w-4xl leading-8 text-slate-400">
            We support businesses across Thane, Mumbai and Navi Mumbai with a practical, service-led approach:
            understand the issue, communicate clearly, resolve responsibly and help reduce repeat disruption.
          </p>
        </motion.div>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {strengths.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.article key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.45, delay: index * 0.05 }}
                className="rounded-2xl border border-cyan-500/10 bg-slate-900/60 p-6">
                <Icon className="h-8 w-8 text-cyan-400" aria-hidden="true" />
                <h3 className="mt-4 text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-2 leading-7 text-slate-400">{item.text}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}