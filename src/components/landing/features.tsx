"use client";

import { motion } from "framer-motion";
import { Mic2, Image as ImageIcon, Captions, Music, Wand2, Clapperboard } from "lucide-react";
import { CardGlass } from "@/components/ui/card";

const FEATURES = [
  {
    icon: Mic2,
    title: "Natural AI voices",
    description: "Khmer and English voices with adjustable emotion, speed, pitch and volume.",
  },
  {
    icon: ImageIcon,
    title: "AI scene images",
    description: "Generate anime, realistic, Pixar, fantasy or Khmer traditional artwork per scene.",
  },
  {
    icon: Captions,
    title: "Auto subtitles",
    description: "Khmer, English or dual-language captions with custom fonts and animation.",
  },
  {
    icon: Music,
    title: "Music & sound effects",
    description: "Royalty-free scores and synced sound effects that match your narration.",
  },
  {
    icon: Wand2,
    title: "AI writing tools",
    description: "Rewrite, continue, summarize, translate and fix grammar with one click.",
  },
  {
    icon: Clapperboard,
    title: "Ready-made templates",
    description: "TikTok, Shorts, trailers and more — sized and paced for the platform.",
  },
];

export function Features() {
  return (
    <section id="features" className="relative px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            Everything you need to <span className="gradient-text">tell your story</span>
          </h2>
          <p className="mt-4 text-muted">
            One editor for narration, visuals, subtitles and sound — no timeline experience required.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: (i % 3) * 0.08 }}
            >
              <CardGlass className="group h-full p-6 transition-all hover:-translate-y-1 hover:border-secondary/40">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-[14px] gradient-bg transition-transform group-hover:scale-110">
                  <f.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-base font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm text-muted">{f.description}</p>
              </CardGlass>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
