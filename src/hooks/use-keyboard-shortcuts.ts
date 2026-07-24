"use client";

import { useEffect } from "react";

export interface KeyboardShortcutHandlers {
  onGenerate?: () => void;
  onSave?: () => void;
  onDuplicate?: () => void;
  onDelete?: () => void;
  onUndo?: () => void;
  onRedo?: () => void;
}

export function useKeyboardShortcuts(handlers: KeyboardShortcutHandlers) {
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const mod = e.ctrlKey || e.metaKey;
      if (!mod) return;

      if (e.key === "Enter" && handlers.onGenerate) {
        e.preventDefault();
        handlers.onGenerate();
      } else if (e.key.toLowerCase() === "s" && handlers.onSave) {
        e.preventDefault();
        handlers.onSave();
      } else if (e.key.toLowerCase() === "d" && handlers.onDuplicate) {
        e.preventDefault();
        handlers.onDuplicate();
      } else if (e.key.toLowerCase() === "z" && !e.shiftKey && handlers.onUndo) {
        e.preventDefault();
        handlers.onUndo();
      } else if ((e.key.toLowerCase() === "z" && e.shiftKey && handlers.onRedo) || (e.key.toLowerCase() === "y" && handlers.onRedo)) {
        e.preventDefault();
        handlers.onRedo();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handlers]);
}
