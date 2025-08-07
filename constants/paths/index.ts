/**
 * Centralized navigation paths
 * Re-exports all path constants through a single interface
 */

import { ASSET_PATHS } from './asset-paths';
import { MODULE_PATHS } from './module-paths';
import { SITEMAP_PATHS } from './sitemap-paths';
import { SETTINGS_PATHS } from './settings-paths';

export const PAGE_PATHS = {
    HOME: '/nav/home',
    ASSET_LIBRARY: ASSET_PATHS,
    MODULES: MODULE_PATHS,
    SITEMAP: SITEMAP_PATHS,
    SETTINGS: SETTINGS_PATHS,
    DAM: '/nav/dam'
} as const;

// Type exports for TypeScript support
export type PathsType = typeof PAGE_PATHS;

// Re-export individual path constants
export { ASSET_PATHS, MODULE_PATHS, SITEMAP_PATHS, SETTINGS_PATHS };