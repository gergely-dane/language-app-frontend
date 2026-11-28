"use client";

import { motion, useIsPresent, usePresenceData } from "motion/react";

import type { Translation } from "@/features/vocabulary/types";
import { cn } from "@/lib/utils";

import {
  FLASHCARD_DEALT_TARGET,
  FLASHCARD_EXIT_TARGETS,
  FLASHCARD_HIDDEN_TARGET,
  FLASHCARD_HOVER_LIFT,
  FLASHCARD_STACKED_TARGET,
} from "../constants";
import { useFlashcardTransitions } from "../hooks/use-flashcard-transitions";
import type { Direction, FlashcardExitDirections } from "../types";
import { FlashcardSide } from "./flashcard-side";

// An onUpdate subscriber makes motion run all values on its JS frameloop instead of WAAPI, whose opacity animations some phones snap to the end state instantly.
const forceJsAnimation = () => {};

type FlashcardCompProps = {
  cardKey: string;
  translation: Translation;
  flipped: boolean;
  revealsInPlace: boolean;
  enterDirection?: Direction;
  enterDelay: number;
  onFlip: () => void;
  onEntered: () => void;
  isReverse: boolean;
};

const getInitialTarget = (
  revealsInPlace: boolean,
  enterDirection?: Direction,
) => {
  if (enterDirection) return FLASHCARD_EXIT_TARGETS[enterDirection];
  return revealsInPlace ? FLASHCARD_HIDDEN_TARGET : FLASHCARD_STACKED_TARGET;
};

export const FlashcardComp = ({
  cardKey,
  translation,
  flipped,
  revealsInPlace,
  enterDirection,
  enterDelay,
  onFlip,
  onEntered,
  isReverse,
}: FlashcardCompProps) => {
  const isPresent = useIsPresent();
  const transitions = useFlashcardTransitions();
  const exitDirections = usePresenceData() as
    | FlashcardExitDirections
    | undefined;
  const exitDirection = exitDirections?.[cardKey];

  return (
    // Opacity lives on this layer only: on the preserve-3d layer below it would flatten the faces and break backface hiding.
    <motion.div
      className={cn(
        "absolute inset-x-0 top-0 h-50 will-change-transform md:h-66 lg:h-76",
        !isPresent && "pointer-events-none",
        ((!isPresent && exitDirection) || enterDirection) && "z-10",
      )}
      style={{ perspective: 1600 }}
      initial={getInitialTarget(revealsInPlace, enterDirection)}
      animate={{
        ...FLASHCARD_DEALT_TARGET,
        transition: { ...transitions.card, delay: enterDelay },
      }}
      exit={
        exitDirection
          ? FLASHCARD_EXIT_TARGETS[exitDirection]
          : FLASHCARD_STACKED_TARGET
      }
      transition={transitions.card}
      onUpdate={forceJsAnimation}
      onAnimationComplete={() => {
        if (isPresent) onEntered();
      }}
    >
      <motion.div
        className="relative size-full cursor-pointer rounded-xl will-change-transform [transform-style:preserve-3d]"
        initial={false}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ ...transitions.card, y: transitions.hover }}
        whileHover={{ y: FLASHCARD_HOVER_LIFT }}
        whileTap={{ y: FLASHCARD_HOVER_LIFT }}
        onClick={onFlip}
      >
        <FlashcardSide
          translation={translation}
          isFront={true}
          showsDefinition={isReverse}
        />

        <FlashcardSide
          translation={translation}
          isFront={false}
          showsDefinition={!isReverse}
        />
      </motion.div>
    </motion.div>
  );
};
