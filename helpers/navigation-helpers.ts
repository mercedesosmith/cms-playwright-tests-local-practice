import { Page } from '@playwright/test';
import { PAGE_PATHS } from '../constants/test-data';

// Recursive type that gets all string values from nested objects
type RecursiveStringValues<T> = T extends string 
    ? T                                           // If T is a string, return it
    : T extends object                           // If T is an object
    ? RecursiveStringValues<T[keyof T]>          // Recurse into its values
    : never;                                     // Otherwise, return never

// Simplified PathValue type that gets all possible path strings
type PathValue = RecursiveStringValues<typeof PAGE_PATHS>;

/**
 * Navigates to a specific section using predefined paths
 * @param page - Playwright page object
 * @param baseURL - Base URL from the environment
 * @param path - Path from PAGE_PATHS constant
 */
export async function navigateToSection(
    page: Page, 
    baseURL: string, 
    path: PathValue
) {
// Remove /nav/home from baseURL if it exists
    const cleanBaseURL = baseURL.replace(/\/nav\/home\/?$/, '').replace(/\/$/, '');
    const cleanPath = typeof path === 'string' ? path.replace(/^\//, '') : '';
    await page.goto(`${cleanBaseURL}/${cleanPath}`, { waitUntil: 'networkidle' });
}