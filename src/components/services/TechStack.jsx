"use client";
import { motion, useReducedMotion } from "framer-motion";

export default function TechStackGrid({ techStack }) {
  const prefersReducedMotion = useReducedMotion();

  // Original single-row duplication (kept for md+)
  const duplicated = [...techStack, ...techStack];

  // Mobile: build two rows that each loop seamlessly
  const rowA_base = duplicated.filter((_, i) => i % 2 === 0);
  const rowB_base = duplicated.filter((_, i) => i % 2 === 1);
  const rowA = [...rowA_base, ...rowA_base]; // duplicate for seamless marquee
  const rowB = [...rowB_base, ...rowB_base];

  return (
    <section className="relative py-35 overflow-hidden">
      {/* Glowing Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute w-[600px] h-[600px] bg-blue-500/10 blur-[120px] rounded-full top-20 left-10 animate-pulse"></div>
        <div className="absolute w-[400px] h-[400px] bg-cyan-400/10 blur-[100px] rounded-full bottom-20 right-10 animate-pulse"></div>
      </div>

      {/* Section Heading */}
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Tech Stack</h2>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Powering <span className="text-blue-400 font-semibold">Soseotech</span> with the latest and most reliable technologies.
        </p>
      </div>

      {/* ===== Desktop/Tablet: original single-row marquee (md and up) ===== */}
      <div className="overflow-hidden hidden md:block">
        <motion.div
          className="flex gap-12"
          animate={prefersReducedMotion ? {} : { x: ["0%", "-50%"] }}
          transition={prefersReducedMotion ? {} : { repeat: Infinity, duration: 25, ease: "linear" }}
        >
          {duplicated.map((tech, i) => (
            <motion.div
              key={`desk-${i}`}
              whileHover={{ scale: 1.1 }}
              className="relative group flex flex-col items-center justify-center min-w-[160px]"
            >
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 blur-2xl transition"
                style={{ backgroundColor: tech.color, boxShadow: `0 0 25px ${tech.color}` }}
              />
              <div
                className="relative bg-gray-700/40 border border-gray-500 backdrop-blur-xl rounded-2xl p-6 transition transform group-hover:scale-110 hover:shadow-[var(--glow)]"
                style={{ "--glow": tech.color }}
              >
                <img src={tech.logo} alt={tech.name} className="h-14 mx-auto mb-2" />
                <p className="text-white text-sm font-medium text-center">{tech.name}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* ===== Mobile: two-row marquee (< md) ===== */}
      <div className="md:hidden space-y-6">
        {/* Row A */}
        <div className="overflow-hidden">
          <motion.div
            className="flex gap-8"
            animate={prefersReducedMotion ? {} : { x: ["0%", "-50%"] }}
            transition={prefersReducedMotion ? {} : { repeat: Infinity, duration: 22, ease: "linear" }}
          >
            {rowA.map((tech, i) => (
              <motion.div
                key={`rowA-${i}-${tech.name}`}
                whileHover={{ scale: 1.08 }}
                className="relative group flex flex-col items-center justify-center min-w-[130px]"
              >
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 blur-2xl transition"
                  style={{ backgroundColor: tech.color, boxShadow: `0 0 22px ${tech.color}` }}
                />
                <div
                  className="relative bg-gray-700/40 border border-gray-500 backdrop-blur-xl rounded-2xl p-4 transition transform group-hover:scale-110 hover:shadow-[var(--glow)]"
                  style={{ "--glow": tech.color }}
                >
                  <img src={tech.logo} alt={tech.name} className="h-12 mx-auto mb-1.5" />
                  <p className="text-white text-xs font-medium text-center">{tech.name}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Row B — reverse direction for variety */}
        <div className="overflow-hidden">
          <motion.div
            className="flex gap-8"
            animate={prefersReducedMotion ? {} : { x: ["-50%", "0%"] }}
            transition={prefersReducedMotion ? {} : { repeat: Infinity, duration: 22, ease: "linear" }}
          >
            {rowB.map((tech, i) => (
              <motion.div
                key={`rowB-${i}-${tech.name}`}
                whileHover={{ scale: 1.08 }}
                className="relative group flex flex-col items-center justify-center min-w-[130px]"
              >
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 blur-2xl transition"
                  style={{ backgroundColor: tech.color, boxShadow: `0 0 22px ${tech.color}` }}
                />
                <div
                  className="relative bg-gray-700/40 border border-gray-500 backdrop-blur-xl rounded-2xl p-4 transition transform group-hover:scale-110 hover:shadow-[var(--glow)]"
                  style={{ "--glow": tech.color }}
                >
                  <img src={tech.logo} alt={tech.name} className="h-12 mx-auto mb-1.5" />
                  <p className="text-white text-xs font-medium text-center">{tech.name}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
