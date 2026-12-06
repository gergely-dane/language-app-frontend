"use client";

import { useEffect } from "react";

type VocabularyShortcutsOptions = {
  onFocusSearch: () => void;
  onClearSelection: () => void;
};

const isTypingTarget = (target: EventTarget | null) =>
  target instanceof HTMLElement &&
  (target.isContentEditable ||
    ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));

export const useVocabularyShortcuts = ({
  onFocusSearch,
  onClearSelection,
}: VocabularyShortcutsOptions) => {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (isTypingTarget(event.target)) return;
      if (
        document.querySelector(
          '[role="dialog"], [role="alertdialog"], [role="menu"]',
        )
      )
        return;

      if (event.key === "/") {
        event.preventDefault();
        onFocusSearch();
      } else if (event.key === "Escape") {
        onClearSelection();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onFocusSearch, onClearSelection]);
};
