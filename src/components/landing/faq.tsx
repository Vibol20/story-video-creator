"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { CardGlass } from "@/components/ui/card";

const FAQS = [
  {
    q: "Which languages are supported for narration and subtitles?",
    a: "Khmer and English voices are built in, with dual-language subtitle mode so both can appear on screen at once.",
  },
  {
    q: "Do I need any video editing experience?",
    a: "No. Paste your story, pick a voice and style, and the scene generator, subtitles and timing are handled for you.",
  },
  {
    q: "Where are my projects stored?",
    a: "Projects are saved locally in your browser. You can export any project as a JSON file and import it later or on another device.",
  },
  {
    q: "What resolutions can I export in?",
    a: "1080p, 2K and 4K, in landscape, portrait or square — matched to templates like TikTok, Shorts and Reels.",
  },
  {
    q: "Can I bring my own images or only generate them with AI?",
    a: "The scene generator creates AI images by default, and each scene can be regenerated, duplicated or reordered individually.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative px-6 py-24">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            Frequently asked <span className="gradient-text">questions</span>
          </h2>
        </div>

        <div className="mt-12 space-y-3">
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            return (
              <CardGlass key={item.q} className="overflow-hidden">
                <button
                  className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                >
                  <span className="text-sm font-medium sm:text-base">{item.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-muted transition-transform ${isOpen ? "rotate-180 text-secondary" : ""}`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-5 text-sm leading-relaxed text-muted">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </CardGlass>
            );
          })}
        </div>
      </div>
    </section>
  );
}
