import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Fungsi untuk menggabungkan class Tailwind dengan cerdas.
 * twMerge bakal beresin konflik (misal: 'px-2 px-4' jadi 'px-4' aja).
 * clsx bakal beresin pengkondisian (misal: { 'bg-red-500': error }).
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}