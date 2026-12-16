import { Gift } from "./api";

export const VIEWPORT_WIDTH = 2000;
export const VIEWPORT_HEIGHT = 1500;

/**
 * Generates a deterministic hash value from a string.
 * @param str The string to hash
 * @returns A 32-bit integer hash value
 */
export function generateHash(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash; // Convert to 32-bit integer
  }
  return Math.abs(hash);
}

/** Spreads a hash's bits (murmur3 finalizer). Returns an unsigned 32-bit int. */
function mixHash(h: number): number {
  h ^= h >>> 16;
  h = Math.imul(h, 0x85ebca6b);
  h ^= h >>> 13;
  h = Math.imul(h, 0xc2b2ae35);
  h ^= h >>> 16;
  return h >>> 0;
}

/**
 * Generates a deterministic position for a gift based on its id.
 * Uses a simple hash function to create consistent x,y coordinates.
 */
export function getGiftPosition(gift: Gift): { x: number; y: number } {
  // Short ids like "51" hash to small numbers, so mix the bits before using
  // them or every gift lands in the same corner.
  const hash = mixHash(generateHash(gift.id));

  // Use the hash to generate x,y coordinates within the 1500x1500 space
  // Leave some padding from edges for gift size
  // TODO: keep in sync with the actual size of viewport
  const padding = 100;
  const x = Math.abs(hash % (VIEWPORT_WIDTH - padding * 2)) + padding;
  const y = Math.abs((hash >>> 16) % (VIEWPORT_HEIGHT - padding * 2)) + padding;

  return { x, y };
}
