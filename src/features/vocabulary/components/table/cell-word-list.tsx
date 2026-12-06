"use client";

import { useState } from "react";

import { HighlightedText } from "@/features/vocabulary/components/highlighted-text";
import { PlayAudioButton } from "@/features/vocabulary/components/play-audio-button";
import { MAX_VISIBLE_CELL_WORDS } from "@/features/vocabulary/constants";
import { type Word } from "@/features/vocabulary/types";
import { useI18n } from "@/hooks/use-i18n";

type CellWordListProps = {
  words: Word[];
  languageCode: string;
  search: string;
};

export const CellWordList = ({
  words,
  languageCode,
  search,
}: CellWordListProps) => {
  const t = useI18n();
  const [isExpanded, setIsExpanded] = useState(false);

  const visibleWords = isExpanded
    ? words
    : words.slice(0, MAX_VISIBLE_CELL_WORDS);
  const hiddenWords = words.slice(visibleWords.length);

  return (
    <>
      {visibleWords.map((w, index) => (
        <div key={w.id} className="flex min-w-0 items-center gap-1">
          <span className="-my-1 min-w-0 truncate" title={w.word}>
            <HighlightedText text={w.word} query={search} />
          </span>

          <PlayAudioButton text={w.word} languageCode={languageCode} />

          {index === visibleWords.length - 1 && hiddenWords.length > 0 && (
            <button
              type="button"
              className="text-muted-foreground hover:text-foreground focus-visible:ring-ring/50 -my-1 shrink-0 cursor-pointer rounded-sm px-1 py-1 font-mono text-xs outline-none focus-visible:ring-[3px]"
              aria-label={t("vocabulary.showMoreWords", {
                words: hiddenWords.map((hidden) => hidden.word).join(", "),
              })}
              onClick={() => setIsExpanded(true)}
            >
              +{hiddenWords.length}
            </button>
          )}
        </div>
      ))}
    </>
  );
};
