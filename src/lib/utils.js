import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export const spring = {
  type: "spring",
  stiffness: 260,
  damping: 26,
};

export const softSpring = {
  type: "spring",
  stiffness: 120,
  damping: 20,
  mass: 0.5,
};

export const easeOutExpo = [0.16, 1, 0.3, 1];
