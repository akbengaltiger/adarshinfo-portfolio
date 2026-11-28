"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import toast from "react-hot-toast";
import { Mail, Phone, MapPin, Send, Loader2 } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

type FormData = { from_name: string; from_email: string; subject: string; message: string };
const initialState: FormData = { from_name: "", from_email: "", subject: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState<FormData>(initialState);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.from_name.trim() || !form.from_email.trim() || !form.subject.trim() || form.message.trim().length < 10) {
      toast.error("Please complete all fields. Message must contain at least 10 characters.");
      return;
    }
    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
    if (!serviceId || !templateId || !publicKey) {
      toast.error("Contact service is temporarily unavailable. Please use WhatsApp or email.");
      return;
    }
    try {
      setLoading(true);
      await emailjs.send(serviceId, templateId, {
        from_name: form.from_name.trim(),
        from_email: form.from_email.trim(),
        subject: form.subject.trim(),
        message: form.message.trim(),
      }, publicKey);
      toast.success("Your message has been sent successfully.");
      setForm(initialState);
    } catch (error) {
      console.error("DeskRakshak contact form error:", error);
      toast.error("Message could not be sent. Please try again or contact us directly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-heading" className="py-28">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center">
          <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-sm font-semibold uppercase tracking-widest text-cyan-400">Contact DeskRakshak</span>
          <h2 id="contact-heading" className="mt-6 text-4xl font-black text-white md:text-5xl">
            Let&apos;s discuss your <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">IT requirements</span>
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-400">
            Need business IT support, network troubleshooting, server assistance, cybersecurity or an IT maintenance plan?
            Share your requirements and our team will get back to you.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-12 lg:grid-cols-2">
          <div className="space-y-5">
            <a href="mailto:support.deskrakshak@gmail.com" className="flex items-center gap-5 rounded-2xl border border-cyan-500/10 bg-slate-900/60 p-6 text-slate-300 transition hover:border-cyan-400">
              <Mail className="text-cyan-400" size={24} /><div><p className="text-sm text-slate-500">Business Support Email</p><strong className="text-white">support.deskrakshak@gmail.com</strong></div>
            </a>
            <a href="tel:+917700082302" className="flex items-center gap-5 rounded-2xl border border-cyan-500/10 bg-slate-900/60 p-6 text-slate-300 transition hover:border-cyan-400">
              <Phone className="text-cyan-400" size={24} /><div><p className="text-sm text-slate-500">Phone</p><strong className="text-white">+91 77000 82302</strong></div>
            </a>
            <div className="flex items-center gap-5 rounded-2xl border border-cyan-500/10 bg-slate-900/60 p-6 text-slate-300">
              <MapPin className="text-cyan-400" size={24} /><div><p className="text-sm text-slate-500">Service Area</p><strong className="text-white">Thane, Mumbai &amp; Navi Mumbai</strong></div>
            </div>
            <a href="https://wa.me/917700082302" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-3 rounded-2xl bg-green-600 py-4 text-lg font-semibold text-white transition hover:bg-green-500">
              <FaWhatsapp size={22} /> Chat with DeskRakshak
            </a>
          </div>

          <motion.form onSubmit={handleSubmit} initial={{ opacity: 0, x: 35 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="rounded-3xl border border-cyan-500/10 bg-slate-900/60 p-8" aria-labelledby="contact-form-heading">
            <h3 id="contact-form-heading" className="mb-8 text-3xl font-bold text-white">Request IT Support</h3>
            <div className="mb-5"><label htmlFor="from_name" className="mb-2 block text-sm font-medium text-slate-300">Your Name</label>
              <input id="from_name" name="from_name" type="text" autoComplete="name" required maxLength={100} value={form.from_name} onChange={handleChange} placeholder="Enter your name" className="w-full rounded-xl border border-slate-700 bg-slate-950 px-5 py-4 text-white outline-none placeholder:text-slate-600 focus:border-cyan-400" /></div>
            <div className="mb-5"><label htmlFor="from_email" className="mb-2 block text-sm font-medium text-slate-300">Business Email</label>
              <input id="from_email" name="from_email" type="email" autoComplete="email" required maxLength={150} value={form.from_email} onChange={handleChange} placeholder="you@company.com" className="w-full rounded-xl border border-slate-700 bg-slate-950 px-5 py-4 text-white outline-none placeholder:text-slate-600 focus:border-cyan-400" /></div>
            <div className="mb-5"><label htmlFor="subject" className="mb-2 block text-sm font-medium text-slate-300">IT Requirement</label>
              <input id="subject" name="subject" type="text" required maxLength={200} value={form.subject} onChange={handleChange} placeholder="e.g. Office network support" className="w-full rounded-xl border border-slate-700 bg-slate-950 px-5 py-4 text-white outline-none placeholder:text-slate-600 focus:border-cyan-400" /></div>
            <div className="mb-6"><label htmlFor="message" className="mb-2 block text-sm font-medium text-slate-300">How can we help?</label>
              <textarea id="message" name="message" rows={6} required minLength={10} maxLength={5000} value={form.message} onChange={handleChange} placeholder="Tell us about your IT requirement..." className="w-full resize-none rounded-xl border border-slate-700 bg-slate-950 px-5 py-4 text-white outline-none placeholder:text-slate-600 focus:border-cyan-400" /></div>
            <button type="submit" disabled={loading} className="flex w-full items-center justify-center gap-3 rounded-xl bg-cyan-500 py-4 font-semibold text-black transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-60">
              {loading ? <><Loader2 size={20} className="animate-spin" />Sending...</> : <><Send size={20} />Send Request</>}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}