import { Page } from '@playwright/test';

/**
 * Wait for the network to be idle (useful after navigating).
 */
export async function waitForNetworkIdle(page: Page, timeout = 5000): Promise<void> {
  await page.waitForLoadState('networkidle', { timeout });
}

/**
 * Returns a trimmed counter label string, e.g. "3 items left!"
 */
export function buildCounterText(count: number): string {
  return count === 1 ? `${count} item left!` : `${count} items left!`;
}

/**
 * Generates a unique todo text with an optional prefix.
 */
export function uniqueTodo(prefix = 'Todo'): string {
  return `${prefix} ${Date.now()}`;
}

/**
 * Pauses execution for the given milliseconds (use sparingly in tests).
 */
export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
