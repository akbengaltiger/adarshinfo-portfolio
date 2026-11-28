"use client";

import Image from "next/image";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import { Mail, Globe, MapPin, Phone } from "lucide-react";

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "Services", href: "#about" },
  { name: "IT Solutions", href: "#skills" },
  { name: "Why DeskRakshak", href: "#experience" },
  { name: "Our Services", href: "#startup" },
  { name: "Contact", href: "#contact" },
];

const capabilities = [
  "Desktop & Laptop Support",
  "Windows Server",
  "Microsoft 365",
  "Network Management",
  "Endpoint Security",
  "Data Backup",
  "IT AMC",
  "IT Asset Management",
];

export default function Footer() {
  return (
    <footer className="relative border-t border-cyan-500/10 bg-slate-950">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-14 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-4">
              <Image src="/images/logo.png" alt="DeskRakshak logo" width={64} height={64}
                className="rounded-full border border-cyan-500/30" />
              <div>
                <h2 className="text-2xl font-bold text-white">DeskRakshak</h2>
                <p className="text-sm text-cyan-400">Your Business IT, Protected.</p>
              </div>
            </div>
            <p className="mt-6 leading-8 text-slate-400">
              Business IT support, network and server management, cybersecurity,
              data backup and IT maintenance for businesses in Thane, Mumbai and Navi Mumbai.
            </p>
          </div>

          <div>
            <h3 className="mb-6 text-xl font-semibold text-white">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-slate-400 transition hover:pl-2 hover:text-cyan-400">{item.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-6 text-xl font-semibold text-white">IT Capabilities</h3>
            <div className="flex flex-wrap gap-3">
              {capabilities.map((item) => (
                <span key={item} className="rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-2 text-sm text-cyan-300">{item}</span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-6 text-xl font-semibold text-white">Contact DeskRakshak</h3>
            <div className="space-y-4">
              <a href="mailto:support.deskrakshak@gmail.com" className="flex items-center gap-3 text-slate-400 transition hover:text-cyan-400"><Mail size={18} />support.deskrakshak@gmail.com</a>
              <a href="https://www.adarshinfo.in" className="flex items-center gap-3 text-slate-400 transition hover:text-cyan-400"><Globe size={18} />www.adarshinfo.in</a>
              <a href="tel:+917700082302" className="flex items-center gap-3 text-slate-400 transition hover:text-cyan-400"><Phone size={18} />+91 77000 82302</a>
              <div className="flex items-center gap-3 text-slate-400"><MapPin size={18} />Thane, Maharashtra, India</div>
            </div>
            <a href="https://wa.me/917700082302" target="_blank" rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-3 rounded-xl bg-green-600 px-5 py-3 font-semibold text-white transition hover:bg-green-500">
              <FaWhatsapp size={20} /> WhatsApp Support
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-cyan-500/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-sm text-slate-500 md:flex-row">
          <p>© {new Date().getFullYear()} DeskRakshak. All Rights Reserved.</p>
          <p>Your Business IT, Protected. | Thane • Mumbai • Navi Mumbai</p>
        </div>
      </div>
    </footer>
  );
}