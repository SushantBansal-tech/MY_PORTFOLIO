"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { heroPipelines } from "@/lib/data";

export default function AgentFlow() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % heroPipelines.length);
    }, 4200);
    return () => clearInterval(id);
  }, []);

  const pipeline = heroPipelines[index];
  const nodeCount = pipeline.nodes.length;
  const width = 640;
  const height = 220;
  const nodeY = height / 2;
  const gap = width / (nodeCount + 1);

  return (
    <div className="relative mx-auto w-full max-w-2xl">
      <div className="mb-3 flex items-center justify-between px-1">
        <span className="eyebrow text-muted">live system trace</span>
        <AnimatePresence mode="wait">
          <motion.span
            key={pipeline.label}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.3 }}
            className="eyebrow text-accent"
          >
            {pipeline.label}
          </motion.span>
        </AnimatePresence>
      </div>

      <div className="card-grain rounded-2xl p-4 sm:p-6">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-auto w-full"
          role="img"
          aria-label={`Animated diagram of the ${pipeline.label} agent pipeline`}
        >
          <defs>
            <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#4F8CFF" />
              <stop offset="100%" stopColor="#7B61FF" />
            </linearGradient>
          </defs>

          {/* connecting lines */}
          {pipeline.nodes.slice(0, -1).map((_, i) => {
            const x1 = gap * (i + 1);
            const x2 = gap * (i + 2);
            return (
              <g key={`line-${index}-${i}`}>
                <line
                  x1={x1}
                  y1={nodeY}
                  x2={x2}
                  y2={nodeY}
                  stroke="#1A1D24"
                  strokeWidth={2}
                />
                <motion.line
                  x1={x1}
                  y1={nodeY}
                  x2={x2}
                  y2={nodeY}
                  stroke="url(#lineGrad)"
                  strokeWidth={2}
                  strokeDasharray="6 10"
                  initial={{ strokeDashoffset: 32 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: 1.1, repeat: Infinity, ease: "linear" }}
                />
              </g>
            );
          })}

          {/* nodes */}
          {pipeline.nodes.map((node, i) => {
            const x = gap * (i + 1);
            return (
              <motion.g
                key={`node-${index}-${i}`}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <circle cx={x} cy={nodeY} r={26} fill="#0A0C10" stroke="#1A1D24" strokeWidth={1.5} />
                <circle cx={x} cy={nodeY} r={26} fill="none" stroke="#4F8CFF" strokeWidth={1} opacity={0.4} />
                <circle cx={x} cy={nodeY} r={4} fill="#00FF99" />
                <text
                  x={x}
                  y={nodeY + 46}
                  textAnchor="middle"
                  className="fill-muted"
                  style={{ fontFamily: "var(--font-jetbrains)", fontSize: "10px" }}
                >
                  {node.length > 16 ? `${node.slice(0, 14)}…` : node}
                </text>
              </motion.g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
