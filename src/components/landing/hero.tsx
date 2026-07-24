"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Play, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BackgroundFX } from "@/components/landing/background-fx";

const BARS = Array.from({ length: 40 }, (_, i) => i);

export function Hero() {
  return (
    <section className="relative overflow-hidden px-6 pb-24 pt-20 md:pt-28">
      <BackgroundFX />

      <div className="relative mx-auto flex max-w-4xl flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="glass mb-7 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs text-muted"
        >
          <Sparkles className="h-3.5 w-3.5 text-secondary" />
          AI narration, visuals & subtitles in Khmer and English
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="font-display text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl md:text-6xl"
        >
          Create Amazing <span className="gradient-text">AI Story Videos</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-5 max-w-xl text-balance text-base text-muted sm:text-lg"
        >
          Transform any story into an engaging narrated video in seconds — AI voices, scenes,
          subtitles, music and export, all in one place.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-9 flex flex-col items-center gap-3 sm:flex-row"
        >
          <Link href="/dashboard/create">
            <Button size="lg" className="group">
              Generate Video
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Button>
          </Link>
          <Button variant="secondary" size="lg">
            <Play className="h-4 w-4" />
            Watch Demo
          </Button>
        </motion.div>

        {/* Live waveform */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="glass mt-16 flex h-24 w-full max-w-2xl items-center justify-center gap-[3px] rounded-[24px] px-6"
        >
          {BARS.map((i) => (
            <span
              key={i}
              className="animate-waveform w-1 rounded-full gradient-bg"
              style={{
                height: `${18 + ((i * 37) % 60)}%`,
                animationDelay: `${(i % 12) * 0.08}s`,
                animationDuration: `${0.9 + (i % 5) * 0.15}s`,
              }}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
