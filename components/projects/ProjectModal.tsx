"use client";

import { X, ArrowRight } from "lucide-react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Project } from "./projects";

interface Props {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: Props) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 p-5 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-3xl border border-cyan-500/20 bg-slate-950"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close service details"
              className="absolute right-5 top-5 z-20 rounded-full bg-slate-900 p-2 text-white transition hover:bg-red-500"
            >
              <X size={20} />
            </button>

            {project.image ? (
              <div className="relative h-64 w-full">
                <Image src={project.image} alt={project.title} fill sizes="(max-width: 768px) 100vw, 1024px" className="object-cover" />
              </div>
            ) : (
              <div className="h-3 bg-gradient-to-r from-cyan-500 to-blue-500" />
            )}

            <div className="p-8">
              <p className="text-sm font-semibold uppercase tracking-widest text-cyan-400">DeskRakshak Service</p>
              <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">{project.title}</h2>
              <p className="mt-6 leading-8 text-slate-300">{project.description}</p>

              <div className="mt-8 flex flex-wrap gap-3">
                {project.tech.map((tech) => (
                  <span key={tech} className="rounded-full bg-cyan-500/10 px-4 py-2 text-sm text-cyan-300">{tech}</span>
                ))}
              </div>

              <a
                href="#contact"
                onClick={onClose}
                className="mt-10 inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-6 py-3 font-semibold text-black transition hover:bg-cyan-400"
              >
                Enquire About This Service <ArrowRight size={18} />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
