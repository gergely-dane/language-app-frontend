"use client";

import {
  type MouseEvent,
  type PointerEvent,
  useCallback,
  useEffect,
  useRef,
} from "react";

import {
  LONG_PRESS_MOVE_TOLERANCE_PX,
  LONG_PRESS_MS,
} from "@/features/vocabulary/constants";

export const useLongPress = () => {
  const timeoutRef = useRef<number | null>(null);
  const startRef = useRef<{ x: number; y: number } | null>(null);
  const suppressClickRef = useRef(false);

  const cancel = useCallback(() => {
    if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
    timeoutRef.current = null;
    startRef.current = null;
  }, []);

  useEffect(() => cancel, [cancel]);

  return useCallback(
    (onLongPress: () => void) => ({
      onPointerDown: (event: PointerEvent) => {
        if (event.pointerType !== "touch") return;

        suppressClickRef.current = false;
        startRef.current = { x: event.clientX, y: event.clientY };
        timeoutRef.current = window.setTimeout(() => {
          timeoutRef.current = null;
          startRef.current = null;
          suppressClickRef.current = true;
          onLongPress();
        }, LONG_PRESS_MS);
      },
      onPointerMove: (event: PointerEvent) => {
        const start = startRef.current;
        if (!start) return;

        const distance = Math.hypot(
          event.clientX - start.x,
          event.clientY - start.y,
        );
        if (distance > LONG_PRESS_MOVE_TOLERANCE_PX) cancel();
      },
      onPointerUp: cancel,
      onPointerCancel: cancel,
      onContextMenu: (event: MouseEvent) => {
        if (timeoutRef.current !== null || suppressClickRef.current) {
          event.preventDefault();
        }
      },
      onClickCapture: (event: MouseEvent) => {
        if (!suppressClickRef.current) return;

        suppressClickRef.current = false;
        event.preventDefault();
        event.stopPropagation();
      },
    }),
    [cancel],
  );
};
