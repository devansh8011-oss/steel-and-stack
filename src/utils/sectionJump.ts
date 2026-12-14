// Remembers where the visitor was before a jump to a section like #contact,
// so the floating Back button can return them there.

type Spot = { path: string; y: number };

export const SECTION_JUMP_EVENT = 'steel:section-jump';

let lastSpot: Spot | null = null;

/** Call right before scrolling or navigating to a #section. */
export function rememberSpot() {
  lastSpot = { path: window.location.pathname, y: window.scrollY };
  window.dispatchEvent(new Event(SECTION_JUMP_EVENT));
}

/** Returns the remembered spot (if any) and forgets it. */
export function takeSpot(): Spot | null {
  const spot = lastSpot;
  lastSpot = null;
  return spot;
}
