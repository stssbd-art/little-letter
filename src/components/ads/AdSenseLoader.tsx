"use client";

/**
 * AdSense itself is loaded from the root layout <head> so Google’s site
 * review can see the snippet without a cookie click. This component stays
 * mounted as a no-op so older imports don’t pull the script in twice.
 */
export function AdSenseLoader() {
  return null;
}
