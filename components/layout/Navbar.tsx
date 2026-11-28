"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import Button from "../ui/Button";

const navItems = [
  { name: "Home", href: "#home" },
  { name: "Services", href: "#about" },
  { name: "IT Solutions", href: "#skills" },
  { name: "Why DeskRakshak", href: "#experience" },
  { name: "Solutions", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
      const sections = navItems
        .map((item) => document.querySelector(item.href))
        .filter(Boolean) as HTMLElement[];
      const scrollPosition = window.scrollY + 140;
      for (const section of sections) {
        if (
          scrollPosition >= section.offsetTop &&
          scrollPosition < section.offsetTop + section.offsetHeight
        ) setActiveSection(`#${section.id}`);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled
        ? "border-b border-cyan-500/20 bg-slate-950/80 shadow-xl backdrop-blur-xl"
        : "bg-transparent"
    }`}>
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <Link href="/" onClick={() => setMobileOpen(false)} className="flex items-center gap-3" aria-label="DeskRakshak home">
          <Image src="/images/logo.png" alt="DeskRakshak logo" width={54} height={54} priority className="relative rounded-full border border-cyan-500/40" />
          <div>
            <span className="block text-lg font-bold leading-tight text-white">DeskRakshak</span>
            <span className="text-xs text-cyan-400">Your Business IT, Protected.</span>
          </div>
        </Link>

        <nav aria-label="Primary Navigation" className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <a key={item.name} href={item.href} aria-current={activeSection === item.href ? "page" : undefined}
              className={`rounded-md px-1 py-2 font-medium transition-all focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                activeSection === item.href ? "text-cyan-400" : "text-slate-300 hover:text-cyan-400"
              }`}>
              {item.name}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button href="#contact">Request IT Support</Button>
        </div>

        <button type="button" aria-label={mobileOpen ? "Close Menu" : "Open Menu"} aria-expanded={mobileOpen}
          aria-controls="mobile-navigation" onClick={() => setMobileOpen((v) => !v)} className="text-white lg:hidden">
          {mobileOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {mobileOpen && (
        <nav id="mobile-navigation" aria-label="Mobile Navigation" className="border-t border-cyan-500/20 bg-slate-900/95 backdrop-blur-xl lg:hidden">
          {navItems.map((item) => (
            <a key={item.name} href={item.href} onClick={() => setMobileOpen(false)}
              className={`block px-6 py-4 transition ${
                activeSection === item.href ? "bg-cyan-500/10 text-cyan-400" : "text-slate-300 hover:bg-cyan-500/10 hover:text-cyan-400"
              }`}>{item.name}</a>
          ))}
          <div className="border-t border-cyan-500/20 p-6">
            <Button href="#contact">Request IT Support</Button>
          </div>
        </nav>
      )}
    </header>
  );
}