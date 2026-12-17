"use client";

import { useRef, useState, type PointerEvent } from "react";

export type SwipeDirection = "like" | "pass";

const minimumDistance = 80;
const stampDistance = 24;

export function swipeDecision(deltaX: number, width: number): SwipeDirection | null {
  const limit = Math.max(minimumDistance, width * 0.25);
  if (deltaX >= limit) return "like";
  if (deltaX <= -limit) return "pass";
  return null;
}

export function stampFor(deltaX: number): SwipeDirection | null {
  if (deltaX > stampDistance) return "like";
  if (deltaX < -stampDistance) return "pass";
  return null;
}

export function dragTransform(deltaX: number): string | undefined {
  return deltaX === 0 ? undefined : `translateX(${deltaX}px) rotate(${deltaX / 24}deg)`;
}

interface SwipeGestureOptions {
  canLike: boolean;
  onSwipe: (direction: SwipeDirection) => void;
}

export function useSwipeGesture({ canLike, onSwipe }: SwipeGestureOptions) {
  const [deltaX, setDeltaX] = useState(0);
  const start = useRef<{ x: number; pointerId: number } | null>(null);

  function reset() {
    start.current = null;
    setDeltaX(0);
  }

  return {
    deltaX: canLike ? deltaX : Math.min(deltaX, 0),
    handlers: {
      onPointerDown(event: PointerEvent<HTMLElement>) {
        if (event.pointerType === "mouse" && event.button !== 0) return;
        if (event.target instanceof Element && event.target.closest("button, a")) return;
        start.current = { x: event.clientX, pointerId: event.pointerId };
        event.currentTarget.setPointerCapture?.(event.pointerId);
      },
      onPointerMove(event: PointerEvent<HTMLElement>) {
        if (!start.current || start.current.pointerId !== event.pointerId) return;
        setDeltaX(event.clientX - start.current.x);
      },
      onPointerUp(event: PointerEvent<HTMLElement>) {
        if (!start.current) return;
        const moved = event.clientX - start.current.x;
        const decision = swipeDecision(moved, event.currentTarget.getBoundingClientRect().width);
        reset();
        if (decision === "pass" || (decision === "like" && canLike)) onSwipe(decision);
      },
      onPointerCancel() {
        reset();
      },
    },
  };
}
