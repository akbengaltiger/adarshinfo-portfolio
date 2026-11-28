"use client";

import { TypeAnimation } from "react-type-animation";

export default function Terminal() {
  return (
    <div className="mt-8 overflow-hidden rounded-2xl border border-cyan-500/20 bg-slate-950/80 shadow-2xl backdrop-blur-xl">
      <div className="flex items-center justify-between border-b border-cyan-500/10 bg-slate-900/80 px-5 py-3">
        <div className="flex gap-2">
          <div className="h-3 w-3 rounded-full bg-red-500" />
          <div className="h-3 w-3 rounded-full bg-yellow-400" />
          <div className="h-3 w-3 rounded-full bg-green-500" />
        </div>
        <span className="font-mono text-xs text-slate-400">support@deskrakshak</span>
      </div>
      <div className="p-6">
        <TypeAnimation
          sequence={[
            "$ service --list", 800,
            "\nManaged IT Support", 1200,
            "\n\n$ infrastructure --scope", 800,
            "\nDesktop | Network | Servers | Microsoft 365", 1200,
            "\n\n$ security --focus", 800,
            "\nEndpoint Protection | Monitoring | Backup", 1200,
            "\n\n$ service-area", 800,
            "\nThane | Mumbai | Navi Mumbai", 1200,
            "\n\n$ maintenance --mode", 800,
            "\nIT AMC | Preventive Maintenance | Support", 1600,
          ]}
          speed={60}
          repeat={Infinity}
          className="whitespace-pre-line font-mono text-sm leading-7 text-cyan-400"
        />
      </div>
    </div>
  );
}