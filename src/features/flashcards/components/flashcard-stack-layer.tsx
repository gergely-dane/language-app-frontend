"use client";

import { motion } from "motion/react";
import { useState } from "react";

import {
  FLASHCARD_STACK_DEPTHS,
  FLASHCARD_STACK_HIDDEN_TARGET,
} from "@/features/flashcards/constants";
import { useFlashcardTransitions } from "@/features/flashcards/hooks/use-flashcard-transitions";
import { cn } from "@/lib/utils";

type FlashcardStackLayerProps = {
  depth: number;
  introDelay: number;
  entersFromTop: boolean;
};

export const FlashcardStackLayer = ({
  depth,
  introDelay,
  entersFromTop,
}: FlashcardStackLayerProps) => {
  const transitions = useFlashcardTransitions();
  const [delay, setDelay] = useState(introDelay);
  const { target, colorClass } = FLASHCARD_STACK_DEPTHS[depth];

  return (
    <motion.div
      className={cn(
        "ring-flashcard-outline absolute inset-x-0 top-0 h-50 rounded-xl ring-2 will-change-transform md:h-66 lg:h-76",
        colorClass,
      )}
      style={{ transition: transitions.stackColor }}
      initial={
        entersFromTop
          ? { ...FLASHCARD_STACK_DEPTHS[0].target, opacity: 1 }
          : FLASHCARD_STACK_HIDDEN_TARGET
      }
      animate={{
        ...target,
        opacity: 1,
        transition: { ...transitions.card, delay },
      }}
      exit={
        depth === 0
          ? { opacity: 0, transition: transitions.fade }
          : FLASHCARD_STACK_HIDDEN_TARGET
      }
      transition={transitions.card}
      onAnimationComplete={() => setDelay(0)}
    />
  );
};
