"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Wand2, PenLine, FileText, SpellCheck, Languages, Loader2 } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { charCount, estimateDuration, formatDuration, wordCount } from "@/lib/utils";
import { aiContinueStory, aiFixGrammar, aiRewriteStory, aiSummarizeStory, aiTranslate } from "@/lib/mock-ai";

interface StoryEditorProps {
  story: string;
  onChange: (story: string) => void;
}

type AiAction = "rewrite" | "continue" | "summary" | "grammar" | "translate" | null;

export function StoryEditor({ story, onChange }: StoryEditorProps) {
  const [busy, setBusy] = useState<AiAction>(null);
  const [summary, setSummary] = useState("");

  async function run(action: Exclude<AiAction, null>) {
    if (!story.trim()) {
      toast.error("Write or paste a story first.");
      return;
    }
    setBusy(action);
    try {
      if (action === "rewrite") onChange(await aiRewriteStory(story));
      if (action === "continue") onChange(await aiContinueStory(story));
      if (action === "grammar") onChange(await aiFixGrammar(story));
      if (action === "translate") onChange(await aiTranslate(story, "en"));
      if (action === "summary") setSummary(await aiSummarizeStory(story));
      toast.success("Done");
    } finally {
      setBusy(null);
    }
  }

  const words = wordCount(story);
  const chars = charCount(story);
  const duration = estimateDuration(story);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <ToolButton icon={Wand2} label="Rewrite" active={busy === "rewrite"} onClick={() => run("rewrite")} />
        <ToolButton icon={PenLine} label="Continue" active={busy === "continue"} onClick={() => run("continue")} />
        <ToolButton icon={FileText} label="Summarize" active={busy === "summary"} onClick={() => run("summary")} />
        <ToolButton icon={SpellCheck} label="Fix grammar" active={busy === "grammar"} onClick={() => run("grammar")} />
        <ToolButton icon={Languages} label="Translate" active={busy === "translate"} onClick={() => run("translate")} />
      </div>

      <Textarea
        value={story}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Once upon a time in a small village near the Mekong..."
        className="min-h-[280px] font-sans text-[15px] leading-relaxed"
      />

      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="outline">{words} words</Badge>
        <Badge variant="outline">{chars} characters</Badge>
        <Badge variant="outline">~{formatDuration(duration)} narration</Badge>
      </div>

      {summary && (
        <div className="rounded-[16px] border border-border bg-card p-4 text-sm text-muted">
          <span className="mb-1 block text-xs font-medium uppercase tracking-wide text-secondary">
            AI summary
          </span>
          {summary}
        </div>
      )}
    </div>
  );
}

function ToolButton({
  icon: Icon,
  label,
  active,
  onClick,
}: {
  icon: typeof Wand2;
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <Button variant="secondary" size="sm" onClick={onClick} disabled={active}>
      {active ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Icon className="h-3.5 w-3.5" />}
      {label}
    </Button>
  );
}
