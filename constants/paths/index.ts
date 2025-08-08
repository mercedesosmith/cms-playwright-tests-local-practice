/**
 * Centralized navigation paths
 * Re-exports all path constants through a single interface
 */

import { ASSETS_PATHS } from './assets-paths';
import { MODULES_PATHS } from './modules-paths';
import { SITEMAP_PATHS } from './sitemap-paths';
import { SETTINGS_PATHS } from './settings-paths';

export const PAGE_PATHS = {
    HOME: '/nav/home',
    ASSET_LIBRARY: ASSETS_PATHS,
    MODULES: MODULES_PATHS,
    SITEMAP: SITEMAP_PATHS,
    SETTINGS: SETTINGS_PATHS,
    DAM: '/nav/dam'
} as const;

// Type exports for TypeScript support
export type PathsType = typeof PAGE_PATHS;

// Re-export individual path constants
export { ASSETS_PATHS, MODULES_PATHS, SITEMAP_PATHS, SETTINGS_PATHS };