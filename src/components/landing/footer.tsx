import Link from "next/link";
import { Clapperboard } from "lucide-react";

const COLUMNS = [
  {
    title: "Product",
    links: ["Create", "Templates", "Pricing", "Voices"],
  },
  {
    title: "Company",
    links: ["About", "Careers", "Blog", "Contact"],
  },
  {
    title: "Resources",
    links: ["Help center", "Keyboard shortcuts", "Community", "Status"],
  },
];

export function Footer() {
  return (
    <footer className="relative border-t border-border px-6 py-14">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-2 font-display text-lg font-semibold">
              <span className="flex h-9 w-9 items-center justify-center rounded-[12px] gradient-bg">
                <Clapperboard className="h-4.5 w-4.5" />
              </span>
              Story<span className="gradient-text">Video</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm text-muted">
              Turn any story into a narrated, subtitled video — in Khmer or English, in minutes.
            </p>
            <div className="mt-5 flex gap-3">
              {["FB", "IG", "YT"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-[10px] font-semibold text-muted transition-colors hover:border-secondary/50 hover:text-white"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="font-display text-sm font-semibold">{col.title}</h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-sm text-muted transition-colors hover:text-white">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-xs text-muted sm:flex-row">
          <span>© {new Date().getFullYear()} StoryVideo. All rights reserved.</span>
          <div className="flex gap-5">
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
