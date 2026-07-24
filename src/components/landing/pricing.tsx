"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardGlass } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const PLANS = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Try the full editor with watermarked exports.",
    features: ["3 videos / month", "720p export", "5 AI voices", "Community music library"],
    cta: "Start free",
    highlighted: false,
  },
  {
    name: "Creator",
    price: "$19",
    period: "/ month",
    description: "For creators publishing every week.",
    features: [
      "Unlimited videos",
      "1080p & 2K export",
      "All AI voices & emotions",
      "AI scene generator",
      "No watermark",
    ],
    cta: "Go Creator",
    highlighted: true,
  },
  {
    name: "Studio",
    price: "$49",
    period: "/ month",
    description: "For teams producing at scale.",
    features: [
      "Everything in Creator",
      "4K export",
      "Priority rendering",
      "Team projects",
      "Premium voice packs",
    ],
    cta: "Go Studio",
    highlighted: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="relative px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            Simple, <span className="gradient-text">creator-friendly</span> pricing
          </h2>
          <p className="mt-4 text-muted">Start free. Upgrade when your audience grows.</p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {PLANS.map((plan, i) => {
            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="relative"
              >
                {plan.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge variant="premium">Most popular</Badge>
                  </div>
                )}
                {plan.highlighted ? (
                  <div className="gradient-border rounded-[20px]">
                    <Card className="flex h-full flex-col p-7">
                      <PlanBody plan={plan} />
                    </Card>
                  </div>
                ) : (
                  <CardGlass className="flex h-full flex-col p-7">
                    <PlanBody plan={plan} />
                  </CardGlass>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function PlanBody({ plan }: { plan: (typeof PLANS)[number] }) {
  return (
    <>
      <h3 className="font-display text-lg font-semibold">{plan.name}</h3>
      <p className="mt-1 text-sm text-muted">{plan.description}</p>
      <div className="mt-5 flex items-baseline gap-1">
        <span className="font-display text-4xl font-bold">{plan.price}</span>
        <span className="text-sm text-muted">{plan.period}</span>
      </div>
      <ul className="mt-6 flex-1 space-y-3">
        {plan.features.map((f) => (
          <li key={f} className="flex items-start gap-2 text-sm text-white/90">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
            {f}
          </li>
        ))}
      </ul>
      <Link href="/dashboard/create" className="mt-7 block">
        <Button className="w-full" variant={plan.highlighted ? "default" : "secondary"}>
          {plan.cta}
        </Button>
      </Link>
    </>
  );
}
