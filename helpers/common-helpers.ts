import { Page, expect } from '@playwright/test';

/**
 * Common helper functions for the most frequent patterns in tests
 * These are the patterns that appear across multiple test files
 */

// Helper for the common pattern: go home -> verify dashboard
export async function navigateHome(page: Page, baseURL: string) {
    await page.goto(baseURL, { waitUntil: 'networkidle' });
    // Wait for any element that indicates the page loaded
    await page.waitForSelector('#sv-cms-dashboard', { state: 'visible' });
}