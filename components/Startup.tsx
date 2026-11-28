"use client";

import { motion } from "framer-motion";
import { ShieldCheck, MonitorSmartphone, Network, Server, Cloud, Headset, CheckCircle2 } from "lucide-react";

const services = [
  { icon: <MonitorSmartphone className="h-8 w-8 text-cyan-400" />, title: "Desktop & Laptop Support", description: "Troubleshooting, setup, maintenance and end-user assistance for business devices." },
  { icon: <Network className="h-8 w-8 text-cyan-400" />, title: "Network Management", description: "Business network setup, Wi-Fi, connectivity troubleshooting and infrastructure support." },
  { icon: <Server className="h-8 w-8 text-cyan-400" />, title: "Server & Infrastructure", description: "Server administration, directory services, backup planning and infrastructure maintenance." },
  { icon: <ShieldCheck className="h-8 w-8 text-cyan-400" />, title: "Cybersecurity", description: "Endpoint protection, security configuration, monitoring and practical risk reduction." },
  { icon: <Cloud className="h-8 w-8 text-cyan-400" />, title: "Cloud & Microsoft 365", description: "Business email, collaboration tools, account administration and cloud productivity support." },
  { icon: <Headset className="h-8 w-8 text-cyan-400" />, title: "IT AMC & Managed Support", description: "Planned IT maintenance and ongoing technical support for business operations." },
];

const capabilities = ["Windows Server", "Microsoft 365", "Networking", "Endpoint Security", "Data Backup", "IT Asset Management", "Monitoring", "IT Documentation"];

export default function Startup() {
  return (
    <section id="startup" aria-labelledby="services-heading" className="py-28">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-sm font-semibold uppercase tracking-widest text-cyan-400">What We Do</span>
          <h2 id="services-heading" className="mt-6 text-4xl font-black text-white md:text-5xl">
            Complete IT Services for <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Your Business</span>
          </h2>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-400">
            DeskRakshak helps businesses maintain dependable technology with responsive IT support,
            secure infrastructure and planned maintenance. Our focus is to reduce disruption and
            keep your people and systems productive.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <motion.article key={service.title} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.06 }}
              className="rounded-2xl border border-cyan-500/10 bg-slate-900/60 p-6 backdrop-blur-xl transition hover:-translate-y-1 hover:border-cyan-400/40">
              {service.icon}
              <h3 className="mt-5 text-xl font-semibold text-white">{service.title}</h3>
              <p className="mt-3 leading-7 text-slate-400">{service.description}</p>
            </motion.article>
          ))}
        </div>

        <div className="mt-12 rounded-3xl border border-cyan-500/10 bg-slate-900/60 p-7">
          <h3 className="text-lg font-bold text-white">Technology & Support Capabilities</h3>
          <div className="mt-5 flex flex-wrap gap-3">
            {capabilities.map((item) => (
              <span key={item} className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-slate-950/50 px-3 py-2 text-sm text-slate-300">
                <CheckCircle2 size={15} className="text-cyan-400" aria-hidden="true" />{item}
              </span>
            ))}
          </div>
        </div>
        <div className="mt-10">
          <a href="#contact" className="inline-flex items-center justify-center rounded-xl bg-cyan-500 px-6 py-3.5 font-semibold text-black transition hover:bg-cyan-400">
            Discuss Your IT Requirements
          </a>
        </div>
      </div>
    </section>
  );
}