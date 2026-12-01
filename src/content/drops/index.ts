import type { Drop } from "../types";
import { bahrain } from "./bahrain";

/**
 * Every drop the site knows about, newest first.
 * To launch Drop 002: copy bahrain.ts, fill it in, and add it to this list.
 * The landing page, product page, The Atlas and The Experience all read from here.
 */
export const drops: Drop[] = [bahrain];

export const currentDrop: Drop = drops.find((d) => d.status === "live") ?? drops[0];

export function getDrop(slug: string): Drop | undefined {
  return drops.find((d) => d.slug === slug);
}
