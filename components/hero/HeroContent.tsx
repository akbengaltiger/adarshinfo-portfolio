"use client";

import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { ArrowRight, ShieldCheck } from "lucide-react";
import Button from "../ui/Button";
import Terminal from "./Terminal";

export default function HeroContent() {
  return (
    <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }} transition={{ duration: 0.8 }} className="space-y-8">
      <span className="inline-flex items-center rounded-full border border-cyan-500/30 bg-cyan-500/10 px-5 py-2 text-sm font-medium text-cyan-300">
        <ShieldCheck className="mr-2 h-4 w-4" /> Business IT Support for Growing Teams
      </span>

      <header>
        <h1 id="hero-heading" className="text-5xl font-black leading-tight text-white md:text-6xl lg:text-7xl">
          DeskRakshak
          <span className="block bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-300 bg-clip-text text-transparent">
            Your Business IT, Protected.
          </span>
        </h1>
      </header>

      <div aria-label="DeskRakshak services" className="min-h-[42px]">
        <TypeAnimation sequence={[
          "Managed IT Support", 2000,
          "Network & Server Management", 2000,
          "Cybersecurity & Endpoint Protection", 2000,
          "IT AMC & On-site Support", 2000,
          "Business IT Infrastructure", 2000,
        ]} wrapper="span" repeat={Infinity} speed={50}
          className="text-xl font-semibold text-cyan-400 md:text-2xl" />
      </div>

      <p className="max-w-2xl text-lg leading-8 text-slate-400">
        Keep your business technology reliable, secure and productive with practical IT support.
        DeskRakshak helps businesses with desktop and laptop troubleshooting, network management,
        server administration, endpoint security, data backup and ongoing IT maintenance.
      </p>

      <div className="flex flex-wrap gap-4" aria-label="Primary Actions">
        <Button href="#contact">
          <span className="flex items-center gap-2">Request IT Support <ArrowRight size={18} /></span>
        </Button>
        <Button href="#about" variant="secondary">Explore Our Services</Button>
      </div>

      <section aria-label="Service highlights" className="grid grid-cols-2 gap-4 pt-4 md:grid-cols-4">
        {[
          ["IT Support", "Business-focused"],
          ["Infrastructure", "Networks & servers"],
          ["Security", "Endpoint protection"],
          ["Maintenance", "Ongoing IT care"],
        ].map(([value, label]) => (
          <article key={value} className="rounded-xl border border-cyan-500/20 bg-white/5 p-4 backdrop-blur-md">
            <h2 className="text-xl font-bold text-cyan-400">{value}</h2>
            <p className="text-sm text-slate-400">{label}</p>
          </article>
        ))}
      </section>
      <Terminal />
    </motion.div>
  );
}