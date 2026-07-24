"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { CardGlass } from "@/components/ui/card";

const TESTIMONIALS = [
  {
    name: "Sopheak R.",
    role: "Content creator, Phnom Penh",
    quote:
      "I turned a bedtime story into a full narrated video in about ten minutes — the Khmer voice sounded natural, not robotic.",
  },
  {
    name: "Daniela M.",
    role: "TikTok storyteller",
    quote:
      "The scene generator saved me hours. I paste a story and it hands back scenes, images and timing already synced.",
  },
  {
    name: "Chan Vichet",
    role: "YouTube educator",
    quote:
      "Dual-language subtitles made my history shorts accessible to a much wider audience overnight.",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="relative px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            Loved by <span className="gradient-text">storytellers</span>
          </h2>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <CardGlass className="flex h-full flex-col p-6">
                <div className="flex gap-0.5 text-secondary">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-white/90">“{t.quote}”</p>
                <div className="mt-5 flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full gradient-bg font-display text-xs font-semibold">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <div className="text-sm font-medium">{t.name}</div>
                    <div className="text-xs text-muted">{t.role}</div>
                  </div>
                </div>
              </CardGlass>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
