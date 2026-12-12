import { useEffect, useRef } from "react";
import { useLenis } from "./context";

export function useModal(active, onClose) {
  const { start, stop } = useLenis();
  const closeRef = useRef(onClose);

  useEffect(() => {
    closeRef.current = onClose;
  });

  useEffect(() => {
    if (!active) return;

    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    stop();
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") {
        closeRef.current?.();
      }
    };
    document.addEventListener("keydown", onKey);

    return () => {
      start();
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
      previousFocus?.focus();
    };
  }, [active, stop, start]);
}
